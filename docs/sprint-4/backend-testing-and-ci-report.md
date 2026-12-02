# Sprint 4 – Backend Testing and CI Report

**Author:** Sara Noori
**Project:** CareerConnect – SSHAAM
**Date:** December 1, 2026

## 1. Objective

The objective was to review backend test coverage, identify
security vulnerabilities, improve authentication and
authorization, and verify application stability through
regression testing.

## 2. Initial Backend Testing

The initial backend test suite contained 133 passing tests
with zero failures.

## 3. Security Issues Identified

The security review identified missing authentication and
ownership checks in profile updates and resume modification
operations.

Unauthenticated users could update profiles and upload resumes.
Authenticated users could also modify resources belonging
to other users.

Resume deletion endpoints lacked authentication and
ownership checks.

## 4. Security Improvements

- Added JWT authentication to profile updates.
- Added profile ownership validation.
- Added JWT authentication to resume uploads and deletion.
- Added resume ownership validation.
- Updated frontend requests to include authorization headers.
- Updated existing tests to support authenticated requests.

## 5. Additional Security Tests

| Test Case | Result |
|---|---|
| Profile update without authentication | Passed |
| Profile update by another user | Passed |
| Resume upload without authentication | Passed |
| Resume upload by another user | Passed |
| Resume deletion without authentication | Passed |
| Resume deletion by another user | Passed |

Six new security tests were added.

## 6. Final Local Regression Testing

| Metric | Result |
|---|---|
| Initial backend tests | 133 passed |
| Final backend tests | 139 passed |
| Frontend tests | 89 passed |
| Frontend test files | 14 passed |
| Combined tests | 228 passed |
| Failed tests | 0 |
| Backend execution time | 3.49 seconds |
| Frontend execution time | 3.72 seconds |

## 7. AI Feature Validation

| AI Feature | Result |
|---|---|
| Resume Feedback | 19 passed |
| Job Matching | 15 passed |
| Mock Interview | 17 passed |
| Total AI tests | 51 passed |

The 51 AI tests are included in the 139 backend tests.

## 8. Static Analysis and Production Build

| Quality Check | Result |
|---|---|
| Files checked | 43 |
| Lint errors | 0 |
| Lint warnings | 3 |
| npm vulnerabilities | 0 |
| Production build | Successful |

The remaining lint warnings relate to React state updates
inside effects in RecruiterApplications.jsx,
RecruiterDashboard.jsx, and JobSearch.jsx.

Dependency engine compatibility warnings were observed
during npm installation, but installation, testing,
and production build completed successfully.

## 9. Testing Commands

- Backend: python -m pytest -q
- Frontend: npm run test -- --run
- Static analysis: npm run lint
- Production build: npm run build

## 10. Continuous Integration Evidence

GitHub Actions successfully verified commit 573722f
for Pull Request #104.

| CI Check | Result |
|---|---|
| Backend tests | 139/139 passed |
| Backend execution time | 7.55 seconds |
| Frontend tests | 89/89 passed |
| Frontend test files | 14/14 passed |
| Combined tests | 228/228 passed |
| Lint warnings | 3 |
| Lint errors | 0 |
| Production build | Passed |
| Overall CI status | Success |

### Supporting Evidence

- Backend CI: https://github.com/sahraali252/SSHAAM/actions/runs/46813274962
- Frontend CI: https://github.com/sahraali252/SSHAAM/actions/runs/46813549336/job/143229462312
- Pull Request: https://github.com/sahraali252/SSHAAM/pull/104

## 11. Known Limitations

- Resume read-access authorization requires further review.
- Live Gemini response accuracy was not independently verified.
- Automated AI tests use mocked external services.
- Three existing frontend lint warnings remain.
- Unauthorized deletion of an existing resume was not
  independently demonstrated before the security fix.
- One additional GitHub Actions warning remains unclassified.

## 12. Conclusion

Six additional security tests were introduced, increasing
the backend test count from 133 to 139.

All 228 backend and frontend tests passed locally.
Static analysis completed with zero errors, and the
production build succeeded.

Remote CI verification completed successfully for commit 573722f.
