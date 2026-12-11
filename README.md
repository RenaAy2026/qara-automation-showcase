# Playwright Test Automation Showcase

[![Playwright Tests](https://github.com/RenaAy2026/qara-automation-showcase/actions/workflows/playwright.yml/badge.svg)](https://github.com/RenaAy2026/qara-automation-showcase/actions/workflows/playwright.yml)

A test automation project built with Playwright and TypeScript. It covers UI and API testing against public practice sites, uses the Page Object Model, and runs automatically in GitHub Actions.

## What is tested

- **UI tests** against [Sauce Demo](https://www.saucedemo.com), a practice e-commerce site: login, shopping cart, sorting, checkout, and automated checks for two known defects found with its faulty `problem_user` account (13 tests)
- **API tests** against [Restful-Booker](https://restful-booker.herokuapp.com), a practice booking API: create, fetch, update, delete, and a rejected unauthorized update (5 tests)

Tests are tagged `@smoke` (quick checks of key flows) and `@regression` (broader coverage).

## Browsers and devices

UI tests run in four browser projects: Chromium and WebKit on desktop, plus Pixel 5 and iPhone 12 mobile emulation. The mobile projects use browser emulation, not real devices. API tests run once in a separate `api` project, because they don't use a browser.

## Tech

Playwright, TypeScript, Node.js, GitHub Actions.

## Project structure

```
pages/                Page Object Model classes (LoginPage, InventoryPage, CheckoutPage)
tests/ui/             UI tests for Sauce Demo (login, shopping, checkout, problem_user defects)
tests/api/            API tests for Restful-Booker (create, fetch, update, delete)
docs/                 Test strategy, bug reports and AI workflow notes
.github/workflows/    GitHub Actions workflows (Playwright tests, Claude code review)
playwright.config.ts  Browser projects, reporters and test settings
```

## Getting started

You need Node.js 20 or newer.

```bash
git clone https://github.com/RenaAy2026/qara-automation-showcase.git
cd qara-automation-showcase
npm install
npx playwright install
```

## Running the tests

```bash
# Run everything (API tests once, UI tests in all four browser projects)
npx playwright test

# Run only the quick smoke tests
npx playwright test --grep @smoke

# Run one project
npx playwright test --project=chromium

# Open the HTML report from the last run
npx playwright show-report
```

## Continuous integration

The GitHub Actions workflow in `.github/workflows/playwright.yml` installs the project, runs the tests, and reports pass or fail:

- **Every push** to `main` runs the full test suite.
- **Every pull request** runs only the `@smoke` tests, so checks stay fast.
- **Once a week (Monday)** the full test suite runs on a schedule.
- It can also be started by hand from the Actions tab.

The HTML report from each run is saved as a downloadable artifact for 30 days.

## AI code review

Two GitHub Actions workflows use [Claude Code](https://github.com/anthropics/claude-code-action) to support reviews:

- `claude-code-review.yml` reviews every pull request automatically and leaves inline comments on the changes.
- `claude.yml` responds when someone mentions `@claude` in an issue, a pull request comment or a review.

AI review is an extra check that supports human review; it does not replace it.

## Documentation

- [Test strategy](docs/TEST_STRATEGY.md): what is automated and why, how flaky tests are handled, and how this would scale to a real product
- [Bug reports](docs/BUG_REPORTS.md): two defects found in Sauce Demo's `problem_user` account, with steps, evidence and a `standard_user` control check
- [AI-assisted workflow](docs/AI_WORKFLOW.md): how AI was used to draft tests, and real examples of what I had to fix

## About me

Renaay Amet: QA Engineer with 9+ years in software testing, including banking applications and a cloud SaaS supply chain app (web and Android), where I led the QA team. Connect with me on [LinkedIn](https://www.linkedin.com/in/renaay-amet-41b005389).
