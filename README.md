# Finance/QA Application Testing Assignment

## Application selection

- **UI application:** OrangeHRM Open Source demo (`https://opensource-demo.orangehrmlive.com`). OrangeHRM provides a public login module and payroll/HR workflows. It was selected because no local server or credentials are needed and the login flow is stable enough for Page Object Model automation.
- **API application:** Reqres (`https://reqres.in/api`), used as the public REST API requested for the API section. It provides public success and failure responses suitable for smoke testing.

## Framework and language

- Playwright Test
- JavaScript / Node.js
- Page Object Model for UI tests

## Repository structure

```text
test-cases/manual-test-cases.md
ui-tests/
  login.spec.js
  pages/LoginPage.js
api-tests/
  users.spec.js
config/
  reqres.config.js
playwright.config.js
```

## Prerequisites

- Node.js 18 or later
- npm
- Internet access

## Setup

```powershell
npm install
npx playwright install chromium
```

## Run tests

Run all new UI and API tests:

```powershell
npm test
```

Run only OrangeHRM UI tests:

```powershell
npm run test:ui
```

Run only Reqres API tests:

```powershell
npm run test:api
```

Open the HTML report:

```powershell
npm run report
```

## UI credentials

The public demo exposes these credentials:

- Username: `Admin`
- Password: `admin123`

## Environment variables

- `BASE_URL`: OrangeHRM base URL. Defaults to `https://opensource-demo.orangehrmlive.com`.
- `API_BASE_URL`: Reqres API base URL. Defaults to `https://reqres.in/api`.

Example:

```powershell
$env:BASE_URL="https://opensource-demo.orangehrmlive.com"
$env:API_BASE_URL="https://reqres.in/api"
npm test
```

## Assumptions and limitations

- OrangeHRM and Reqres are public shared demo environments, so availability and demo data may change.
- The UI suite verifies login behavior only and does not test payroll or transaction persistence.
- The API suite uses public demo endpoints and is not a comprehensive OrangeHRM API contract test.
- Demo environments may occasionally impose rate limits or reset sessions.
- No real financial or user credentials are used.
