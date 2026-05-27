# Angular Resume App Implementation Notes

This document defines the base structure for a printable, professional resume app in Angular.

## Goals

1. Render the resume as a professional paper-style document in the browser.
2. Keep normal Angular development flow with `ng serve`.
3. Generate `siddheshwar.tekale_resume.pdf` when building for production.
4. Avoid LaTeX/Overleaf and use a pure web-printable approach.

## Resume JSON Data Model

Primary data source: `public/assets/siddheshwar.tekale.json`

```json
{
  "personalInfo": { "contact": {}, "name": "", "title": "" },
  "professionalSummary": "",
  "technicalSkills": {},
  "professionalExperience": [],
  "notableProjects": [],
  "education": [],
  "awards": [],
  "certifications": [],
  "publications": [],
  "currentlyExploring": []
}
```

## Recommended Packages

Use `jsPDF` + `html2canvas` for PDF generation.

```bash
npm install jspdf html2canvas
```

## Package Scripts

Keep dev workflow unchanged and add a post-build PDF generation script.

```json
{
  "scripts": {
    "start": "ng serve",
    "build": "ng build && npm run generate:resume-pdf",
    "generate:resume-pdf": "node scripts/generate-resume-pdf.js"
  }
}
```

Notes:
- `start` stays standard for local development.
- `build` creates dist output and then creates the resume PDF.
- `generate:resume-pdf` should produce `siddheshwar.tekale_resume.pdf`.

## Suggested Angular Folder Structure

```text
src/app/
  components/
    resume-container/
      resume-container.component.ts
      resume-container.component.html
      resume-container.component.scss
    sections/
      header/
      summary/
      skills/
      experience/
      projects/
      education/
      achievements/
  services/
    resume.service.ts
  models/
    resume.interface.ts
```

## Data Access Service Example

```ts
getResumeData(): Observable<Resume> {
  return this.http.get<Resume>('assets/siddheshwar.tekale.json');
}
```

## Rendering and Print Guidance

1. Render resume content inside a fixed-width A4-like container.
2. Use print CSS (`@media print`) for page-safe spacing and typography.
3. Avoid interactive UI elements in the printable section.
4. Keep section breaks predictable to prevent awkward page splits.

## Output Requirement

Expected PDF filename after build:

`siddheshwar.tekale_resume.pdf`