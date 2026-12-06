# Finance App QA Assignment

QA automation repository for the Add Transaction module.

## Initial Scope

- Manual test coverage
- Playwright UI automation using Page Object Model
- API validation automation
- Maintainable reusable utilities

## Planned Structure

```text
test-cases/
tests/
  ui/
    pages/
  api/
config/
utils/
docs/
```

## Prerequisites

- Node.js 18 or later
- npm
- Playwright Chromium browser

## Installation

```bash
npm install
npx playwright install chromium
```

## Test Execution

Run all UI and API tests:

```bash
npm test
```

Run UI tests only:

```bash
npm run test:ui
```

Run API tests only:

```bash
npm run test:api
```

Open the HTML report after a run:

```bash
npm run report
```

## Framework Details

- **UI framework:** Playwright Test with JavaScript
- **Design pattern:** Page Object Model
- **API framework:** Playwright API request fixture with a local mock HTTP server
- **Artifacts:** HTML report, Playwright trace, screenshots, and videos on failure
- **Configuration:** `playwright.config.js` and `config/api.config.js`

## Repository Structure

```text
test-cases/             # Manual test cases
tests/ui/               # Browser automation and page objects
tests/api/              # API validation tests
config/                 # Environment and API configuration
utils/                  # Reusable test data and helper utilities
docs/                   # Pull request and supporting documentation
```

## Environment Variables

- `BASE_URL`: UI application base URL; defaults to `http://127.0.0.1:4173`
- `API_BASE_URL`: API base URL; defaults to `http://127.0.0.1:4174`
