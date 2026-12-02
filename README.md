# CampusPe QA Submission

## Contents
- `CampusPe_Test_Cases_and_Bug_Log.xlsx`: 53 test cases (`22 Pass`, `7 Fail`, `5 Blocked`, `19 Not Executed`), 8 real reproduced defects (`BUG-001`–`BUG-008`), and auto-calculated summary
- `TEST_PLAN.md` / `TEST_PLAN.pdf`: test plan covering scope, discovered modules, blocked portals, and risk/priorities
- `automation/`: Playwright TypeScript suite (6 test files / 8 tests per project; `8/8` passing on Desktop Chromium and `8/8` passing on Mobile Chrome)
- `api/`: Postman collection (`CampusPe_API.postman_collection.json`) + `API_TEST_REPORT.md` / `API_TEST_REPORT.pdf` (`11/11` requests, `21/21` assertions passed)
- `screenshots/`: evidence for bugs, blocked portals, Lighthouse audits, and Playwright execution
- `UI_UX_FINDINGS_TEMPLATE.md` / `UI_UX_FINDINGS.pdf`: 8 UI/UX & accessibility observations + Lighthouse scores
- `FINAL_QA_SUMMARY_TEMPLATE.md` / `FINAL_QA_SUMMARY.pdf`: executive QA summary, critical/high issues, and release recommendation

## Automation setup

### Windows (PowerShell)
```powershell
cd automation
npm install
npx playwright install
Copy-Item .env.example .env   # then fill TEST_EMAIL / TEST_PASSWORD (authorized account)
npx playwright test
npx playwright show-report
```

### macOS / Linux
```bash
cd automation
npm install
npx playwright install
cp .env.example .env          # then fill TEST_EMAIL / TEST_PASSWORD (authorized account)
npx playwright test
npx playwright show-report
```

Environment variables are loaded automatically from `automation/.env` via `dotenv`. Adjust `LOGIN_PATH` / `PROTECTED_PATH` and the locators in `tests/helpers.ts` to match the real site.

## Scenarios
1 valid login, 2 invalid login, 3 empty-form validation, 4 protected route redirect, 5 logout and session, 6 responsive overflow (3 widths).
