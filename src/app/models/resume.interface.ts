export interface ResumeContact {
  mobile: string;
  email: string;
  address: string;
  linkedin: string;
  portfolio: string;
}

export interface ResumePersonalInfo {
  fullName: string;
  title: string;
  contact: ResumeContact;
}

export interface ResumeListItem {
  category?: string;
  technologies?: string;
  title: string;
  date: string;
  description?: string;
}

export interface ResumeTechnicalSkillItem {
  label: string;
  content: string;
}

export interface TechnicalSkillSection {
  section: string;
  items: ResumeTechnicalSkillItem[];
}

export interface ResumeExperience {
  position: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  highlights: string[];
}

export interface ResumeProject {
  id: number;
  title: string;
  technologies: string;
  problem?: string;
  solution?: string;
  impact?: string[];
  client?: string;
  organization?: string;
  duration?: string;
  description?: string;
  contributions?: string[];
  contribution?: string;
}

export interface ResumeEducation {
  degree: string;
  university: string;
  institution: string;
  yearOfGraduation: number;
  cgpa: string;
}

export interface ResumePublication {
  title: string;
  journal: string;
  volume: string;
  issue: string;
  year: number;
  doi: string;
}

export interface ResumeCurrentlyExploring {
  category: string;
  technologies: string;
}

export type ResumeViewMode = 'cv' | 'resume';

export interface ResumeModeConfig {
  experienceCount?: number;
  highlightsPerExperience?: number;
  projectsCount?: number;
  impactPointsPerProject?: number;
  contributionPointsPerProject?: number;
  certificationsCount?: number;
  includeAwards?: boolean;
  includePublications?: boolean;
  includeCurrentlyExploring?: boolean;
  includeProjectProblemSolution?: boolean;
}

export interface ResumeViewConfig {
  resumeMode?: ResumeModeConfig;
}

export interface Resume {
  personalInfo: ResumePersonalInfo;
  professionalSummary: string;
  technicalSkills: Record<string, Record<string, string>>;
  professionalExperience: ResumeExperience[];
  notableProjects: ResumeProject[];
  education: ResumeEducation[];
  awards: ResumeListItem[];
  certifications: ResumeListItem[];
  publications: ResumePublication[];
  currentlyExploring: ResumeCurrentlyExploring[];
  viewConfig?: ResumeViewConfig;
}
