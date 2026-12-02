# UI/UX Findings (Real Observations)

| # | Page | Device / Browser | Finding | Category (usability / a11y / responsive / visual) | Severity | Screenshot | Suggested fix |
|---:|---|---|---|---|---|---|---|
| 1 | `/` (Homepage) | Mobile / Chrome (Lighthouse) | `[aria-hidden="true"]` elements contain focusable descendants (flagged in Lighthouse Accessibility audit) | a11y | Medium | `screenshots/lighthouse-accessibility.png` | Add `inert` or `tabindex="-1"` on hidden slides/containers marked `aria-hidden="true"` so keyboard focus cannot enter hidden elements |
| 2 | `/` (Sign In modal) | Desktop / Chrome | Extra space before punctuation in headings/prompts (`"Welcome Back !"` and `"New to CampusPe ?"`) and inconsistent capitalization (`"Sign in"` vs `"Sign In"`) | visual / usability | Low | — | Standardize UI copy (`"Welcome Back!"`, `"New to CampusPe?"`, `"Sign In"`) |
| 3 | `/` (Logged-in Overview) | Desktop & Mobile / Chrome | Card title `"Upcoming Interview"` is singular while sibling cards `"Recent Applications"` and `"Pending Assignments"` are plural | visual / usability | Low | — | Rename to `"Upcoming Interviews"` for consistency |
| 4 | `/` (Sign Up Role Modal) | Desktop / Chrome | `"I Represent a College"` and `"I'm Hiring"` cards have no `"Coming Soon"` badge inside the Sign Up modal and redirect to waitlist pages (`/coming-soon/college`, `/coming-soon/company`) | usability | Medium | `screenshots/blocked-college-coming-soon.jpg` | Add `"Coming Soon"` badges on those two options in the Sign Up modal to set clear user expectations |
| 5 | `/?section=discover` & Auto Apply Modal | Desktop / Chrome | Floating `"Ask CampusPe anything..."` bottom bar overlaps job card skills/action buttons and covers the bottom of the Auto Apply review modal (`#APP-2579`) | responsive / usability | Medium | `screenshots/bug-004-searchbar-overlaps-autoapply-modal.jpg` | Add bottom scroll padding on the jobs list and hide/lower z-index of the floating prompt bar when any modal is open |
| 6 | `/` (Logged-in Overview) | Desktop / Chrome | Blank/unreadable PDF upload shows red error `"This resume has no readable text..."` while simultaneously keeping a green `"Resume ✓"` badge inside the prompt box | usability | Medium | `screenshots/bug-003-unreadable-resume-shows-green-check.png` | Clear the attached resume chip or show a red error state when parsing fails |
| 7 | `/?section=application-profile` | Desktop / Chrome | Breadcrumb reads `"Setting > Setup Profile"` (singular) while page heading reads `"Account & Profile Settings"` (plural) | visual / usability | Low | — | Standardize breadcrumb to `"Settings > Setup Profile"` |
| 8 | `/?section=applications` | Desktop / Chrome | Failed Workday Auto Apply displays raw internal Playwright exception `"page.waitForTimeout: Page crashed"` instead of a user-friendly message | usability | High | `screenshots/bug-007-workday-raw-playwright-crash-leak.png` | Map internal automation failures to friendly UI messages with a `"Apply on company site"` fallback |

## Lighthouse Scores
| Page | Performance | Accessibility | Best Practices | SEO | Notes |
|---|---:|---:|---:|---:|---|
| `/` (Homepage, Mobile) | 63 | 82 | 96 | 69 | Slow FCP/LCP/TBT on mobile; CLS is green; `[aria-hidden="true"]` focusable descendants; `SEO 69` partly expected due to pre-prod `X-Robots-Tag: noindex, nofollow`; evidence in `screenshots/lighthouse-homepage-mobile.png` |
| `/?section=discover` (Jobs) | Not Run | Not Run | Not Run | Not Run | Tested manually + via Playwright; observed continuous background polling of `/runs` and `active?platform=linkedin` |
| `/?section=application-profile` (Profile) | Not Run | Not Run | Not Run | Not Run | Tested manually for persistence, completeness bar, and field validation |
