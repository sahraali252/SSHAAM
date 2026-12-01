# Sprint 4 Individual Contribution Log — Hiba Tydrini

**Project:** CareerConnect  
**Course:** SOEN 341 – Software Process  
**Sprint:** 4  
**Student:** Hiba Tydrini  
**Student ID:** 40348854

## 1. Responsibilities

During Sprint 4, my main responsibilities included:

- Reviewing existing backend and frontend tests.
- Improving automated test coverage.
- Performing acceptance and regression testing.
- Reviewing static analysis results.
- Identifying and fixing dependency security issues.
- Documenting testing results and supporting evidence.
- Verifying continuous integration results.

## 2. Detailed Contribution Log

| Date | Activity | Outcome | Evidence |
|---|---|---|---|
| December 1, 2026 | Reviewed existing backend tests | Identified modules with low test coverage | Initial coverage report |
| December 1, 2026 | Added job search backend tests | Added 9 tests | [Commit bd279fe](https://github.com/sahraali252/SSHAAM/commit/bd279fe) |
| December 1, 2026 | Added professional profile tests | Added 7 tests | [Commit bd279fe](https://github.com/sahraali252/SSHAAM/commit/bd279fe) |
| December 1, 2026 | Added resume management tests | Added 13 tests | [Commit bd279fe](https://github.com/sahraali252/SSHAAM/commit/bd279fe) |
| December 1, 2026 | Added reminder command tests | Added 2 tests | [Commit bd279fe](https://github.com/sahraali252/SSHAAM/commit/bd279fe) |
| December 1, 2026 | Measured backend coverage | Increased coverage from 80% to 93% | Backend testing evidence |
| December 1, 2026 | Updated frontend dependencies | Resolved 2 reported high-severity vulnerabilities | [Commit 09e9046](https://github.com/sahraali252/SSHAAM/commit/09e9046) |
| December 1, 2026 | Fixed a static analysis warning | Reduced warnings from 4 to 3 | [Commit 09e9046](https://github.com/sahraali252/SSHAAM/commit/09e9046) |
| December 1, 2026 | Added frontend job search tests | Added 8 tests | [Commit 38b31ea](https://github.com/sahraali252/SSHAAM/commit/38b31ea) |
| December 1, 2026 | Ran complete regression testing | All 222 automated tests passed | Testing evidence |
| December 1, 2026 | Prepared testing documentation | Documented test cases, results and limitations | Acceptance and Regression Testing Report |

## 3. Backend Testing Contributions

I started by running the existing backend tests and checking the code coverage. Some modules had significantly lower coverage than others, so I focused on adding tests for those areas.

### 3.1 Job Search

File: `backend/tests/test_jobs.py`

I added 9 tests covering:

- Retrieving available job listings.
- Keyword, location and category filtering.
- Combining multiple search filters.
- Case-insensitive location matching.
- Empty search results.
- External API failure handling.

Coverage increased from 14% to 100%.

### 3.2 Professional Profile Management

File: `backend/tests/test_profiles.py`

I added 7 tests covering:

- Creating and retrieving professional profiles.
- Updating existing profiles.
- Default profile values.
- Missing profiles and nonexistent users.
- Maintaining separate profile records for different users.

Coverage increased from 38% to 100%.

### 3.3 Resume Management

File: `backend/tests/test_resumes.py`

I added 13 tests covering:

- Uploading, retrieving and replacing resumes.
- Generating signed resume links.
- Deleting resumes.
- Rejecting invalid file types.
- Rejecting files larger than 5 MB.
- Handling missing resumes and storage service failures.

Coverage increased from 27% to 99%.

### 3.4 Deadline Reminder Command

File: `backend/tests/test_reminder_cli.py`

I added 2 tests to verify that the reminder command executes correctly and displays the number of generated reminders.

Coverage increased from 0% to 91%.

## 4. Frontend Testing Contributions

File: `frontend/src/pages/JobSearch.test.jsx`

After reviewing the existing frontend tests, I added 8 tests specifically for the job search page.

The tests cover:

- Displaying external and recruiter-created job postings.
- Keyword filtering.
- Location filtering.
- Employment category filtering.
- Sending the correct search parameters to the backend.
- Displaying a message when no jobs are found.
- Handling external job listing failures.
- Handling direct job posting failures.

The frontend test suite increased from 81 to 89 tests.

## 5. Software Quality and Maintenance

I reviewed the static analysis results and identified an unused exception variable in JobSearch.jsx. Removing this variable reduced the number of warnings from 4 to 3.

I also ran npm audit, which initially reported two high-severity vulnerabilities. I updated the affected dependencies and verified that the audit no longer reported any vulnerabilities.

After these changes, I reran the frontend tests and production build to check that the maintenance changes did not break existing functionality.

## 6. Acceptance and Regression Testing

I ran the complete backend and frontend test suites, including the existing tests for the new Sprint 4 features:

- AI Resume Feedback.
- AI Job Matching and Scoring.
- AI Mock Interview Practice.
- Share Job Posting.
- Duplicate Application Prevention.

I also verified that the automated tests for features from previous sprints continued to pass.

### Final Testing Results

| Quality metric | Before | After |
|---|---:|---:|
| Backend tests | 102 | 133 |
| Frontend tests | 81 | 89 |
| Total automated tests | 183 | 222 |
| Backend coverage | 80% | 93% |
| Static analysis warnings | 4 | 3 |
| Static analysis errors | 0 | 0 |
| Reported npm vulnerabilities | 2 | 0 |
| Production build | Passed | Passed |

All 39 additional tests passed, along with the existing automated tests.

## 7. Collaboration and Version Control

I organized my Sprint 4 work in a separate branch named `hiba/sprint4-testing` to avoid modifying the main branch directly.

I separated my contributions into commits for backend testing, frontend maintenance and frontend testing. This makes it easier for my teammates to review the changes before merging.

The branch is available for teammate review and integration.

## 8. Repository Evidence

| Contribution | Evidence |
|---|---|
| Backend testing | [Commit bd279fe](https://github.com/sahraali252/SSHAAM/commit/bd279fe) |
| Dependency and lint maintenance | [Commit 09e9046](https://github.com/sahraali252/SSHAAM/commit/09e9046) |
| Frontend testing | [Commit 38b31ea](https://github.com/sahraali252/SSHAAM/commit/38b31ea) |
| Individual development branch | [hiba/sprint4-testing](https://github.com/sahraali252/SSHAAM/tree/hiba/sprint4-testing) |
| Testing report | [Acceptance and Regression Testing](../acceptance-and-regression-testing.md) |
| Backend testing evidence | [Backend Results](../testing-evidence/backend-tests.txt) |
| Frontend testing evidence | [Frontend Results](../testing-evidence/frontend-tests.txt) |
| Static analysis evidence | [Static Analysis Results](../testing-evidence/static-analysis.txt) |
| Security audit evidence | [Security Audit](../testing-evidence/security-audit.txt) |
| Production build evidence | [Build Results](../testing-evidence/build.txt) |
| Continuous integration | [GitHub Actions](https://github.com/sahraali252/SSHAAM/actions) |

## 9. Individual Documentation

My Sprint 4 contributions are documented in:

- [Acceptance and Regression Testing Report](../acceptance-and-regression-testing.md)
- [Testing Evidence](../testing-evidence)
- [Sprint 4 AI Usage Log](../../../AI_Log/Hiba_Tydrini/Sprint4_AI_Usage_Log.md)
- [Personal Reports Folder](../../../AI_Log/Hiba_Tydrini)

I used ChatGPT to help identify missing test scenarios, generate test code, understand coverage results and debug testing issues. I ran the tests locally to verify the generated code and its compatibility with the existing project.

## 10. Contribution Summary

My main contribution during Sprint 4 was improving the quality and reliability of CareerConnect through automated testing and maintenance.

I added 31 backend tests and 8 frontend tests, bringing the total number of automated tests to 222. I also increased backend coverage from 80% to 93%, resolved two reported dependency vulnerabilities and fixed a static analysis warning.

I documented the testing results so that the team can review the changes and use the evidence during the final project presentation.

Three static analysis warnings remain, and frontend coverage was not measured. External services were mocked in relevant tests. Remote CI verification and teammate review of my branch are still pending.

## Repository Reference

https://github.com/sahraali252/SSHAAM
