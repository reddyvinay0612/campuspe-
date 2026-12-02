# Final QA Summary — CampusPe Pre-Production Evaluation

## 1. Overview
- **Environment Tested:** Frontend `https://preprod-5927.campuspe.com/` | Backend API `https://api-preprod.campuspe.com/`
- **Date:** 2 December 2026
- **Platforms / Browsers:** Windows 11, Google Chrome 158, Playwright Desktop Chromium (`1280x720`, `375px`/`768px`/`1366px`) & Mobile Chrome (`Pixel 7`), Newman CLI (`Postman Collection v2.1.0`)
- **Account / Role Used:** Authorized Candidate account + synthetic test profile/resume/support data (College & Employer roles unavailable — `Coming Soon`)

## 2. Coverage & Execution Results
- **Manual & Exploratory Test Cases (`CampusPe_Test_Cases_and_Bug_Log.xlsx`):**
  - **Total:** `53` | **Evaluated:** `35` (`23 Pass`, `7 Fail`, `5 Blocked`) | **Not Executed:** `18` (remaining edge/compatibility cases such as Firefox, iOS Safari, idle timeout, and extra registration boundaries)
- **Playwright Automation (`automation/`):**
  - **Desktop Chromium:** `13 / 13 passed` in a unified run (`25.7s`) across `01`–`09` (Auth, Session, Access Control, Responsive `375/768/1366px`, Jobs/Filters, Accessibility, and `test.fail()` regression tracking for `BUG-001` & `BUG-008`)
  - **Mobile Chrome (Pixel 7):** `8 / 8` core suite passed (`16.5s`)
  - **Total:** `9` automated spec files / `13` tests per project (`firefox` project skipped because Firefox browser binary was not installed locally)
- **API Testing (`api/CampusPe_API.postman_collection.json` & `api/API_TEST_REPORT.md`):**
  - **Newman Run:** `11 / 11 requests executed`, `21 / 21 assertions passed`, `0 failed` (`1922ms` total, avg `114ms`)
- **Lighthouse Audits:**
  - **`/` (Homepage Mobile):** Performance `63` | Accessibility `82` | Best Practices `96` | SEO `69` *(partly expected due to `X-Robots-Tag: noindex, nofollow` on pre-prod)*
  - **`/?section=discover` (Jobs):** Performance `71` | Accessibility `87` | Best Practices `96` | SEO `66`

## 3. Critical & High-Severity Issues
1. **`BUG-007` (High — Applications / Error Handling):** Failed Workday Auto Apply exposes raw internal Playwright exception (`"page.waitForTimeout: Page crashed"`) directly in the `Your applications` UI (`screenshots/bug-007-workday-raw-playwright-crash-leak.png`).
2. **`BUG-001` (High — SPA Routing):** Direct URL navigation or pressing `F5` on SPA sub-routes such as `/coming-soon/company/` returns `HTTP ERROR 404` instead of serving the React app fallback (`screenshots/bug-001-spa-404-on-refresh.png`).
3. **`BUG-002` (High — Profile Validation):** Education Details allows saving impossible graduation dates (`Start 2028 > End 2022`) and negative CGPA (`-99`) without validation (`screenshots/bug-002-invalid-education-years-cgpa.jpg`).
4. **`BUG-005` (High — Chrome Extension Security):** CampusPe Auto Apply Chrome extension requests overly broad host permission (`"Read and change all your data on all websites"`) instead of scoping permissions to supported job boards/ATS domains (`screenshots/bug-005-extension-broad-permissions.png`).
5. **Medium-Severity Issues:**
   - **`BUG-003`:** Unreadable/blank PDF upload shows red error alongside contradictory green `"Resume ✓"` badge.
   - **`BUG-004`:** Floating `"Ask CampusPe anything..."` bar overlaps job cards and Auto Apply modal footer.
   - **`BUG-006`:** AI/Recommended job feed includes unrelated roles (`"Script & Story Writer for Instagram Reels"`, `"Director, Revenue Operations"`) for a Computer Science/Software profile and shows `80% Strong Match` on unlisted skills.
   - **`BUG-008`:** Lighthouse Accessibility audit flags `[aria-hidden="true"]` elements containing focusable descendants.

## 4. Limitations & Blocked Items
- **College & Employer Portals (`TC-ROLE-001`..`003`):** Redirect to `/coming-soon/college` and `/coming-soon/company` waitlist pages; multi-role RBAC testing is `Blocked`.
- **Final Job Submission (`TC-JOB-007`):** Stopped at Auto Apply review modal (`#APP-2579`) per assignment rule prohibiting real job applications (`Blocked`).
- **Confirm Password (`TC-REGI-009`):** Single Password field with eye toggle only (`Blocked` / N/A).
- **Cross-Browser / Device (`TC-COMP-001`..`002`):** Firefox and real iOS Safari were not tested locally (`Not Executed`).

## 5. Recommendations
1. **Fix Before Release (P0/P1):**
   - Configure server/CDN SPA fallback (`/* -> /index.html`) so deep links and `F5` refreshes never 404 (`BUG-001`).
   - Add client + server validation on Education (`End Year >= Start Year`, valid CGPA bounds `0–10` or `0–100`) (`BUG-002`).
   - Replace raw Playwright exceptions (`page.waitForTimeout: Page crashed`) with friendly retry/fallback messages (`BUG-007`).
   - Narrow Chrome extension `host_permissions` to supported ATS/job-board domains (`BUG-005`).
2. **High-Value UX & Reliability Improvements:**
   - Hide or reposition the floating `"Ask CampusPe anything..."` prompt when modals are open and add bottom scroll padding (`BUG-004`).
   - Clear the green `"Resume ✓"` chip whenever PDF parsing fails (`BUG-003`).
   - Tighten AI job-matching thresholds/skill filtering (`BUG-006`) and review continuous `/runs` & `/active?platform=linkedin` polling frequency.
   - Fix `[aria-hidden="true"]` focusable elements (`inert` / `tabindex="-1"`) and optimize mobile FCP/LCP/TBT (`Performance 63`).

## 6. Release Recommendation
**Verdict: Conditional Go (Beta / Candidate-Only Pre-Prod) — Hold Full Production Release**

CampusPe's core Candidate authentication, `HttpOnly; Secure` session handling, CSRF Origin enforcement, rate limiting, Help support tickets, and job search/filter foundations are solid (`16/16` Playwright checks and `11/11` API endpoints passed cleanly). However, **full production release should wait until `BUG-001` (404 on refresh), `BUG-002` (invalid profile data), `BUG-007` (raw Playwright crash leakage), and `BUG-005` (broad extension permissions) are fixed**, and College/Employer modules leave `Coming Soon`.
