import { Component, input } from '@angular/core';

import { Resume, ResumeViewMode, TechnicalSkillSection } from '../../models/resume.interface';
import { CurrentlyExploringComponent } from '../sections/currently-exploring.component';
import { EducationHighlightsComponent } from '../sections/education-highlights.component';
import { NotableProjectsComponent } from '../sections/notable-projects.component';
import { ProfessionalExperienceComponent } from '../sections/professional-experience.component';
import { ProfessionalSummaryComponent } from '../sections/professional-summary.component';
import { ResumeHeaderComponent } from '../sections/resume-header.component';
import { TechnicalSkillsComponent } from '../sections/technical-skills.component';

@Component({
  selector: 'app-resume-page',
  imports: [
    ResumeHeaderComponent,
    ProfessionalSummaryComponent,
    TechnicalSkillsComponent,
    ProfessionalExperienceComponent,
    NotableProjectsComponent,
    EducationHighlightsComponent,
    CurrentlyExploringComponent
  ],
  templateUrl: './resume-page.component.html'
})
export class ResumePageComponent {
  readonly data = input.required<Resume>();
  readonly technicalSkillSections = input.required<TechnicalSkillSection[]>();
  readonly mode = input<ResumeViewMode>('cv');
}
