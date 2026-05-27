import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';

import { TechnicalSkillSection } from '../../models/resume.interface';

@Component({
  selector: 'app-technical-skills',
  imports: [CommonModule],
  templateUrl: './technical-skills.component.html'
})
export class TechnicalSkillsComponent {
  readonly sections = input.required<TechnicalSkillSection[]>();
}
