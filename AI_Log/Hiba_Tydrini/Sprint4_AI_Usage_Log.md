# Sprint 4 AI Usage Log — Hiba Tydrini

## 1. AI Tools Used

| AI Tool | Purpose | Date |
|---|---|---|
| ChatGPT | Help understand existing tests, identify missing coverage and develop additional backend and frontend tests | December 1, 2026 |
| ChatGPT | Help interpret testing results, debug issues, review static analysis warnings and dependency vulnerabilities | December 1, 2026 |
| ChatGPT | Help organize testing documentation and GitHub contributions | December 1, 2026 |

## 2. Prompts Used

The following prompts summarize the requests made during Sprint 4.

### Prompt 1

**AI Tool:** ChatGPT  
**Date:** December 1, 2026

**Prompt:**

Help me complete my assigned Sprint 4 testing responsibilities. Explain how to review the existing backend tests, measure code coverage and identify which modules need additional tests. Help me develop tests without changing existing functionality unnecessarily.

### Prompt 2

**AI Tool:** ChatGPT  
**Date:** December 1, 2026

**Prompt:**

Help me review the frontend tests and add tests for the job search page. Include search filters, different job sources, empty results and error handling. Explain how to run the tests and measure frontend coverage.

### Prompt 3

**AI Tool:** ChatGPT  
**Date:** December 1, 2026

**Prompt:**

Help me understand the static analysis warnings and dependency vulnerabilities. Explain how to fix the issues without breaking existing features. Help me verify the final testing results and document my contributions using the team's Sprint 4 requirements.

## 3. Generated Outputs

### Output 1

**Related Prompt:** Prompt 1

**Summary of AI-generated output:**

- Explained how to use Pytest and Pytest-cov.
- Helped identify backend modules with low test coverage.
- Generated additional test code for job search, professional profiles, resumes and deadline reminders.
- Explained how to mock external services during testing.
- Helped interpret coverage reports and identify remaining uncovered code.

The generated tests were added to the project and tested locally.

### Output 2

**Related Prompt:** Prompt 2

**Summary of AI-generated output:**

- Helped understand the existing frontend testing structure.
- Generated eight additional tests for the job search page.
- Explained how to test filtering and external service failures.
- Explained how to use Vitest with the V8 coverage provider.
- Helped interpret statement, branch, function and line coverage.

The frontend tests were checked by running the complete test suite.

### Output 3

**Related Prompt:** Prompt 3

**Summary of AI-generated output:**

- Explained the reported static analysis warnings.
- Helped identify an unused exception variable.
- Suggested dependency updates to address reported vulnerabilities.
- Explained how to verify the production build.
- Helped organize acceptance testing and regression testing results.
- Helped prepare the individual contribution log and testing report.
- Provided Git commands and guidance for creating a pull request and checking CI results.

The suggestions were checked against the existing project and actual terminal results.

## 4. Validation Activities

- [x] Reviewed the generated output.
- [x] Compared the output against the Sprint 4 requirements.
- [x] Verified generated code or content before using it.
- [x] Tested the relevant functionality locally using automated tests.
- [x] Checked terminal output and application errors.
- [x] Ran relevant unit and acceptance tests.
- [x] Reviewed automated tests covering AI feature privacy, limitations and failure handling.
- [x] Requested clarification or corrected inaccurate output when needed.
- [ ] Completed teammate review of my pull request.
- [ ] Completed the pull request approval and merge process.

### Validation Notes

I ran the existing tests before adding new ones to establish the initial testing results.

After adding the new backend tests, I ran the complete backend test suite again. All 133 tests passed, and backend coverage increased from 80% to 93%.

I also added eight frontend tests and ran the complete frontend test suite. All 89 tests passed across 14 test files.

I measured frontend coverage using Vitest and the V8 coverage provider.

| Frontend coverage metric | Result |
|---|---:|
| Statements | 68.55% |
| Branches | 64.94% |
| Functions | 73.39% |
| Lines | 68.47% |
| JobSearch.jsx statement coverage | 97.97% |

I verified the dependency updates by running npm audit again. The audit reported zero vulnerabilities after the updates.

I also ran static analysis and the production build to check that the changes did not introduce new errors.

Both backend and frontend GitHub Actions checks passed for the tested revision of Pull Request #102.

The AI-related automated tests used mocked external services where necessary. These tests verified application behavior and error handling but did not establish the accuracy of every live AI-generated response.

## 5. Final Decisions

| AI Suggestion/Output | Decision | Reason |
|---|---|---|
| Measure initial backend coverage | Used | Helped identify which modules needed additional tests. |
| Generate additional backend tests | Used | Improved coverage of previously undertested functionality. |
| Mock external services | Used | Allowed tests to run without depending on external APIs. |
| Add job search frontend tests | Used | Improved testing of filters, job sources and error handling. |
| Measure frontend coverage using V8 | Used | Provided actual coverage results for the testing report. |
| Remove unused exception variable | Used | Reduced static analysis warnings without changing functionality. |
| Update affected frontend dependencies | Used | Resolved two reported high-severity vulnerabilities. |
| Refactor remaining React warnings | Not used | Larger changes could introduce regressions near the end of the sprint. |
| Organize testing documentation | Modified and used | Adjusted the content to match actual testing results and project requirements. |

## 6. Sprint 4 Contribution Summary

**Assigned work:** Automated testing, quality assurance, acceptance testing, regression testing, continuous integration verification and software maintenance.

**Completed work:**

- Added 31 backend tests.
- Added eight frontend tests.
- Increased backend coverage from 80% to 93%.
- Measured frontend statement coverage at 68.55%.
- Verified 97.97% statement coverage for JobSearch.jsx.
- Verified that all 222 automated tests passed.
- Reduced remaining static analysis warnings from four to three.
- Resolved two reported high-severity dependency vulnerabilities.
- Verified a successful production build.
- Verified successful backend and frontend CI checks.
- Prepared testing documentation and individual contribution reports.
- Created Pull Request #102.

### Evidence in Repository

- [Backend Testing Commit](https://github.com/sahraali252/SSHAAM/commit/bd279fe)
- [Maintenance Commit](https://github.com/sahraali252/SSHAAM/commit/09e9046)
- [Frontend Testing Commit](https://github.com/sahraali252/SSHAAM/commit/38b31ea)
- [Testing Documentation Commit](https://github.com/sahraali252/SSHAAM/commit/8e66343)
- [Pull Request #102](https://github.com/sahraali252/SSHAAM/pull/102)
- [GitHub Actions Checks](https://github.com/sahraali252/SSHAAM/pull/102/checks)
- [Acceptance and Regression Testing Report](../../docs/sprint-4/acceptance-and-regression-testing.md)
- [Individual Contribution Log](../../docs/sprint-4/contribution-logs/Hiba_Tydrini.md)
- [Frontend Coverage Evidence](../../docs/sprint-4/testing-evidence/frontend-coverage.txt)

**Teammate review:** A code review was requested from Sahra Ali through Pull Request #102. Both GitHub Actions checks passed, and the pull request was successfully merged into main by Saranri on December 1, 2026.

**Merge evidence:** [PR #102](https://github.com/sahraali252/SSHAAM/pull/102)