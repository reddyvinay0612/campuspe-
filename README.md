# CampusPe Pre-Production QA Evaluation

Independent QA evaluation of **CampusPe** (`https://preprod-5927.campuspe.com/` & `https://api-preprod.campuspe.com/`), covering test planning, manual/exploratory testing, bug reporting with evidence, Playwright UI/regression automation, Newman/Postman API testing, UI/UX & accessibility auditing, Lighthouse performance, and release readiness recommendations.

---

## QA Scorecard

| Area | Scope & Execution | Result |
|---|---|---|
| **Manual & Exploratory Testing** | 53 structured test cases across 13 modules (`CampusPe_Test_Cases_and_Bug_Log.xlsx`) | **34 evaluated:** `22 Pass`, `7 Fail`, `5 Blocked` (`19 Not Executed`) |
| **UI & Regression Automation (Playwright)** | 9 TypeScript specs / **13 tests per project** (Auth, Session, Access Control, Responsive `375/768/1366px`, Jobs/Filters, Accessibility, SPA Routing Regression) | **Desktop Chromium:** `13/13` verified (`8/8` core + `5/5` extended); **Mobile Chrome (Pixel 7):** `8/8` core |
| **API Testing (Postman / Newman)** | 11 ordered endpoints against `https://api-preprod.campuspe.com` | **11 / 11 requests, 21 / 21 assertions passed** (`0 failed`, avg `114ms`) |
| **Defect Discovery** | End-to-end exploratory + extension + AI accuracy + Lighthouse audits | **8 real reproducible defects** (`4 High`, `4 Medium`) with screenshot proof |
| **Lighthouse Audit (`/` Mobile)** | Performance, Accessibility, Best Practices, SEO | Perf `63` · A11y `82` · Best Practices `96` · SEO `69` *(pre-prod `noindex`)* |
| **Release Recommendation** | Candidate-only Beta vs. Full Public Launch | **Conditional Go (Beta) — Hold Full Production** until `BUG-001`, `BUG-002`, `BUG-005`, `BUG-007` are fixed |

---

## Discovered Architecture & Security Notes
- **Frontend Routing:** React SPA centered around `/` with `?section=...` navigation (`discover`, `applications`, `inbox`, `application-profile`, `help`, `connect-platform`) and modal-based authentication (`"Welcome to CampusPe"` Sign Up & `"Welcome Back !"` Sign In).
- **Backend API & Session Security:** Hosted at `https://api-preprod.campuspe.com`. `POST /api/auth/login` sets an `HttpOnly; Secure; SameSite=None` cookie (`campuspe_session`) and returns `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, and `X-Frame-Options: SAMEORIGIN`.
- **CSRF & Rate Limiting:** Authenticated endpoints (`/api/jobs/recommended`, `/api/auth/logout`) enforce `Origin` / `Referer` validation (`403` without `https://preprod-5927.campuspe.com`, `200`/`204` with it), and login enforces throttling (`Ratelimit: "50-in-15min"`).

---

## Key Defects Discovered (with Evidence)

| Bug ID | Severity | Module | Summary | Evidence |
|---|---|---|---|---|
| **BUG-007** | High | Applications / Error Handling | Failed Workday Auto Apply leaks raw internal Playwright exception (`"page.waitForTimeout: Page crashed"`) in UI | [Screenshot](screenshots/bug-007-workday-raw-playwright-crash-leak.png) |
| **BUG-001** | High | Navigation / SPA Routing | Direct URL load or `F5` refresh on `/coming-soon/company/` returns `HTTP ERROR 404` | [Screenshot](screenshots/bug-001-spa-404-on-refresh.png) |
| **BUG-002** | High | Profile Validation | Education form saves impossible dates (`Start 2028 > End 2022`) and negative CGPA (`-99`) | [Screenshot](screenshots/bug-002-invalid-education-years-cgpa.jpg) |
| **BUG-005** | High | Chrome Extension / Security | Extension requests overly broad `"Read and change all your data on all websites"` (`<all_urls>`) permission | [Screenshot](screenshots/bug-005-extension-broad-permissions.png) |
| **BUG-003** | Medium | Profile / Resume Upload | Blank/unreadable PDF shows red parsing error while displaying green `"Resume ✓"` indicator | [Screenshot](screenshots/bug-003-unreadable-resume-shows-green-check.png) |
| **BUG-004** | Medium | UI/UX / Layout | Floating `"Ask CampusPe anything..."` bar overlaps job cards and Auto Apply modal footer | [Screenshot](screenshots/bug-004-searchbar-overlaps-autoapply-modal.jpg) |
| **BUG-006** | Medium | AI Recommendations | Job feed surfaces unrelated roles (`Instagram Reels Writer`, `Director, Revenue Ops`) for CS/Software profile | [Screenshot](screenshots/bug-006-irrelevant-ai-job-recommendations.jpg) |
| **BUG-008** | Medium | Accessibility | Lighthouse flags `[aria-hidden="true"]` elements containing focusable descendants | [Screenshot](screenshots/lighthouse-accessibility.png) |

### Highlight Evidence Previews
| BUG-007: Raw Playwright Crash Leak | BUG-001: SPA 404 on Refresh |
|---|---|
| ![BUG-007](screenshots/bug-007-workday-raw-playwright-crash-leak.png) | ![BUG-001](screenshots/bug-001-spa-404-on-refresh.png) |

| BUG-002: Invalid Years & Negative CGPA | BUG-005: Broad Extension Permissions |
|---|---|
| ![BUG-002](screenshots/bug-002-invalid-education-years-cgpa.jpg) | ![BUG-005](screenshots/bug-005-extension-broad-permissions.png) |

---

## Repository Contents
- `CampusPe_Test_Cases_and_Bug_Log.xlsx` — 53 test cases, 8 real bug reports, and auto-calculated summary
- `TEST_PLAN.md` / `TEST_PLAN.pdf` — Test plan, discovered modules, blocked features, and priorities
- `automation/` — Playwright TypeScript suite (9 spec files / 13 tests per browser project)
- `api/CampusPe_API.postman_collection.json` & `api/API_TEST_REPORT.md` / `.pdf` — 11-endpoint API collection & execution report
- `UI_UX_FINDINGS_TEMPLATE.md` / `UI_UX_FINDINGS.pdf` — UI/UX, accessibility, and Lighthouse scores
- `FINAL_QA_SUMMARY_TEMPLATE.md` / `FINAL_QA_SUMMARY.pdf` — Executive QA summary and release recommendation
- `screenshots/` — 16 screenshots covering bugs, blocked portals, Lighthouse audits, and test evidence

---

## How to Run Locally

### 1. Playwright UI & Regression Automation
**Windows (PowerShell):**
```powershell
cd automation
npm install
npx playwright install chromium
Copy-Item .env.example .env   # Fill TEST_EMAIL & TEST_PASSWORD (authorized Candidate account)
npx playwright test --project=chromium
npx playwright show-report
```

**macOS / Linux:**
```bash
cd automation
npm install
npx playwright install chromium
cp .env.example .env          # Fill TEST_EMAIL & TEST_PASSWORD (authorized Candidate account)
npx playwright test --project=chromium
npx playwright show-report
```
*(Note: `.env` is loaded automatically via `dotenv`. `playwright.config.ts` uses `workers: 1` to respect pre-prod login rate-limiting. Scenarios `08` and `09` use `test.fail()` to track open defects `BUG-008` and `BUG-001`.)*

### 2. API Test Suite (Newman / Postman)
```powershell
# From campuspe-qa/ (with TEST_EMAIL and TEST_PASSWORD set in your shell):
npx -y newman run api/CampusPe_API.postman_collection.json --env-var "email=$env:TEST_EMAIL" --env-var "password=$env:TEST_PASSWORD"
```
Or import `api/CampusPe_API.postman_collection.json` directly into Postman and set `email` & `password` in **Current Value**.
