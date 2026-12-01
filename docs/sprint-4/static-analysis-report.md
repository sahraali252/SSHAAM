# Sprint 4 – Static Analysis and Maintenance Report

**Project:** CareerConnect  
**Course:** SOEN 341 – Software Process  
**Date:** November 30, 2026  
**Status:** Static analysis integrated and validated; remaining warnings documented.

## 1. Objective

The objective of static analysis during Sprint 4 is to improve the reliability, readability, and maintainability of CareerConnect by identifying coding issues, resolving integration errors, and automating software quality checks through CI/CD.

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

**Status:** Approved, merged, and successfully validated on the main branch.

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

## 5. Final Static Analysis and Testing Results

| Metric | Initial result | Final result |
|---|---|---|
| Static analysis errors | 3 | 0 |
| Static analysis warnings | 14 | 16 |
| Frontend test files passed | 10 | 13 |
| Frontend test files failed | 3 | 0 |
| Individual frontend tests passed | 54 | 81 |
| Production build | Skipped | Passed |
| Frontend CI workflow | Failed | Passed |

The final frontend workflow completed successfully on November 30, 2026, in 25 seconds.

The initial and final static analysis results correspond to different integrated code revisions.

## 6. Remaining Static Analysis Warnings

The final Oxlint execution identified 16 non-blocking warnings.

| File | Warning count |
|---|---:|
| RecruiterApplications.jsx | 4 |
| Profile.jsx | 4 |
| ResumeUpload.jsx | 2 |
| JobSearch.jsx | 2 |
| RecruiterDashboard.jsx | 2 |
| Register.jsx | 1 |
| JobApplication.jsx | 1 |
| **Total** | **16** |

### Warning Categories and Recommended Resolutions

| Category | Count | Recommended resolution |
|---|---:|---|
| Missing React Hook dependencies | 6 | Review dependency arrays and stabilize callback functions |
| Variable initialization | 4 | Review declaration and initialization order |
| Synchronous state updates inside effects | 3 | Refactor unnecessary state updates |
| Unused catch parameters | 3 | Remove unused parameters or improve error handling |

These warnings do not prevent successful execution of the current CI pipeline. However, they remain outstanding maintenance issues and should be addressed through subsequent code improvements and regression testing.

## 7. Supporting Evidence

| Activity | GitHub reference |
|---|---|
| Original frontend CI failure | [Failed workflow](https://github.com/sahraali252/SSHAAM/actions/runs/46502848690) |
| Successful backend testing | [Backend workflow](https://github.com/sahraali252/SSHAAM/actions/runs/46502848673) |
| Duplicate declaration correction | [Commit e3bb67c](https://github.com/sahraali252/SSHAAM/commit/e3bb67c) |
| Maintenance pull request and review | [PR #99](https://github.com/sahraali252/SSHAAM/pull/99) |
| Static analysis integration | [Commit 7043060](https://github.com/sahraali252/SSHAAM/commit/7043060) |
| Static analysis pull request and review | [PR #100](https://github.com/sahraali252/SSHAAM/pull/100) |
| Final integration commit | [Commit cd247b9](https://github.com/sahraali252/SSHAAM/commit/cd247b9) |
| Final successful frontend workflow | [GitHub Actions – Workflow #62](https://github.com/sahraali252/SSHAAM/actions/runs/46536289293) |

## 8. Completion Checklist

- [x] Identify frontend integration errors.
- [x] Resolve duplicate code declarations.
- [x] Complete peer review of maintenance changes.
- [x] Integrate Oxlint into the CI/CD pipeline.
- [x] Complete peer review of static analysis integration.
- [x] Verify successful automated static analysis.
- [x] Resolve all detected static analysis errors.
- [x] Document remaining warnings.
- [x] Verify all 81 frontend tests pass.
- [x] Verify all 13 frontend test files pass.
- [x] Verify successful frontend production build.
- [x] Link maintenance commits and pull requests to the report.
- [ ] Resolve remaining non-blocking warnings.
- [ ] Complete final manual regression testing.

## 9. Conclusion

Sprint 4 maintenance activities improved the reliability and maintainability of CareerConnect through defect resolution, code cleanup, peer reviews, automated testing, and continuous static analysis.

The final frontend CI workflow completed successfully with zero static analysis errors, 16 documented warnings, 81 passing automated tests, and a successful production build.

Integrating Oxlint into GitHub Actions ensures that future frontend changes are automatically evaluated for potential code-quality issues, supporting continuous software maintenance and improvement.
