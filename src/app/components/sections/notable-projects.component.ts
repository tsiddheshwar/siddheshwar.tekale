import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';

import { ResumeProject } from '../../models/resume.interface';

@Component({
  selector: 'app-notable-projects',
  imports: [CommonModule],
  templateUrl: './notable-projects.component.html'
})
export class NotableProjectsComponent {
  readonly projects = input.required<ResumeProject[]>();
}
