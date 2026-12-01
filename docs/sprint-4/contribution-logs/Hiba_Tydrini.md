# Sprint 4 – Individual Contribution Log

**Student:** Hiba Tydrini  
**Student ID:** 40348854  
**Project:** CareerConnect  
**Course:** SOEN 341 – Software Process  
**Team:** SSHAAM  
**Sprint:** 4  
**Last updated:** December 1, 2026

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
- Updating the team summary report with the final testing results.
- Addressing teammate feedback on testing documentation.

## 2. Backend Testing Contributions

I reviewed the existing backend tests and measured the initial code coverage using Pytest-cov.

The initial backend coverage was 80%. I identified several modules that needed additional testing and created four new test files.

| Test file | Tests added | Result |
|---|---:|---|
| test_jobs.py | 9 | Passed |
| test_profiles.py | 7 | Passed |
| test_resumes.py | 13 | Passed |
| test_reminder_cli.py | 2 | Passed |
| **Total** | **31** | **Passed** |

The additional tests covered job search filters, professional profile management, resume management, deadline reminders and external service failures.

### Backend Coverage Results

| Module | Before | After |
|---|---:|---:|
| Job search router | 14% | 100% |
| Professional profile router | 38% | 100% |
| Resume router | 27% | 99% |
| Reminder command | 0% | 91% |
| **Overall backend coverage** | **80%** | **93%** |

The number of uncovered backend statements decreased from 198 to 73.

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

All eight additional tests passed.

The frontend test suite increased from 81 to 89 tests across 14 test files.

### Frontend Coverage Results

| Metric | Coverage |
|---|---:|
| Statements | 68.55% |
| Branches | 64.94% |
| Functions | 73.39% |
| Lines | 68.47% |
| JobSearch.jsx statement coverage | 97.97% |

### Selected Component Coverage

| Component | Statement coverage |
|---|---:|
| JobSearch.jsx | 97.97% |
| AiJobMatches.jsx | 100% |
| MockInterview.jsx | 97.36% |
| NotificationCenter.jsx | 90.47% |
| ShareJobButton.jsx | 95.12% |
| ApplicationTracking.jsx | 89.83% |
| ResumeUpload.jsx | 46.42% |
| Profile.jsx | 2.22% |
| RecruiterApplications.jsx | 2.04% |
| Register.jsx | 0% |

All 89 frontend tests passed.

Frontend coverage was measured locally using Vitest and the V8 coverage provider. An initial frontend coverage percentage was not recorded, so an overall before-and-after comparison is not available.

**Evidence:**

- [Frontend Testing Commit](https://github.com/sahraali252/SSHAAM/commit/38b31ea)
- [Frontend Coverage Results](../testing-evidence/frontend-coverage.txt)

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

### AI Feature Testing

| AI feature | Backend tests | Frontend tests | Result |
|---|---:|---:|---|
| AI Resume Feedback | 19 | 5 | Passed |
| AI Job Matching | 15 | 6 | Passed |
| AI Mock Interview Practice | 17 | 6 | Passed |
| **Total** | **51** | **17** | **Passed** |

The AI-related automated tests used mocked external services where necessary. Manual testing of the integrated AI features was previously completed and reported by other team members.

### Final Testing Results

| Metric | Before | After |
|---|---:|---:|
| Backend tests | 102 | 133 |
| Frontend tests | 81 | 89 |
| Frontend test files | 13 | 14 |
| Total automated tests | 183 | 222 |
| Backend coverage | 80% | 93% |
| Frontend statement coverage | Not measured | 68.55% |
| Failed tests | 0 | 0 |

I added a total of 39 automated tests during Sprint 4.

After PR #102 was merged, I pulled the latest main branch and ran the complete backend and frontend test suites again on December 1, 2026.

All 222 automated tests passed, including all 23 backend and frontend tests for the AI Mock Interview feature.

**Evidence:** [Acceptance and Regression Testing Report](../acceptance-and-regression-testing.md)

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

Three React state-in-effect warnings remain in the following files:

- JobSearch.jsx
- RecruiterDashboard.jsx
- RecruiterApplications.jsx

I avoided making larger changes to these components near the end of the sprint to reduce the risk of introducing regressions.

The latest main branch was also checked again after merging the testing contributions. The tests and production build passed, with no static analysis errors.

**Evidence:** [Maintenance Commit](https://github.com/sahraali252/SSHAAM/commit/09e9046)

## 6. Continuous Integration and Collaboration

I organized my Sprint 4 contributions using two separate GitHub branches:

- `hiba/sprint4-testing`
- `hiba/sprint4-final-docs`

### Pull Request #102 – Automated Testing and Quality Assurance

This pull request included my additional backend and frontend tests, dependency updates, static analysis maintenance and initial testing documentation.

Both backend and frontend GitHub Actions checks passed successfully. The frontend workflow also completed static analysis and the production build.

I requested a code review from Sahra Ali.

The pull request was successfully merged into main by Sara on December 1, 2026.

### Pull Request #103 – Final Testing Documentation and Coverage Results

This pull request included:

- Frontend coverage results and supporting evidence.
- Updated acceptance and regression testing report.
- Updated individual contribution log.
- Updated AI usage log.
- Updated Sprint 4 team summary report.

Sara reviewed the documentation and confirmed that the testing results were consistent with the provided evidence.

She identified two minor documentation issues:

- Inconsistent references to the merge status of PR #102.
- Terminal formatting codes in the frontend coverage evidence.

PR #103 was successfully merged into main by Sara on December 1, 2026.

I updated the acceptance and regression testing report and the individual contribution log to reflect the final merge status of both pull requests.

The remaining documentation cleanup concerns the AI usage log and frontend coverage evidence.

### Final Activity Status

| Activity | Status |
|---|---|
| Backend testing | Completed |
| Frontend testing | Completed |
| Backend coverage verification | Completed |
| Frontend coverage verification | Completed |
| Acceptance testing | Completed |
| Regression testing | Completed |
| Latest main regression verification | Passed |
| Static analysis | Completed |
| Dependency maintenance | Completed |
| Production build | Passed |
| Backend CI checks | Passed |
| Frontend CI checks | Passed |
| Pull request creation | Completed |
| Teammate review request | Completed |
| Documentation peer review | Completed |
| Reviewer feedback | Received |
| PR #102 | Merged into main |
| PR #103 | Merged into main |
| Testing documentation | Uploaded to main |
| Frontend coverage evidence | Uploaded to main |
| Individual contribution log | Uploaded to main |
| AI usage log | Uploaded to main |
| Individual PDF report | Uploaded to main |
| Team summary report | Updated on main |

### GitHub Evidence

- [PR #102 – Automated Testing and Quality Assurance](https://github.com/sahraali252/SSHAAM/pull/102)
- [PR #103 – Final Testing Documentation and Coverage Results](https://github.com/sahraali252/SSHAAM/pull/103)
- [Continuous Integration Results](https://github.com/sahraali252/SSHAAM/pull/102/checks)
- [Teammate Review and Feedback](https://github.com/sahraali252/SSHAAM/pull/103)

## 7. Repository Evidence

### Individual Commits

| Contribution | Evidence |
|---|---|
| Backend testing and coverage improvement | [Commit bd279fe](https://github.com/sahraali252/SSHAAM/commit/bd279fe) |
| Dependency updates and maintenance | [Commit 09e9046](https://github.com/sahraali252/SSHAAM/commit/09e9046) |
| Frontend job search tests | [Commit 38b31ea](https://github.com/sahraali252/SSHAAM/commit/38b31ea) |
| Initial testing documentation | [Commit 8e66343](https://github.com/sahraali252/SSHAAM/commit/8e66343) |
| Individual Sprint 4 PDF report | [Commit f63970f](https://github.com/sahraali252/SSHAAM/commit/f63970f) |
| Final testing and coverage documentation | [Commit ba00b74](https://github.com/sahraali252/SSHAAM/commit/ba00b74) |
| Updated Sprint 4 team summary | [Commit 0dde173](https://github.com/sahraali252/SSHAAM/commit/0dde173) |

### Pull Requests

| Pull request | Status |
|---|---|
| [PR #102 – Automated Testing and Quality Assurance](https://github.com/sahraali252/SSHAAM/pull/102) | Merged |
| [PR #103 – Final Testing Documentation and Coverage Results](https://github.com/sahraali252/SSHAAM/pull/103) | Reviewed and merged |

### Testing Evidence

- [Backend Tests and Coverage](../testing-evidence/backend-tests.txt)
- [Frontend Tests](../testing-evidence/frontend-tests.txt)
- [Frontend Coverage](../testing-evidence/frontend-coverage.txt)
- [Static Analysis Results](../testing-evidence/static-analysis.txt)
- [Dependency Security Audit](../testing-evidence/security-audit.txt)
- [Production Build](../testing-evidence/build.txt)
- [GitHub Actions](https://github.com/sahraali252/SSHAAM/actions)

## 8. Individual Documentation

I prepared and updated the following documents to record my Sprint 4 contributions:

- [Acceptance and Regression Testing Report](../acceptance-and-regression-testing.md)
- [Sprint 4 AI Usage Log](../../../AI_Log/Hiba_Tydrini/Sprint4_AI_Usage_Log.md)
- [Individual Sprint 4 PDF Report](../../../AI_Log/Hiba_Tydrini/Sprint_4_Report_Hiba_Tydrini.pdf)
- [Sprint 4 Team Summary Report](../sprint-4-summary-report.md)

I also uploaded the supporting testing evidence, including the backend and frontend test results, coverage reports, static analysis results, dependency security audit and production build results.

I used ChatGPT to help identify testing gaps, generate test code, understand coverage results, debug issues and organize the testing documentation.

I verified the generated tests by running them against the existing project and reviewing the results.

The testing contributions and documentation were integrated into main through PR #102 and PR #103.

## 9. Contribution Summary

My main contribution during Sprint 4 was improving the testing coverage and overall reliability of CareerConnect.

I added 31 backend tests and eight frontend tests, bringing the total number of automated tests from 183 to 222.

### Final Results

| Metric | Final result |
|---|---:|
| Additional backend tests | 31 |
| Additional frontend tests | 8 |
| Total additional tests | 39 |
| Total backend tests | 133 |
| Total frontend tests | 89 |
| Total passing automated tests | 222 |
| Failed automated tests | 0 |
| Backend coverage | 93% |
| Backend coverage improvement | 13 percentage points |
| Frontend statement coverage | 68.55% |
| Job search statement coverage | 97.97% |
| Static analysis warnings | 3 |
| Static analysis errors | 0 |
| Reported npm vulnerabilities | 0 |
| Production build | Passed |
| Backend CI | Passed |
| Frontend CI | Passed |

I also reduced the remaining static analysis warnings, resolved two reported dependency vulnerabilities and verified that the production build completed successfully.

Both of my Sprint 4 pull requests were successfully merged into main. I received teammate feedback on the final documentation and began addressing the identified issues.

### Remaining Limitations

- Some frontend components still require additional test coverage.
- Three frontend static analysis warnings remain.
- One Python dependency deprecation warning remains.
- Authentication and ownership enforcement on profile and resume endpoints require further review.
- External AI services were mocked in relevant automated tests.
- No initial frontend coverage percentage was recorded.
- Formal GitHub approval of PR #102 was not confirmed.

Overall, my contributions helped improve the testing coverage and provided additional evidence that the existing and newly implemented features work under the tested conditions.

My work is documented through automated tests, coverage reports, GitHub commits, continuous integration results, teammate feedback and merged pull requests.

## Repository Reference

https://github.com/sahraali252/SSHAAM
