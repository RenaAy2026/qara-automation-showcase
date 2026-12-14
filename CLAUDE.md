# CLAUDE.md

Guidance for Claude Code (and anyone reviewing pull requests) in this repository.

## Project

Playwright + TypeScript test automation portfolio.
- UI tests run against Sauce Demo (https://www.saucedemo.com).
- API tests run against Restful-Booker (https://restful-booker.herokuapp.com).

## Commands

```bash
npm ci                                   # install dependencies
npx playwright install                   # install browsers
npx playwright test                      # everything: API once, UI in 4 browser projects
npx playwright test --project=chromium   # UI tests in one browser
npx playwright test --project=api        # API tests only
npx playwright test --grep @smoke        # smoke tests only
npx playwright show-report               # open the last HTML report
```

## Structure

- `pages/`: Page Object Model classes (LoginPage, InventoryPage, CheckoutPage)
- `fixtures/test-fixtures.ts`: custom fixtures (loginPage, inventoryPage, checkoutPage, loginAs)
- `tests/ui/`: UI tests
- `tests/api/`: API tests
- `docs/`: test strategy, bug reports, AI workflow notes

## Conventions

### UI tests
- Import `test` and `expect` from `fixtures/test-fixtures`, not from `@playwright/test`.
- Use the fixtures (`loginPage`, `inventoryPage`, `checkoutPage`, `loginAs`) instead of creating page objects or logging in inside a test.
- Keep locators and page actions in the page objects in `pages/`, not in test files.
- Prefer `data-test` attributes for locators, then roles and placeholders.
- No fixed waits such as `waitForTimeout`. Rely on Playwright's auto-waiting and web-first assertions.
- Each test must be independent and able to run in any order.

### API tests
- API tests import from `@playwright/test`.
- Each test creates the data it needs through the API and does not depend on existing records.

### Tags
- Every test name ends with exactly one tag: `@smoke`, `@regression` or `@known-bug`.
- Keep `@smoke` small. Smoke tests run on every pull request.

### Known bugs
- A test for a known defect is tagged `@known-bug` and starts with `test.fail(true, 'Known defect BUG-XXX: <short description>')`.
- Pair it with a `standard_user` control test tagged `@regression`.
- Document the defect in `docs/BUG_REPORTS.md` with the same BUG ID.

## Pull requests
- One change per pull request.
- Run the affected tests locally before opening a pull request.
- Update `README.md` or `docs/` when behavior, commands or test counts change.
- Do not commit `playwright-report/`, `test-results/` or `.playwright-mcp/`.
- Do not change `.vscode/mcp.json` or `.github/workflows/` unless the pull request is about them.
