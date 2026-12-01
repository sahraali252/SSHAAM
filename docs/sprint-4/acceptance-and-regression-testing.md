# Sprint 4 – Acceptance and Regression Testing Report

**Project:** CareerConnect  
**Course:** SOEN 341 – Software Process  
**Team:** SSHAAM  
**Prepared by:** Hiba Tydrini  
**Date:** December 1, 2026

## 1. Objective

During Sprint 4, my main responsibility was to improve the testing coverage of CareerConnect and verify that the new features and recent maintenance changes did not break existing functionality.

I reviewed the existing tests, identified areas that needed additional coverage and added new backend and frontend tests. I also ran the complete test suites after making these changes.

## 2. Testing Tools

| Tool | Purpose |
|---|---|
| Pytest | Backend automated testing |
| Pytest-cov | Backend code coverage |
| Vitest | Frontend automated testing |
| React Testing Library | Frontend component testing |
| SQLite | Test database |
| Oxlint | Static code analysis |
| npm audit | Dependency security verification |
| GitHub Actions | Continuous integration |

## 3. Backend Testing

After reviewing the initial backend coverage report, I noticed that some modules had very limited test coverage. I added 31 automated tests to improve this.

| Test file | Tests added | Result |
|---|---:|---|
| test_jobs.py | 9 | Passed |
| test_profiles.py | 7 | Passed |
| test_resumes.py | 13 | Passed |
| test_reminder_cli.py | 2 | Passed |
| **Total** | **31** | **Passed** |

### Backend Test Cases

| ID | Test case | Expected result | Actual result | Status |
|---|---|---|---|---|
| BT-01 | Retrieve job listings | Available jobs returned | Jobs returned | Pass |
| BT-02 | Search by keyword | Correct query sent | Correct query verified | Pass |
| BT-03 | Filter by location | Matching jobs returned | Correct jobs returned | Pass |
| BT-04 | Filter by category | Matching categories returned | Correct results returned | Pass |
| BT-05 | Combine search filters | Matching jobs returned | Correct results returned | Pass |
| BT-06 | No matching jobs | Empty list returned | Empty list returned | Pass |
| BT-07 | External API failure | HTTP 500 | HTTP 500 returned | Pass |
| BT-08 | Create professional profile | Profile saved | Profile created | Pass |
| BT-09 | Update profile | Existing profile updated | Profile updated | Pass |
| BT-10 | Missing profile | HTTP 404 | HTTP 404 returned | Pass |
| BT-11 | Separate user profiles | Separate records maintained | Separate records verified | Pass |
| BT-12 | Upload PDF resume | Resume saved | Upload verified | Pass |
| BT-13 | Replace resume | Existing resume updated | Replacement verified | Pass |
| BT-14 | View resume | Signed URL returned | Mocked URL returned | Pass |
| BT-15 | Delete resume | Resume removed | Deletion verified | Pass |
| BT-16 | Upload invalid file type | HTTP 400 | HTTP 400 returned | Pass |
| BT-17 | Upload oversized resume | HTTP 400 | HTTP 400 returned | Pass |
| BT-18 | Storage service failure | HTTP 500 | HTTP 500 returned | Pass |
| BT-19 | Run deadline reminder command | Reminder count displayed | Correct count displayed | Pass |
| BT-20 | No deadline reminders | Zero reminders displayed | Zero reminders displayed | Pass |

These scenarios represent the main areas covered by the 31 additional backend tests.

## 4. Backend Coverage Improvement

| Module | Before | After |
|---|---:|---:|
| Job search router | 14% | 100% |
| Professional profile router | 38% | 100% |
| Resume router | 27% | 99% |
| Reminder command | 0% | 91% |
| **Overall backend coverage** | **80%** | **93%** |

The number of uncovered statements decreased from 198 to 73.

The additional tests helped cover functionality that was not previously tested, including invalid inputs and external service failures.

## 5. Frontend Testing

I reviewed the existing frontend tests and added a dedicated test file for the job search page.

The new file, `JobSearch.test.jsx`, contains eight tests covering search filters, job listings and error handling.

| ID | Test case | Expected result | Actual result | Status |
|---|---|---|---|---|
| FT-01 | Load both job sources | Both sources displayed | Three expected jobs displayed | Pass |
| FT-02 | Search by keyword | Matching job displayed | Correct job displayed | Pass |
| FT-03 | Filter by location | Case-insensitive matching | Correct job displayed | Pass |
| FT-04 | Filter by category | Matching category displayed | Correct job displayed | Pass |
| FT-05 | Submit multiple filters | Correct API parameters sent | Parameters verified | Pass |
| FT-06 | No matching jobs | Empty results message displayed | Message displayed | Pass |
| FT-07 | External listings fail | Direct postings remain available | Direct postings displayed | Pass |
| FT-08 | Direct postings fail | External listings remain available | External listings displayed | Pass |

All eight additional frontend tests passed.

## 6. Sprint 4 Acceptance Testing

I ran the existing automated tests for the Sprint 4 features to verify that they continued working after the testing and maintenance changes.

### AI-Enhanced Features

| ID | Test case | Expected result | Actual result | Status |
|---|---|---|---|---|
| AT-01 | AI resume feedback | Structured feedback returned | Expected feedback returned | Pass |
| AT-02 | Missing resume | HTTP 400 | HTTP 400 returned | Pass |
| AT-03 | Unreadable resume | Appropriate error returned | Error verified | Pass |
| AT-04 | AI service unavailable | HTTP 503 | HTTP 503 returned | Pass |
| AT-05 | Resume privacy | Contact information redacted | Redaction verified | Pass |
| AT-06 | AI job matching | Jobs sorted by match score | Correct order verified | Pass |
| AT-07 | Invalid job references | Invalid references removed | Invalid references removed | Pass |
| AT-08 | No active job postings | Empty results with a message | Expected message returned | Pass |
| AT-09 | AI mock interview | 10 interview questions returned | 10 questions verified | Pass |
| AT-10 | Mock interview without resume | Questions generated using job details | Expected response returned | Pass |
| AT-11 | Unauthorized interview access | Access rejected | HTTP 404 returned | Pass |
| AT-12 | Invalid AI response | HTTP 503 | HTTP 503 returned | Pass |

### Other Sprint 4 Features

| ID | Test case | Expected result | Actual result | Status |
|---|---|---|---|---|
| AT-13 | Share job through clipboard | Job link copied | Clipboard behavior verified | Pass |
| AT-14 | Share job through email | Correct email link generated | Link verified | Pass |
| AT-15 | Share job through LinkedIn | Correct sharing URL generated | URL verified | Pass |
| AT-16 | Open shared job | Correct job details displayed | Job details displayed | Pass |
| AT-17 | Unavailable shared job | Error message displayed | Message displayed | Pass |
| AT-18 | Duplicate application | Second application rejected | HTTP 400 returned | Pass |
| AT-19 | Different URLs for the same job | Duplicate detected | Detection verified | Pass |
| AT-20 | Previously applied job | Already applied status displayed | Status displayed | Pass |

The results above are based on automated testing. Manual testing of the integrated Sprint 4 features was previously completed and reported by other team members.

## 7. Static Analysis and Maintenance

I reviewed the remaining static analysis warnings and removed an unused exception variable in `JobSearch.jsx`.

During the dependency security audit, two high-severity vulnerabilities were reported. I updated the affected frontend dependencies and ran the security audit again.

After these changes, I reran the frontend tests, static analysis and production build to verify that the existing functionality was not affected.

| Metric | Before | After |
|---|---:|---:|
| Static analysis warnings | 4 | 3 |
| Static analysis errors | 0 | 0 |
| Reported npm vulnerabilities | 2 | 0 |
| Production build | Passed | Passed |

Three React state-in-effect warnings remain in the following files:

- JobSearch.jsx
- RecruiterDashboard.jsx
- RecruiterApplications.jsx

I decided not to modify these areas further because doing so could introduce unnecessary changes to existing functionality near the end of the sprint.

## 8. Final Regression Testing

After completing the additional tests and maintenance changes, I ran the complete backend and frontend test suites.

| Quality metric | Initial result | Final result |
|---|---:|---:|
| Backend tests | 102 | 133 |
| Frontend tests | 81 | 89 |
| Frontend test files | 13 | 14 |
| Total automated tests | 183 | 222 |
| Backend coverage | 80% | 93% |
| Failed tests | 0 | 0 |
| Static analysis errors | 0 | 0 |
| Reported npm vulnerabilities | 2 | 0 |

All 222 automated tests passed during the final local regression testing session.

### Testing Commands

Backend testing and coverage:

```bash
python -m pytest --cov=app --cov-report=term-missing -v
```

Frontend testing:

```bash
npm test -- --reporter=verbose
```

Static analysis:

```bash
npm run lint
```

Dependency security audit:

```bash
npm audit
```

Production build:

```bash
npm run build
```

## 9. Testing Evidence

### Local Testing Results

- [Backend tests and coverage](testing-evidence/backend-tests.txt)
- [Frontend test results](testing-evidence/frontend-tests.txt)
- [Static analysis results](testing-evidence/static-analysis.txt)
- [Dependency security audit](testing-evidence/security-audit.txt)
- [Production build results](testing-evidence/build.txt)

### Individual GitHub Contributions

| Contribution | Evidence |
|---|---|
| Backend testing and coverage improvement | [Commit bd279fe](https://github.com/sahraali252/SSHAAM/commit/bd279fe) |
| Dependency updates and static analysis maintenance | [Commit 09e9046](https://github.com/sahraali252/SSHAAM/commit/09e9046) |
| Frontend job search testing | [Commit 38b31ea](https://github.com/sahraali252/SSHAAM/commit/38b31ea) |

### Continuous Integration

- [Previously recorded backend CI](https://github.com/sahraali252/SSHAAM/actions/runs/46502848673)
- [Previously recorded frontend CI](https://github.com/sahraali252/SSHAAM/actions/runs/46536289293)
- [GitHub Actions](https://github.com/sahraali252/SSHAAM/actions)

The previous CI runs provide evidence of the integrated Sprint 4 features. CI results for the additional testing branch still need to be verified separately.

## 10. Limitations and Remaining Issues

- External services such as Gemini, Supabase and Himalayas were mocked in relevant automated tests.
- Frontend code coverage percentage was not measured.
- Three frontend static analysis warnings remain.
- One Python dependency deprecation warning remains.
- Authentication and ownership enforcement on profile and resume endpoints require further review.
- Passing automated tests does not guarantee that every possible application scenario is covered.

## 11. Conclusion

My main contribution during Sprint 4 was improving the testing and reliability of CareerConnect.

I added 39 automated tests, increased backend coverage from 80% to 93% and verified that the complete test suites passed after the maintenance changes.

The final local testing session resulted in 222 passing tests, zero static analysis errors, zero reported npm vulnerabilities and a successful production build.

This helped improve the overall software quality of CareerConnect and provided additional evidence that the existing and newly implemented features work under the tested conditions.

## Repository Reference

https://github.com/sahraali252/SSHAAM
