# Sprint 4 – AI Usage Log

**Name:** Sara Noori
**Student ID:** 40224277
**Project:** CareerConnect
**Team:** SSHAAM

## 1. AI Tools Used

- ChatGPT

AI assistance was used for backend security analysis,
test generation, debugging, frontend compatibility,
CI verification, and technical documentation.

## 2. Prompts Used

The following summarizes the requests made during
the AI-assisted development process:

- Review existing backend tests and identify missing tests.
- Identify authentication and authorization vulnerabilities.
- Generate security tests for profile and resume endpoints.
- Implement JWT authentication and ownership validation.
- Resolve Python environment compatibility issues.
- Update existing tests following security improvements.
- Update frontend requests to include JWT authorization.
- Review AI feature validation test coverage.
- Interpret automated testing and GitHub Actions results.
- Prepare Sprint 4 testing and contribution documentation.

## 3. Generated Outputs

ChatGPT assisted in generating:

- Six additional backend security tests.
- Profile authentication and authorization modifications.
- Resume authentication and authorization modifications.
- Frontend authorization header modifications.
- Commands for regression testing and debugging.
- AI feature validation documentation updates.
- Backend testing and CI report.
- Individual contribution documentation.

## 4. Validation Activities

I executed the suggested commands and reviewed the
resulting test outputs.

| Validation activity | Result |
|---|---|
| Initial backend tests | 133 passed |
| Final backend tests | 139 passed |
| Additional security tests | 6 passed |
| Frontend tests | 89 passed |
| AI validation tests | 51 passed |
| Combined automated tests | 228 passed |
| Failed tests | 0 |
| Static analysis errors | 0 |
| Static analysis warnings | 3 |
| Production build | Passed |
| Backend GitHub Actions | Passed |
| Frontend GitHub Actions | Passed |

The 51 AI validation tests are included in the
139 backend tests.

The security tests initially failed and passed after
the authentication and authorization improvements.

## 5. Final Decisions

- Retained JWT authentication and ownership validation
  for profile and resume modification endpoints.
- Preserved existing test coverage.
- Updated frontend requests to maintain compatibility.
- Avoided duplicating existing AI validation tests.
- Preserved historical testing documentation.
- Recorded actual testing results and CI evidence.
- Documented remaining limitations.

AI-generated suggestions were validated through
local automated testing and GitHub Actions.

Live Gemini response accuracy was not independently
verified because automated AI tests use mocked services.

Resume read-access authorization requires further review.
Three frontend lint warnings remain.

## Supporting Evidence

- Pull Request:
  https://github.com/sahraali252/SSHAAM/pull/104

- Backend CI:
  https://github.com/sahraali252/SSHAAM/actions/runs/46813274962

- Frontend CI:
  https://github.com/sahraali252/SSHAAM/actions/runs/46813549336/job/143229462312

CI results were verified for commit 573722f.
