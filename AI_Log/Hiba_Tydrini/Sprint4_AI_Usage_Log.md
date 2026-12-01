# Sprint 4 AI Usage Log — Hiba Tydrini

## 1. AI Tools Used

| AI Tool | Purpose | Date |
|---|---|---|
| ChatGPT | Help identify missing test coverage, generate automated tests, understand testing results, debug errors and organize testing documentation | December 1, 2026 |

## 2. Prompts Used

The following prompts summarize the requests made during the testing and documentation process.

### Prompt 1

**AI Tool:** ChatGPT  
**Date:** December 1, 2026

**Prompt:**

Help me review the existing backend tests for CareerConnect. Explain the coverage results and identify which modules need additional tests. Help me add tests without changing the existing functionality.

### Prompt 2

**AI Tool:** ChatGPT  
**Date:** December 1, 2026

**Prompt:**

Help me review the frontend tests and identify important missing scenarios. Explain how to test job search filters, empty results and API failures. Help me debug the tests if they fail.

### Prompt 3

**AI Tool:** ChatGPT  
**Date:** December 1, 2026

**Prompt:**

Help me understand the static analysis warnings and dependency vulnerabilities. Identify what can be fixed without affecting existing features and explain how to verify the changes.

### Prompt 4

**AI Tool:** ChatGPT  
**Date:** December 1, 2026

**Prompt:**

Help me document my Sprint 4 testing contributions, including test cases, expected results, actual results, coverage improvements and GitHub evidence. Follow the existing documentation format used by my team.

## 3. Generated Outputs

### Output 1

**Related Prompt:** Prompt 1

**Summary of AI-generated output:**

- Explained how to measure backend coverage using Pytest-cov.
- Helped identify modules with low test coverage.
- Generated tests for job search, professional profiles, resume management and deadline reminders.
- Explained how mocked external services work.
- Helped understand the coverage report and test results.

The generated tests were added to the project and executed locally.

### Output 2

**Related Prompt:** Prompt 2

**Summary of AI-generated output:**

- Helped identify missing frontend test scenarios.
- Generated eight additional tests for the job search page.
- Explained how to mock API responses using Vitest.
- Helped debug and adjust the tests to match the existing frontend implementation.
- Explained how to run individual tests and the complete test suite.

### Output 3

**Related Prompt:** Prompt 3

**Summary of AI-generated output:**

- Explained the static analysis warnings.
- Helped identify an unused exception variable.
- Provided guidance for resolving dependency vulnerabilities.
- Suggested rerunning the tests, security audit and production build after the changes.
- Explained the risks of modifying the remaining React warnings near the end of the sprint.

### Output 4

**Related Prompt:** Prompt 4

**Summary of AI-generated output:**

- Helped organize the acceptance and regression testing report.
- Helped document the expected and actual test results.
- Organized the coverage improvements into tables.
- Helped prepare the individual contribution log.
- Provided Git commands for organizing and pushing the changes to my individual branch.

## 4. Validation Activities

- [x] Reviewed the generated output.
- [x] Compared the output against the Sprint 4 requirements.
- [x] Verified generated code before using it.
- [x] Tested the relevant code locally.
- [x] Checked terminal output and application errors.
- [x] Ran relevant unit and automated acceptance tests.
- [x] Requested clarification or corrections when needed.
- [ ] Completed teammate review of my changes.
- [ ] Completed pull request approval and merge.

**Validation notes:**

I ran the existing backend and frontend tests before making changes to establish the initial testing results.

After adding the generated tests, I ran them individually to identify any errors. I then ran the complete test suites to verify that the existing functionality was not affected.

The backend coverage increased from 80% to 93%. The final testing session resulted in 133 passing backend tests and 89 passing frontend tests.

I also ran the static analysis tool, npm audit and the frontend production build to verify the maintenance changes.

External services were mocked in relevant tests. Live AI response accuracy was not independently evaluated as part of my testing work.

## 5. Final Decisions

| AI Suggestion/Output | Decision | Reason |
|---|---|---|
| Measure backend coverage | Used | Helped identify areas that needed more tests. |
| Generate additional backend tests | Used and verified | Improved coverage for previously under-tested modules. |
| Generate frontend job search tests | Modified and used | Adjusted the tests to match the existing frontend behavior. |
| Mock external services | Used | Allowed tests to run without depending on live external APIs. |
| Update affected dependencies | Used | Resolved the two reported high-severity vulnerabilities. |
| Remove unused exception variable | Used | Fixed a static analysis warning without changing functionality. |
| Modify remaining React warnings | Not used | Avoided unnecessary changes to existing features near the end of the sprint. |
| Run complete regression testing | Used | Verified that the existing automated tests continued to pass. |
| Organize testing documentation | Used | Helped present the results and supporting evidence clearly. |

## 6. Sprint 4 Contribution Summary

**Assigned work:**

Quality assurance, automated testing, acceptance testing, regression testing, continuous integration and testing documentation.

**Completed work:**

- Added 31 backend tests.
- Added 8 frontend tests.
- Increased backend coverage from 80% to 93%.
- Ran the complete automated test suites with 222 passing tests.
- Resolved two reported dependency vulnerabilities.
- Fixed one static analysis warning.
- Verified the frontend production build.
- Prepared testing evidence and individual documentation.

**Evidence in repository:**

- [Backend testing commit](https://github.com/sahraali252/SSHAAM/commit/bd279fe)
- [Frontend maintenance commit](https://github.com/sahraali252/SSHAAM/commit/09e9046)
- [Frontend testing commit](https://github.com/sahraali252/SSHAAM/commit/38b31ea)
- [Acceptance and Regression Testing Report](../../docs/sprint-4/acceptance-and-regression-testing.md)
- [Individual Contribution Log](../../docs/sprint-4/contribution-logs/Hiba_Tydrini.md)
- [Testing Evidence](../../docs/sprint-4/testing-evidence)

**Teammate review:**

Pending pull request review and approval.
