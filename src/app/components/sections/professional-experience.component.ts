import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';

import { ResumeExperience } from '../../models/resume.interface';

@Component({
  selector: 'app-professional-experience',
  imports: [CommonModule],
  templateUrl: './professional-experience.component.html'
})
export class ProfessionalExperienceComponent {
  readonly experiences = input.required<ResumeExperience[]>();
}
