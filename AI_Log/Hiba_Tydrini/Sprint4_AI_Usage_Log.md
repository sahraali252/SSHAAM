# Sprint 4 AI Usage Log — Hiba Tydrini

## 1. AI Tools Used

| AI Tool | Purpose | Date |
|---|---|---|
| ChatGPT | Understanding automated testing and code coverage | December 1, 2026 |
| ChatGPT | Assistance with test development and debugging | December 1, 2026 |
| ChatGPT | Understanding static analysis warnings and dependency issues | December 1, 2026 |

## 2. Prompts Used

The following prompts summarize my discussions with ChatGPT during Sprint 4.

### Prompt 1

**AI Tool:** ChatGPT

**Prompt:**

How can I identify which parts of the backend need more testing and improve the existing test coverage?

### Prompt 2

**AI Tool:** ChatGPT

**Prompt:**

How can I test the job search functionality, including filters, empty results and cases where an external service fails?

### Prompt 3

**AI Tool:** ChatGPT

**Prompt:**

What do these static analysis warnings and dependency vulnerabilities mean? How can I fix them without affecting existing functionality?

### Prompt 4

**AI Tool:** ChatGPT

**Prompt:**

Explain the differences between statement, branch, function and line coverage. How should I interpret my testing results?

## 3. Generated Outputs

### Output 1

ChatGPT explained how Pytest-cov works and how to identify modules with low test coverage. It also provided test code suggestions for job search, professional profiles, resume management and deadline reminders.

### Output 2

ChatGPT helped me understand the frontend testing structure and provided examples of tests for search filters and API failures. I used its assistance when developing and debugging the additional tests.

### Output 3

ChatGPT explained the static analysis warnings and suggested possible solutions for the dependency vulnerabilities. It helped me understand why these issues occurred and how to verify the changes.

### Output 4

ChatGPT helped me interpret the test results and understand the differences between statement, branch, function and line coverage.

## 4. Validation Activities

- [x] Reviewed AI suggestions before using them.
- [x] Compared suggestions with the existing project.
- [x] Ran backend and frontend tests locally.
- [x] Verified generated test code.
- [x] Checked backend and frontend coverage results.
- [x] Verified static analysis results.
- [x] Verified dependency audit results.
- [x] Verified the production build.
- [x] Checked continuous integration results.
- [x] Requested teammate review.
- [x] Received teammate review feedback on PR #103.
- [x] Verified that both pull requests were merged into main.

### Validation Notes

I ran the existing tests before adding new ones to identify areas that needed improvement.

After adding the additional tests, I ran the complete backend and frontend test suites to verify that the changes worked with the existing project.

I also checked the coverage reports and terminal results to confirm the testing statistics.

| Metric | Initial result | Final result |
|---|---:|---:|
| Backend tests | 102 | 133 |
| Frontend tests | 81 | 89 |
| Total automated tests | 183 | 222 |
| Backend coverage | 80% | 93% |
| Frontend statement coverage | Not measured | 68.55% |
| Failed tests | 0 | 0 |
| Static analysis warnings | 4 | 3 |
| Static analysis errors | 0 | 0 |
| Reported npm vulnerabilities | 2 | 0 |

All 222 automated tests passed during regression testing.

Both backend and frontend GitHub Actions checks passed for PR #102.

PR #102 and PR #103 were successfully merged into main on December 1, 2026.

Teammate review feedback was received on PR #103. Formal approval of PR #102 was not confirmed.

## 5. Final Decisions

| AI Suggestion | Decision | Reason |
|---|---|---|
| Measure backend coverage | Used | Helped identify missing tests. |
| Add tests for modules with low coverage | Used | Improved testing of existing functionality. |
| Mock external services | Used | Allowed tests to run without depending on external APIs. |
| Add job search tests | Used | Improved testing of search filters and error handling. |
| Measure frontend coverage | Used | Helped identify remaining testing gaps. |
| Remove unused exception variable | Used | Reduced static analysis warnings. |
| Update affected dependencies | Used | Addressed reported security vulnerabilities. |
| Refactor remaining React warnings | Not used | Could introduce unnecessary changes near the end of the sprint. |

I checked the suggestions against the existing project before applying them and verified the changes through testing.

## 6. Sprint 4 Contribution Summary

My main responsibility during Sprint 4 was testing and quality assurance.

I added 31 backend tests and eight frontend tests with AI assistance. Backend coverage increased from 80% to 93%, and frontend statement coverage was measured at 68.55%.

I also worked on regression testing, static analysis and dependency maintenance.

ChatGPT helped me understand testing concepts, develop and debug tests and interpret errors and coverage results. I verified the changes by running the tests locally and checking the actual results.

Both of my Sprint 4 pull requests were successfully merged into main.

### Repository Evidence

- [Backend Testing Commit](https://github.com/sahraali252/SSHAAM/commit/bd279fe)
- [Frontend Testing Commit](https://github.com/sahraali252/SSHAAM/commit/38b31ea)
- [Maintenance Commit](https://github.com/sahraali252/SSHAAM/commit/09e9046)
- [PR #102 – Automated Testing and Quality Assurance](https://github.com/sahraali252/SSHAAM/pull/102)
- [PR #103 – Final Testing Documentation](https://github.com/sahraali252/SSHAAM/pull/103)
- [GitHub Actions Results](https://github.com/sahraali252/SSHAAM/pull/102/checks)
- [Acceptance and Regression Testing Report](../../docs/sprint-4/acceptance-and-regression-testing.md)
- [Individual Contribution Log](../../docs/sprint-4/contribution-logs/Hiba_Tydrini.md)
- [Frontend Coverage Evidence](../../docs/sprint-4/testing-evidence/frontend-coverage.txt)
