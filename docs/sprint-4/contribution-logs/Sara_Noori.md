# Sprint 4 – Individual Contribution Log

**Name:** Sara Noori
**Student ID:** 40224277
**Project:** CareerConnect
**Team:** SSHAAM

## 1. Overview

My main responsibilities during Sprint 4 focused on backend
security, automated testing, AI feature validation,
continuous integration, and testing documentation.

## 2. Backend Security Contributions

I reviewed the existing backend tests and identified missing
authentication and authorization checks in profile and resume
modification endpoints.

I implemented the following improvements:

- JWT authentication for profile updates.
- Ownership validation for profile modifications.
- JWT authentication for resume uploads and deletion.
- Ownership validation for resume modifications.
- JWT authentication for resume retrieval and viewing.
- Authorization for resume owners and associated recruiters.
- Prevention of unauthorized resume access.
- Updated existing tests to support authenticated requests.

## 3. Additional Automated Tests

| Test category | Tests added |
|---|---:|
| Profile authentication | 1 |
| Profile authorization | 1 |
| Resume upload authentication | 1 |
| Resume upload authorization | 1 |
| Resume deletion authentication | 1 |
| Resume deletion authorization | 1 |
| Resume read authentication | 2 |
| Resume read authorization for unrelated users | 2 |
| Authorized recruiter access | 2 |
| Unauthorized recruiter access | 2 |
| Total | 14 |

The new tests initially failed because the required security
controls were missing. After implementing the security
improvements, all six initial tests passed.

Following reviewer feedback, eight additional resume access
tests were added. All 25 resume tests passed.

## 4. Frontend Compatibility

I updated Profile.jsx and ResumeUpload.jsx to include JWT
authorization headers in protected requests.

These changes maintained compatibility with the updated
backend authentication requirements.

All 89 existing frontend tests passed.

## 5. Regression Testing

| Metric | Before | After |
|---|---:|---:|
| Backend tests | 133 | 147 |
| Frontend tests | 89 | 89 |
| Total automated tests | 222 | 236 |
| Failed tests | 0 | 0 |

Initially, 228 automated tests passed for commit 573722f.
Following the resume access improvements, all 236 automated
tests passed locally. All four GitHub Actions checks passed
for commit cd06429.

## 6. AI Feature Validation

| AI feature | Passed tests |
|---|---:|
| Resume Feedback | 19 |
| Job Matching | 15 |
| Mock Interview | 17 |
| Total | 51 |

I reviewed and executed the existing AI validation tests
and updated the AI feature validation documentation.

The 51 AI tests are included in the backend test count.
External AI services were mocked during automated testing.

## 7. Software Quality and CI

| Quality check | Result |
|---|---|
| Backend CI | Passed |
| Frontend CI | Passed |
| Static analysis errors | 0 |
| Static analysis warnings | 3 |
| Reported npm vulnerabilities | 0 |
| Production build | Passed |

I verified the GitHub Actions results and documented the
supporting evidence.

## 8. Repository Contributions

Branch: sara/sprint4-testing

- [Security improvements and testing](https://github.com/sahraali252/SSHAAM/commit/573722f)
- [CI documentation update](https://github.com/sahraali252/SSHAAM/commit/cd20723)
- [Resume viewing security improvements](https://github.com/sahraali252/SSHAAM/commit/cd06429)
- [Pull Request #104](https://github.com/sahraali252/SSHAAM/pull/104)
- [Backend CI Evidence](https://github.com/sahraali252/SSHAAM/actions/runs/46813274962)
- [Frontend CI Evidence](https://github.com/sahraali252/SSHAAM/actions/runs/46813549336/job/143229462312)

## 9. Documentation Contributions

- [Backend Testing and CI Report](../backend-testing-and-ci-report.md)
- [AI Feature Validation Report](../ai-feature-validation.md)

I used ChatGPT to assist with security analysis, test
generation, debugging, code modifications, and documentation.
I executed the tests and reviewed the resulting outputs.

## 10. Known Limitations

- Live Gemini response accuracy was not independently verified.
- Three existing frontend lint warnings remain.
- One additional GitHub Actions warning remains unclassified.
- Unauthorized deletion of an existing resume was not
  independently demonstrated before the security fix.
- Final pull request merge remains pending.

## 11. Contribution Summary

My Sprint 4 contributions improved authentication and
authorization for profile modifications and resume read/write operations.

I added fourteen security tests, increasing the backend test
count from 133 to 147.

All 236 automated tests passed, including 51 AI validation
tests. Static analysis completed with zero errors, and the
production build succeeded.

My contributions are documented through GitHub commits,
Pull Request #104, automated test results, and CI evidence.
