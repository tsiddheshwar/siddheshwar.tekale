import { CommonModule } from '@angular/common';
import { Component, ViewEncapsulation, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';

import { ResumePageComponent } from './components/resume-page/resume-page.component';
import {
  Resume,
  ResumeModeConfig,
  ResumeProject,
  ResumeViewMode,
  TechnicalSkillSection
} from './models/resume.interface';
import { ResumeService } from './services/resume.service';

@Component({
  selector: 'app-root',
  imports: [CommonModule, ResumePageComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  encapsulation: ViewEncapsulation.None
})
export class App {
  private readonly resumeService = inject(ResumeService);
  private readonly defaultResumeModeConfig: Required<ResumeModeConfig> = {
    experienceCount: 3,
    highlightsPerExperience: 4,
    projectsCount: 3,
    impactPointsPerProject: 2,
    contributionPointsPerProject: 2,
    certificationsCount: 2,
    includeAwards: false,
    includePublications: false,
    includeCurrentlyExploring: false,
    includeProjectProblemSolution: false
  };

  protected readonly resume = toSignal(this.resumeService.getResumeData(), {
    initialValue: null
  });

  protected readonly documentMode = signal<ResumeViewMode>('cv');
  protected readonly isGeneratingPdf = signal(false);
  protected readonly generatingPdfMode = signal<ResumeViewMode | null>(null);

  protected readonly visibleResume = computed<Resume | null>(() => {
    const resume = this.resume();
    if (!resume) {
      return null;
    }

    return this.documentMode() === 'cv' ? resume : this.buildConciseResume(resume);
  });

  protected readonly technicalSkillSections = computed<TechnicalSkillSection[]>(() => {
    const resume = this.visibleResume();
    if (!resume) {
      return [];
    }

    return Object.entries(resume.technicalSkills).map(([section, values]) => ({
      section,
      items: Object.entries(values).map(([label, content]) => ({ label, content }))
    }));
  });

  constructor() {
    if (typeof window === 'undefined') {
      return;
    }

    const modeFromUrl = new URLSearchParams(window.location.search).get('mode');
    if (modeFromUrl === 'resume' || modeFromUrl === 'cv') {
      this.documentMode.set(modeFromUrl);
    }
  }

  protected setDocumentMode(mode: ResumeViewMode): void {
    this.documentMode.set(mode);

    if (typeof window === 'undefined') {
      return;
    }

    const nextUrl = new URL(window.location.href);
    nextUrl.searchParams.set('mode', mode);
    window.history.replaceState({}, '', nextUrl);
  }

  protected async downloadModePdf(mode: ResumeViewMode): Promise<void> {
    if (typeof window === 'undefined' || this.isGeneratingPdf()) {
      return;
    }

    this.isGeneratingPdf.set(true);
    this.generatingPdfMode.set(mode);

    try {
      if (this.documentMode() !== mode) {
        this.setDocumentMode(mode);
        await this.waitForRender();
      }

      const page = document.getElementById('resume-page');
      if (!page) {
        return;
      }

      const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
        import('html2canvas'),
        import('jspdf')
      ]);

      const canvas = await html2canvas(page, {
        backgroundColor: '#ffffff',
        scale: Math.min(window.devicePixelRatio || 2, 2),
        useCORS: true
      });

      const imageData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imageWidth = pageWidth;
      const imageHeight = (canvas.height * imageWidth) / canvas.width;

      let remainingHeight = imageHeight;
      let offsetY = 0;

      pdf.addImage(imageData, 'PNG', 0, offsetY, imageWidth, imageHeight);
      remainingHeight -= pageHeight;

      while (remainingHeight > 0) {
        offsetY = remainingHeight - imageHeight;
        pdf.addPage();
        pdf.addImage(imageData, 'PNG', 0, offsetY, imageWidth, imageHeight);
        remainingHeight -= pageHeight;
      }

      const filename =
        mode === 'cv' ? 'siddheshwar.tekale_cv_5-6_pages.pdf' : 'siddheshwar.tekale_resume_1-2_pages.pdf';
      pdf.save(filename);
    } finally {
      this.isGeneratingPdf.set(false);
      this.generatingPdfMode.set(null);
    }
  }

  private buildConciseResume(resume: Resume): Resume {
    const config = this.getResumeModeConfig(resume);

    return {
      ...resume,
      professionalExperience: resume.professionalExperience.slice(0, config.experienceCount).map((experience) => ({
        ...experience,
        highlights: experience.highlights.slice(0, config.highlightsPerExperience)
      })),
      notableProjects: resume.notableProjects.slice(0, config.projectsCount).map((project) =>
        this.summarizeProject(project, config)
      ),
      awards: config.includeAwards ? resume.awards : [],
      certifications: resume.certifications.slice(0, config.certificationsCount),
      publications: config.includePublications ? resume.publications : [],
      currentlyExploring: config.includeCurrentlyExploring ? resume.currentlyExploring : []
    };
  }

  private summarizeProject(project: ResumeProject, config: Required<ResumeModeConfig>): ResumeProject {
    return {
      ...project,
      problem: config.includeProjectProblemSolution ? project.problem : undefined,
      solution: config.includeProjectProblemSolution ? project.solution : undefined,
      impact: project.impact?.slice(0, config.impactPointsPerProject),
      contributions: project.contributions?.slice(0, config.contributionPointsPerProject)
    };
  }

  private getResumeModeConfig(resume: Resume): Required<ResumeModeConfig> {
    const providedConfig = resume.viewConfig?.resumeMode;
    if (!providedConfig) {
      return this.defaultResumeModeConfig;
    }

    return {
      experienceCount: this.getPositiveCount(providedConfig.experienceCount, this.defaultResumeModeConfig.experienceCount),
      highlightsPerExperience: this.getPositiveCount(
        providedConfig.highlightsPerExperience,
        this.defaultResumeModeConfig.highlightsPerExperience
      ),
      projectsCount: this.getPositiveCount(providedConfig.projectsCount, this.defaultResumeModeConfig.projectsCount),
      impactPointsPerProject: this.getPositiveCount(
        providedConfig.impactPointsPerProject,
        this.defaultResumeModeConfig.impactPointsPerProject
      ),
      contributionPointsPerProject: this.getPositiveCount(
        providedConfig.contributionPointsPerProject,
        this.defaultResumeModeConfig.contributionPointsPerProject
      ),
      certificationsCount: this.getPositiveCount(
        providedConfig.certificationsCount,
        this.defaultResumeModeConfig.certificationsCount
      ),
      includeAwards: providedConfig.includeAwards ?? this.defaultResumeModeConfig.includeAwards,
      includePublications: providedConfig.includePublications ?? this.defaultResumeModeConfig.includePublications,
      includeCurrentlyExploring:
        providedConfig.includeCurrentlyExploring ?? this.defaultResumeModeConfig.includeCurrentlyExploring,
      includeProjectProblemSolution:
        providedConfig.includeProjectProblemSolution ?? this.defaultResumeModeConfig.includeProjectProblemSolution
    };
  }

  private getPositiveCount(value: number | undefined, fallback: number): number {
    return typeof value === 'number' && Number.isFinite(value) && value > 0 ? Math.floor(value) : fallback;
  }

  private async waitForRender(): Promise<void> {
    await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
    await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
  }
}
