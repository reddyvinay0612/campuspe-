# CampusPe Pre-Production API Test Report

**Base URL:** `https://api-preprod.campuspe.com`  
**Collection:** `api/CampusPe_API.postman_collection.json`  
**Runner:** Newman (`npx newman run`)  
**Run Summary:** **11 / 11 requests executed**, **21 / 21 assertions passed**, **0 failed**  
**Total Duration:** `1922ms` | **Average Response Time:** `114ms` (min `60ms`, max `225ms`)

## Test Results

| # | Test Case | Method & Endpoint | Status | Response Time | Result |
|---:|---|---|---|---|---|
| 01 | Auth Config | `GET /api/auth/config` | `200 OK` | `225ms` | Pass (2/2 assertions) |
| 02 | Protected profile without session | `GET /api/profile` | `401 Unauthorized` | `60ms` | Pass (1/1 assertion) |
| 03 | Login with empty JSON body `{}` | `POST /api/auth/login` | `400 Bad Request` | `77ms` | Pass (2/2 assertions) |
| 04 | Login with invalid credentials | `POST /api/auth/login` | `401 Unauthorized` | `104ms` | Pass (2/2 assertions) |
| 05 | Login with valid authorized credentials | `POST /api/auth/login` | `200 OK` | `177ms` | Pass (4/4 assertions) |
| 06 | Authenticated current user | `GET /api/auth/me` | `200 OK` | `98ms` | Pass (2/2 assertions) |
| 07 | Authenticated user profile | `GET /api/profile` | `200 OK` | `84ms` | Pass (2/2 assertions) |
| 08 | Recommended jobs list & pagination | `GET /api/jobs/recommended?offset=0&limit=24&board=all&country=india&remote=false` | `200 OK` | `207ms` | Pass (3/3 assertions) |
| 09 | Invalid job ID error handling | `GET /api/jobs/000000000000` | `404 Not Found` | `66ms` | Pass (1/1 assertion) |
| 10 | Logout session termination | `POST /api/auth/logout` | `204 No Content` | `100ms` | Pass (1/1 assertion) |
| 11 | Protected profile after logout | `GET /api/profile` | `401 Unauthorized` | `60ms` | Pass (1/1 assertion) |

## Key Findings & Observations
- **Session Security:** `POST /api/auth/login` issues an `HttpOnly; Secure; SameSite=None` cookie (`campuspe_session`) and `POST /api/auth/logout` cleanly invalidates the session on the server (subsequent `GET /api/profile` returns `401 Unauthorized`).
- **Security Headers:** Responses include `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, and `X-Robots-Tag: noindex, nofollow`.
- **Origin / CSRF Enforcement:** When requests to `GET /api/jobs/recommended` and `POST /api/auth/logout` were initially sent without `Origin: https://preprod-5927.campuspe.com` and `Referer: https://preprod-5927.campuspe.com/`, the server returned `403 Forbidden` (non-JSON plain text). Including the expected Origin/Referer headers returned `200 OK` and `204 No Content` respectively.
- **Rate Limiting:** `Ratelimit: "50-in-15min"` is advertised in headers, and rapid repeated login attempts trigger throttling (`"Too many tries in a short time. Please wait a minute and try again."`).
- **Note on Error Format Consistency:** In the initial run without `Origin`/`Referer`, the `403 Forbidden` responses returned plain text rather than JSON; standardizing all `4xx` responses (including `403`) to structured JSON improves API consistency.
