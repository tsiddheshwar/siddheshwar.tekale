import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';

import { ResumePersonalInfo } from '../../models/resume.interface';

@Component({
  selector: 'app-resume-header',
  imports: [CommonModule],
  templateUrl: './resume-header.component.html'
})
export class ResumeHeaderComponent {
  readonly personalInfo = input.required<ResumePersonalInfo>();
}
