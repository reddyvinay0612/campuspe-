# CampusPe Test Plan

## 1. Objective
Independently evaluate the CampusPe pre-production platform (`https://preprod-5927.campuspe.com/` and backend `https://api-preprod.campuspe.com`) for core functionality, reliability, authentication/session security, API behavior, UI/UX, accessibility, performance, and release readiness.

## 2. Scope
- **In scope:** Candidate registration/sign-up modal, sign-in/sign-out modals, session management (`campuspe_session` cookie), profile & education setup, resume upload & AI matching, job discovery/filters/details, Auto Apply review & Chrome extension permissions, Help/Support tickets, backend API endpoints observed in browser traffic, responsive layout, Lighthouse performance/accessibility, and non-destructive security checks.
- **Out of scope:** Submitting real job applications (`TC-JOB-007` stopped at review modal), load/stress testing, intrusive vulnerability scanning, destructive actions, and anything outside the pre-production environment.
- **Discovered features:**
  - `/` — Public landing page + `"Welcome to CampusPe"` Sign Up role modal (`Candidate`, `I Represent a College`, `I'm Hiring`) + `"Welcome Back !"` Sign In modal (Google OAuth & Email/Password)
  - `/` (Authenticated) — Overview with AI assistant prompt (`"Ask CampusPe anything..."`), `Attach Resume`, and `Your Activity` summary cards
  - `/?section=discover` — Jobs discovery feed with `Job Type`, `India`/`Worldwide`, `Location`, `Work Mode`, `Experience`, `Sort By`, `Salary`, `Posted`, `Resume-relevant only`, `View Details`, and `Auto Apply`
  - `/?section=applications` — Application tracker (`All`, `Needs input`, `Applied`, `Failed`)
  - `/?section=inbox` — Tracker inbox
  - `/?section=application-profile` — Account & Profile Settings (`Profile`, `Education`, `Experience`, `Projects`, `Skills & interests`, `Job preferences`, `Additional information`, `Password & Security`)
  - `/?section=help` — Help & Support ticket submission & history
  - `/?section=connect-platform` — Auto Apply / Chrome extension & Job Boards/ATS integrations (Naukri, LinkedIn, Workday)
- **Blocked items:**
  - **College & Employer portals (`TC-ROLE-001`..`003`):** Clicking `Colleges Soon` / `Employers Soon` or `I Represent a College` / `I'm Hiring` redirects to `/coming-soon/college` and `/coming-soon/company` waitlist pages; only the Candidate role is live in pre-prod.
  - **Confirm Password mismatch (`TC-REGI-009`):** Sign Up form uses a single `Password` field with a show/hide eye toggle (no Confirm Password field).
  - **Final Job Application Submission (`TC-JOB-007`):** Intentionally stopped at the Auto Apply review screen (`#APP-2579`) per assignment safety rules prohibiting real job applications.

## 3. Test Approach
| Type | How |
|---|---|
| Smoke | Public homepage load, Candidate login, job search, and logout |
| Functional | Structured positive, negative, boundary, edge, and E2E cases in `CampusPe_Test_Cases_and_Bug_Log.xlsx` |
| Exploratory | Time-boxed exploratory testing across Profile, Jobs, AI Assistant, Applications, Help, and Chrome Extension |
| Automated Regression | Playwright TypeScript suite (9 test files / 13 tests per project) on Desktop Chromium and Mobile Chrome (Pixel 7), including `test.fail()` regression tests for `BUG-001` and `BUG-008` |
| API | Newman / Postman collection (`api/CampusPe_API.postman_collection.json`) against `https://api-preprod.campuspe.com` |
| Usability & Accessibility | Chrome DevTools Lighthouse audit + manual layout/modal/copy review |
| Compatibility | Desktop Chrome/Chromium (1366px/1280px) and Mobile Chrome Pixel 7 (375px) + 768px tablet viewport |
| Basic Security (Non-Destructive) | HTTPS, `HttpOnly`/`Secure` session cookie flags, security headers, CSRF Origin validation, error leakage checks, and extension permission review |

## 4. Environment and Data
- **Frontend:** `https://preprod-5927.campuspe.com/`
- **Backend API:** `https://api-preprod.campuspe.com/`
- **OS / Browsers:** Windows 11, Google Chrome 158, Playwright Chromium & Mobile Chrome (Pixel 7)
- **Accounts & Data:** Authorized Candidate account + synthetic profile/resume/support test data; credentials stored strictly in local `.env` (excluded via `.gitignore`).

## 5. Entry / Exit Criteria
- **Entry:** Pre-prod environment reachable; authorized Candidate account available.
- **Exit:** Critical/High Candidate paths executed, automation & API suites run and recorded, real defects logged with screenshot evidence, and Final QA Summary completed.

## 6. Risks
- College and Employer portals unavailable (`Coming Soon`), limiting multi-role RBAC testing.
- Login rate limiting (`Ratelimit: 50-in-15min` / short-window throttling) during automated runs (`workers: 1` configured to avoid throttling).
- Pre-prod real job application restriction prevents full E2E submission validation.

## 7. Deliverables
- `TEST_PLAN.md` (and PDF)
- `CampusPe_Test_Cases_and_Bug_Log.xlsx` (Test Cases, Bug Log, Auto Summary)
- `screenshots/` (Bug, Lighthouse, Blocked, and Test Execution evidence)
- `automation/` (Playwright TypeScript suite + Windows/macOS/Linux `README.md`)
- `api/CampusPe_API.postman_collection.json` & `api/API_TEST_REPORT.md`
- `UI_UX_FINDINGS_TEMPLATE.md` & `FINAL_QA_SUMMARY_TEMPLATE.md` (and PDFs)

## 8. Priorities
- **Critical:** Authentication, session invalidation, protected route access control, rate limiting, no raw error/stack leaks.
- **High:** Profile & education validation, resume parsing feedback, job search/filter accuracy, Auto Apply reliability.
- **Medium / Low:** Modal/floating-bar layout overlaps, accessibility (`aria-hidden` focus), copy consistency, Lighthouse performance.
