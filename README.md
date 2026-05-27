# SiddheshwarTekale

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.9.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

### CV vs Resume mode

The app supports two document modes:

- Full CV (5-6 pages)
- Short Resume (1-2 pages)

Use the toggle buttons at the top of the page to switch between both views.

Use the download buttons in the same control bar for one-click PDF generation:

- Download CV PDF
- Download Resume PDF

You can also preselect a mode using a query string:

- `http://localhost:4200/?mode=cv`
- `http://localhost:4200/?mode=resume`

### Generate PDFs

Generate full CV PDF:

```bash
npm run generate:cv-pdf
```

Generate short resume PDF:

```bash
npm run generate:resume-pdf
```

### Configure what is important (no code changes)

Short resume output is configurable from `public/assets/siddheshwar.tekale.json` via:

```json
"viewConfig": {
	"resumeMode": {
		"experienceCount": 3,
		"highlightsPerExperience": 4,
		"projectsCount": 3,
		"impactPointsPerProject": 2,
		"contributionPointsPerProject": 2,
		"certificationsCount": 2,
		"includeAwards": false,
		"includePublications": false,
		"includeCurrentlyExploring": false,
		"includeProjectProblemSolution": false
	}
}
```

Update these values to control what appears in the 1-2 page resume mode.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
