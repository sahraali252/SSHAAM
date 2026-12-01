# Sprint 4 – Individual Contribution Log

**Student:** Hiba Tydrini  
**Student ID:** 40348854  
**Project:** CareerConnect  
**Course:** SOEN 341 – Software Process  
**Team:** SSHAAM  
**Sprint:** 4

## 1. Assigned Responsibilities

During Sprint 4, my main responsibilities were automated testing, quality assurance, acceptance testing, regression testing and software maintenance.

My assigned tasks included:

- Reviewing existing backend and frontend tests.
- Identifying areas with insufficient test coverage.
- Developing additional automated tests.
- Verifying Sprint 4 feature functionality.
- Reviewing static analysis results.
- Verifying continuous integration results.
- Documenting testing scenarios and results.
- Preparing individual contribution and AI usage documentation.

## 2. Backend Testing Contributions

I reviewed the existing backend tests and measured the initial code coverage using Pytest-cov.

The initial backend coverage was 80%. I identified several modules that needed additional testing and created four new test files.

| Test file | Tests added |
|---|---:|
| test_jobs.py | 9 |
| test_profiles.py | 7 |
| test_resumes.py | 13 |
| test_reminder_cli.py | 2 |
| **Total** | **31** |

The additional tests covered job search filters, professional profile management, resume management, deadline reminders and external service failures.

### Backend Coverage Results

| Module | Before | After |
|---|---:|---:|
| Job search router | 14% | 100% |
| Professional profile router | 38% | 100% |
| Resume router | 27% | 99% |
| Reminder command | 0% | 91% |
| Overall backend coverage | 80% | 93% |

All 133 backend tests passed after the additional tests were implemented.

**Evidence:** [Backend Testing Commit](https://github.com/sahraali252/SSHAAM/commit/bd279fe)

## 3. Frontend Testing Contributions

I reviewed the existing frontend tests and created `JobSearch.test.jsx` to improve testing of the job search functionality.

I added eight automated tests covering:

- Loading external and recruiter job postings.
- Searching by keyword.
- Filtering by location.
- Filtering by category.
- Combining multiple search filters.
- Handling empty search results.
- Handling external job listing failures.
- Handling recruiter job posting failures.

The frontend test suite increased from 81 to 89 tests across 14 test files.

### Frontend Coverage Results

| Metric | Coverage |
|---|---:|
| Statements | 68.55% |
| Branches | 64.94% |
| Functions | 73.39% |
| Lines | 68.47% |
| JobSearch.jsx statement coverage | 97.97% |

All 89 frontend tests passed.

Frontend coverage was measured locally using Vitest and the V8 coverage provider. An initial frontend coverage percentage was not recorded.

**Evidence:** [Frontend Testing Commit](https://github.com/sahraali252/SSHAAM/commit/38b31ea)

## 4. Acceptance and Regression Testing

I ran the complete backend and frontend test suites to verify that the existing functionality and Sprint 4 features continued working after the additional tests and maintenance changes.

The tested functionality included:

- AI Resume Feedback.
- AI Job Matching and Scoring.
- AI Mock Interview Practice.
- Share Job Posting.
- Duplicate Application Prevention.
- Notifications and Reminders.
- Job Search.
- Professional Profile Management.
- Resume Management.
- Application Tracking.

I documented representative test scenarios, expected results, actual results and pass or fail statuses in the acceptance and regression testing report.

The AI-related automated tests used mocked external services where necessary. Manual testing of the integrated AI features was previously completed and reported by other team members.

### Final Testing Results

| Metric | Before | After |
|---|---:|---:|
| Backend tests | 102 | 133 |
| Frontend tests | 81 | 89 |
| Total automated tests | 183 | 222 |
| Backend coverage | 80% | 93% |
| Frontend statement coverage | Not measured | 68.55% |
| Failed tests | 0 | 0 |

I added a total of 39 automated tests during Sprint 4.

All 222 automated tests passed during the final local regression testing session.

## 5. Software Quality and Maintenance

I reviewed the frontend static analysis results and identified an unused exception variable in `JobSearch.jsx`.

I removed the unused variable, reducing the remaining static analysis warnings from four to three.

I also ran a dependency security audit and identified two reported high-severity vulnerabilities. I updated the affected frontend dependencies and verified the changes by running the tests, static analysis and production build again.

| Quality metric | Before | After |
|---|---:|---:|
| Static analysis warnings | 4 | 3 |
| Static analysis errors | 0 | 0 |
| Reported npm vulnerabilities | 2 | 0 |
| Production build | Passed | Passed |

Three React state-in-effect warnings remain. I avoided making larger changes to these components near the end of the sprint to reduce the risk of introducing regressions.

**Evidence:** [Maintenance Commit](https://github.com/sahraali252/SSHAAM/commit/09e9046)

## 6. Continuous Integration and Collaboration

I organized my Sprint 4 contributions using a separate GitHub branch:

`hiba/sprint4-testing`

I committed and pushed the backend tests, frontend tests, maintenance changes and testing documentation.

I created Pull Request #102 to integrate my contributions into the main branch.

Both backend and frontend GitHub Actions checks passed for the tested pull request revision.

The frontend workflow also successfully completed static analysis and the production build.

I requested a code review from Sahra Ali before merging my changes.

| Activity | Status |
|---|---|
| Local backend testing | Completed |
| Local frontend testing | Completed |
| Backend coverage verification | Completed |
| Frontend coverage verification | Completed |
| Backend CI checks | Passed |
| Frontend CI checks | Passed |
| Pull request creation | Completed |
| Teammate review request | Completed |
| Teammate approval | Pending |
| Final merge | Pending |

**Pull Request:** [PR #102 – Sprint 4 Automated Testing and Quality Assurance](https://github.com/sahraali252/SSHAAM/pull/102)

**CI Evidence:** [Pull Request Checks](https://github.com/sahraali252/SSHAAM/pull/102/checks)

## 7. Repository Evidence

| Contribution | Evidence |
|---|---|
| Backend testing and coverage | [Commit bd279fe](https://github.com/sahraali252/SSHAAM/commit/bd279fe) |
| Dependency updates and maintenance | [Commit 09e9046](https://github.com/sahraali252/SSHAAM/commit/09e9046) |
| Frontend job search tests | [Commit 38b31ea](https://github.com/sahraali252/SSHAAM/commit/38b31ea) |
| Testing documentation | [Commit 8e66343](https://github.com/sahraali252/SSHAAM/commit/8e66343) |
| Sprint 4 contributions | [Pull Request #102](https://github.com/sahraali252/SSHAAM/pull/102) |
| Continuous integration | [GitHub Actions](https://github.com/sahraali252/SSHAAM/actions) |

### Testing Evidence

- [Backend Tests and Coverage](../testing-evidence/backend-tests.txt)
- [Frontend Tests](../testing-evidence/frontend-tests.txt)
- [Frontend Coverage](../testing-evidence/frontend-coverage.txt)
- [Static Analysis Results](../testing-evidence/static-analysis.txt)
- [Dependency Security Audit](../testing-evidence/security-audit.txt)
- [Production Build](../testing-evidence/build.txt)

## 8. Individual Documentation

I prepared the following documents to record my Sprint 4 contributions:

- [Acceptance and Regression Testing Report](../acceptance-and-regression-testing.md)
- [Sprint 4 AI Usage Log](../../../AI_Log/Hiba_Tydrini/Sprint4_AI_Usage_Log.md)
- [Individual Sprint 4 PDF Report](../../../AI_Log/Hiba_Tydrini/Sprint_4_Report_Hiba_Tydrini.pdf)

I used ChatGPT to help identify testing gaps, generate test code, understand coverage results, debug issues and organize the testing documentation.

I verified the generated tests by running them against the existing project and reviewing the results.

## 9. Contribution Summary

My main contribution during Sprint 4 was improving the testing coverage and overall reliability of CareerConnect.

I added 31 backend tests and eight frontend tests, bringing the total number of automated tests to 222.

Backend coverage increased from 80% to 93%. Frontend statement coverage reached 68.55%, with the job search page reaching 97.97%.

I also reduced the remaining static analysis warnings, resolved two reported dependency vulnerabilities and verified that the production build completed successfully.

My contributions helped provide additional evidence that the existing and newly implemented features work under the tested conditions.

Some frontend coverage gaps and static analysis warnings remain. Authentication and ownership enforcement on profile and resume endpoints also require further review.

My work is documented through automated tests, coverage reports, GitHub commits, continuous integration results and Pull Request #102.

## Repository Reference

https://github.com/sahraali252/SSHAAM
