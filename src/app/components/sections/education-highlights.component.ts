import { CommonModule } from '@angular/common';
import { Component, computed, input } from '@angular/core';

import { ResumeEducation, ResumeListItem, ResumePublication } from '../../models/resume.interface';

@Component({
  selector: 'app-education-highlights',
  imports: [CommonModule],
  templateUrl: './education-highlights.component.html'
})
export class EducationHighlightsComponent {
  readonly education = input.required<ResumeEducation[]>();
  readonly awards = input.required<ResumeListItem[]>();
  readonly certifications = input.required<ResumeListItem[]>();
  readonly publications = input.required<ResumePublication[]>();

  readonly hasHighlights = computed(() =>
    this.awards().length > 0 || this.certifications().length > 0 || this.publications().length > 0
  );
}
