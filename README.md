# Lighthouse Playwright Framework

This project combines [Google Lighthouse](https://github.com/GoogleChrome/lighthouse) with [Playwright](https://playwright.dev/) and TypeScript to automate performance, accessibility, SEO, and best practice audits for any publicly reachable URL. It can run as part of a Playwright test suite or as a standalone CLI command, exporting human‑readable HTML and machine‑friendly JSON reports for further analysis.

## Features

- **Automated audits** powered by Lighthouse running inside a Playwright-controlled Chromium browser instance.
- **Configurable thresholds** to enforce minimum Lighthouse scores per category.
- **Dual device coverage** with desktop and mobile emulation presets.
- **Reporters** that print concise summaries to the console and persist HTML/JSON artifacts in `lighthouse-reports/`.
- **Type-safe tooling** built with modern TypeScript, including reusable validators and utility helpers.

## Prerequisites

- Node.js 18+ (Playwright and Lighthouse require recent LTS releases).
- npm (ships with Node) or another package manager such as pnpm.

## Getting Started

```bash
npm install
```

### Run a standalone Lighthouse audit

```bash
npm run audit https://example.com
```

This command launches the TypeScript CLI at `src/cli/run-audit.ts`. It accepts the target URL as an argument (defaulting to `https://example.com` if omitted) and saves reports under `lighthouse-reports/`. Device defaults to desktop; adjust by editing the CLI script or using the library directly.

### Execute the Playwright test suite

```bash
npx playwright test
```

The Playwright spec in `tests/lighthouse.spec.ts` demonstrates how to instantiate the `LighthouseAuditor` for desktop and mobile runs with custom score thresholds.

## Configuring Audits

- Update default thresholds, category selection, device emulation, or Chromium launch flags in `src/config/lighthouse.config.ts`.
- Construct your own `LighthouseAuditor` instances (from `src/core/lighthouse.auditor.ts`) with tailored options for different URLs or environments.
- Implement additional reporters by following the patterns in `src/reporters/console.reporter.ts` and `src/reporters/file.reporter.ts`.

## Project Structure

- `src/core/` – core auditor logic that orchestrates Playwright, Lighthouse, and validation.
- `src/config/` – default categories, thresholds, and device profiles.
- `src/reporters/` – output adapters for console and file system.
- `src/utils/` – shared utilities such as logging and file helpers.
- `src/validators/` – score threshold validation utilities.
- `tests/` – Playwright test specs consuming the auditor.
- `lighthouse-reports/` – generated HTML and JSON reports (git-ignored by default).
- `playwright-report/` – Playwright HTML report output.

## Typical Workflow

1. Configure target URLs and thresholds in your Playwright specs or custom scripts.
2. Run `npx playwright test` in CI to catch regressions in performance or accessibility.
3. Inspect generated reports locally (`lighthouse-reports/*.html`) or publish them as build artifacts.

## Next Steps

- Integrate with CI pipelines to fail builds when Lighthouse scores drop below agreed thresholds.
- Extend reporters to ship results to dashboards or data stores.
- Add environment-specific configs (staging vs. production) driven by environment variables.

With these building blocks, you can continuously monitor web experience quality alongside functional testing.

