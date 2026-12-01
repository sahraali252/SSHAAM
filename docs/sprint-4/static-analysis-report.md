# Sprint 4 – Static Analysis and Maintenance Report

**Project:** CareerConnect
**Course:** SOEN 341 – Software Process
**Date:** November 30, 2026
**Status:** Maintenance completed and merged; remaining non-blocking warnings documented.

## 1. Objective

The objective of static analysis during Sprint 4 is to improve the reliability, readability, and maintainability of CareerConnect by identifying coding issues, resolving integration errors, reducing static analysis warnings, and automating software quality checks through CI/CD.

## 2. Static Analysis Tools

| Tool | Purpose |
|---|---|
| Oxlint | Detect coding errors and maintainability issues |
| GitHub Actions | Automate static analysis and testing |
| Vitest | Execute frontend automated tests |
| Pytest | Execute backend automated tests |

The static analysis command is:

`npm run lint`

## 3. CI/CD Integration

Oxlint was integrated into the frontend GitHub Actions workflow through Pull Request #100.

The workflow performs the following steps:

1. Install dependencies using `npm ci`.
2. Perform static analysis using `npm run lint`.
3. Execute frontend automated tests using `npm test`.
4. Generate the production build using `npm run build`.

**Configuration file:** `.github/workflows/frontend-tests.yml`

**Implementation:** Sahra Ali

**Peer reviewer:** Aya Lakhoitri

**Status:** Approved, merged, and successfully validated.

## 4. Identified Issues and Resolutions

During Sprint 4 integration, duplicate declarations were identified in `frontend/src/pages/JobSearch.jsx`, causing frontend compilation and testing failures.

| ID | Identified issue | Resolution | Status |
|---|---|---|---|
| SA-01 | Duplicate getExternalJobUrl import | Removed duplicate import | Resolved |
| SA-02 | Duplicate ShareJobButton import | Removed duplicate import | Resolved |
| SA-03 | Duplicate toDirectJob function | Removed duplicate function | Resolved |
| SA-04 | Missing automated static analysis in CI/CD | Integrated Oxlint into GitHub Actions | Resolved |

The duplicate declarations were corrected through Pull Request #99. Static analysis integration was completed through Pull Request #100.

Both pull requests were reviewed and approved by Aya Lakhoitri before being merged into the main branch.

## 5. Static Analysis Warning Remediation

Following the successful integration of Oxlint, 16 non-blocking warnings were identified across seven frontend files.

A dedicated maintenance branch was created:

`fix/sprint4-lint-warnings`

The maintenance changes were implemented through Pull Request #101.

### 5.1 Maintenance Activities

| File | Original warnings | Maintenance activity |
|---|---:|---|
| Register.jsx | 1 | Removed unused catch parameter |
| Profile.jsx | 4 | Corrected function initialization, Hook dependencies, and unused catch parameters |
| ResumeUpload.jsx | 2 | Improved function initialization and Hook dependencies |
| RecruiterDashboard.jsx | 2 | Stabilized asynchronous loading function using useCallback |
| RecruiterApplications.jsx | 4 | Improved Hook dependencies, filter management, and request cancellation |
| JobSearch.jsx | 2 | Refactored search state management and added request cancellation |
| JobApplication.jsx | 1 | Improved state initialization and component lifecycle management |
| **Total** | **16** | |

The maintenance activities focused on improving code quality without intentionally changing existing application requirements.

### 5.2 Code Quality Improvements

- Removed unused exception parameters.
- Corrected function declaration and initialization order.
- Improved React Hook dependency management.
- Stabilized asynchronous functions using useCallback.
- Improved application state initialization.
- Separated submitted search filters from editable input fields.
- Added cancellation of outdated API requests.
- Improved handling of asynchronous application requests.

## 6. Regression Testing and Test Maintenance

Following the initial maintenance changes, GitHub Actions identified two failing frontend tests in:

`frontend/src/pages/JobSeekerNavigation.test.jsx`

Both failures were related to the introduction of AbortSignal in external job search requests.

The original test assertions expected fetch requests containing only the URL. The maintenance changes introduced an additional request options argument to support cancellation.

The affected assertions were updated to verify both:

- The original expected API endpoint and search parameters.
- The presence of an AbortSignal in the request options.

No existing tests were removed or skipped.

Following these corrections, all 81 frontend tests passed successfully.

### Regression Resolution

| Issue | Resolution | Status |
|---|---|---|
| Job search test assertion mismatch | Updated assertion to verify AbortSignal | Resolved |
| Himalayas search filter test assertion mismatch | Updated assertion while preserving URL validation | Resolved |

This demonstrates the effectiveness of continuous integration in detecting compatibility issues introduced during software maintenance.

## 7. Peer Code Review

### Pull Request #99

**Purpose:** Resolve duplicate declarations causing frontend integration failures.

**Author:** Sahra Ali

**Reviewer:** Aya Lakhoitri

**Review status:** Approved.

**Merge status:** Merged.

### Pull Request #100

**Purpose:** Integrate automated static analysis into GitHub Actions.

**Author:** Sahra Ali

**Reviewer:** Aya Lakhoitri

**Review status:** Approved.

**Merge status:** Merged.

### Pull Request #101

**Purpose:** Address static analysis warnings and improve frontend maintainability.

**Author:** Sahra Ali

**Reviewer:** Melissa Luk

**Review status:** Completed and documented through a GitHub review comment.

**CI status:** Both frontend push and pull request checks passed.

**Merge status:** Successfully merged into main.

The peer review considered the following quality criteria:

- Correctness
- Maintainability
- Security
- Performance
- Testing
- Documentation

Melissa's review provided feedback regarding the maintenance changes across the seven frontend files.

The subsequent test corrections were validated through successful automated CI execution.

## 8. Final Static Analysis and Testing Results

| Metric | Initial integration results | Before warning remediation | Final maintenance results |
|---|---:|---:|---:|
| Static analysis errors | 3 | 0 | 0 |
| Static analysis warnings | 14 | 16 | 4 |
| Frontend test files passed | 10 | 13 | 13 |
| Frontend test files failed | 3 | 0 | 0 |
| Individual frontend tests passed | 54 | 81 | 81 |
| Production build | Skipped | Passed | Passed |
| Frontend CI workflow | Failed | Passed | Passed |

The initial integration and subsequent maintenance results correspond to different code revisions.

### 8.1 Warning Reduction

- Warnings before maintenance: 16
- Warnings after maintenance: 4
- Net warning reduction: 12
- Percentage reduction: 75%
- Remaining static analysis errors: 0

The maintenance activities achieved a 75% reduction in the total number of static analysis warnings while preserving successful automated frontend testing and production build execution.

### 8.2 Final Automated Testing Results

- Frontend test files passed: 13/13
- Individual frontend tests passed: 81/81
- Failed frontend tests: 0
- Static analysis execution: Passed
- Production build: Passed
- Frontend push workflow: Passed
- Frontend pull request workflow: Passed

## 9. Remaining Static Analysis Warnings

Following the maintenance changes, four non-blocking warnings remain.

| File | Line | Identified warning |
|---|---:|---|
| JobSearch.jsx | 129 | Unused catch parameter |
| JobSearch.jsx | 102 | Synchronous state update within an effect |
| RecruiterApplications.jsx | 152 | Synchronous state update within an effect |
| RecruiterDashboard.jsx | 72 | Synchronous state update within an effect |
| **Total** | | **4 warnings** |

These warnings do not prevent static analysis, automated testing, or production build execution.

Further refactoring of the remaining React state management warnings may require additional regression testing to ensure that existing asynchronous behaviour is preserved.

The remaining warnings are documented as outstanding maintenance items rather than being incorrectly classified as resolved.

## 10. Supporting Evidence

| Activity | GitHub reference |
|---|---|
| Original frontend CI failure | [Failed workflow](https://github.com/sahraali252/SSHAAM/actions/runs/46502848690) |
| Earlier successful backend testing | [Backend workflow](https://github.com/sahraali252/SSHAAM/actions/runs/46502848673) |
| Duplicate declaration correction | [Commit e3bb67c](https://github.com/sahraali252/SSHAAM/commit/e3bb67c) |
| Integration maintenance review | [PR #99](https://github.com/sahraali252/SSHAAM/pull/99) |
| Static analysis integration | [Commit 7043060](https://github.com/sahraali252/SSHAAM/commit/7043060) |
| Static analysis integration review | [PR #100](https://github.com/sahraali252/SSHAAM/pull/100) |
| Static analysis integration merge | [Commit cd247b9](https://github.com/sahraali252/SSHAAM/commit/cd247b9) |
| Successful workflow before warning remediation | [Workflow #62](https://github.com/sahraali252/SSHAAM/actions/runs/46536289293) |
| Static analysis warning remediation | [PR #101](https://github.com/sahraali252/SSHAAM/pull/101) |
| Melissa's peer review | [Review comment](https://github.com/sahraali252/SSHAAM/pull/101#pullrequestreview-6123843913) |
| Initial maintenance regression failure | [Failed workflow](https://github.com/sahraali252/SSHAAM/actions/runs/46556666314) |
| Final test correction commit | [Commit 6b0ee12](https://github.com/sahraali252/SSHAAM/commit/6b0ee125ed16eab40a082851a07f9b2b61148ced) |
| Successful maintenance CI workflow | [Successful workflow](https://github.com/sahraali252/SSHAAM/actions/runs/46558084116) |
| Additional successful maintenance CI workflow | [Successful workflow](https://github.com/sahraali252/SSHAAM/actions/runs/46558078136) |
| Final maintenance merge commit | [Commit 436f1cc](https://github.com/sahraali252/SSHAAM/commit/436f1ccbe1d0644bbd37cbd6cbce7720f4c83239) |

## 11. Completion Checklist

- [x] Identify frontend integration errors.
- [x] Resolve duplicate code declarations.
- [x] Integrate Oxlint into the CI/CD pipeline.
- [x] Complete peer review of static analysis integration.
- [x] Verify successful automated static analysis.
- [x] Resolve all detected static analysis errors.
- [x] Identify and document all original static analysis warnings.
- [x] Create dedicated maintenance branch.
- [x] Implement maintenance changes across seven frontend files.
- [x] Reduce the total static analysis warning count by 75%.
- [x] Complete and document peer review of maintenance changes.
- [x] Identify regression test failures introduced during maintenance.
- [x] Correct both failing test assertions.
- [x] Verify all 81 frontend tests pass.
- [x] Verify all 13 frontend test files pass.
- [x] Verify successful frontend production build.
- [x] Verify successful frontend push and pull request CI checks.
- [x] Merge maintenance changes into main.
- [x] Document remaining non-blocking warnings.
- [x] Link maintenance commits, reviews, and pull requests.
- [ ] Complete comprehensive manual regression testing.
- [ ] Address remaining non-blocking warnings in future maintenance.

## 12. Conclusion

Sprint 4 static analysis and maintenance activities improved the reliability and maintainability of CareerConnect through defect resolution, code cleanup, peer reviews, automated testing, and continuous static analysis.

The integration of Oxlint into GitHub Actions established an automated code quality verification process.

The subsequent maintenance activities reduced the static analysis warning count from 16 to 4, representing a 75% reduction.

The final maintenance CI workflows completed successfully with zero static analysis errors, 81 passing automated frontend tests, 13 passing test files, and a successful production build.

Pull Request #101 was peer reviewed, successfully validated through CI, and merged into the main branch.

The remaining four non-blocking warnings are documented for future maintenance.

These activities demonstrate the team's commitment to software quality, continuous integration, regression detection, maintainability, and continuous improvement throughout Sprint 4.
