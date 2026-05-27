import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';

import { ResumeCurrentlyExploring } from '../../models/resume.interface';

@Component({
  selector: 'app-currently-exploring',
  imports: [CommonModule],
  templateUrl: './currently-exploring.component.html'
})
export class CurrentlyExploringComponent {
  readonly items = input.required<ResumeCurrentlyExploring[]>();
}
