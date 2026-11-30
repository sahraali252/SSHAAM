# Sprint 4 – Static Analysis and Maintenance Report

**Project:** CareerConnect  
**Course:** SOEN 341 – Software Process  
**Date:** November 30, 2026  
**Status:** In Progress

## 1. Objective

The objective of static analysis and software maintenance during Sprint 4 is to improve the quality, reliability, readability, and maintainability of the CareerConnect platform. This includes identifying code defects, resolving integration issues, and incorporating automated quality checks into the CI/CD pipeline.

## 2. Static Analysis Tool

The team uses Oxlint to perform static code analysis on the React frontend.

| Tool | Purpose |
|---|---|
| Oxlint | Detect coding errors, unused variables, and code quality issues |
| GitHub Actions | Automatically execute quality checks |
| Vitest | Execute frontend unit and acceptance tests |
| Pytest | Execute backend automated tests |

The static analysis command is:

`npm run lint`

## 3. Continuous Integration

Oxlint integration into the frontend CI/CD pipeline was proposed to ensure that static analysis is automatically performed during relevant pushes and pull requests.

The updated workflow includes:

1. Install frontend dependencies using `npm ci`.
2. Execute static analysis using `npm run lint`.
3. Execute frontend tests using `npm test`.
4. Generate the production build using `npm run build`.

**Configuration file:** `.github/workflows/frontend-tests.yml`

**Branch:** `sprint4/static-analysis-ci`

**Status:** Awaiting code review and successful CI validation.

## 4. Identified Issues and Maintenance Activities

During Sprint 4 integration, the frontend CI pipeline identified duplicate declarations in `frontend/src/pages/JobSearch.jsx`.

| Issue ID | Description | Resolution | Status |
|---|---|---|---|
| SA-01 | Duplicate `getExternalJobUrl` import | Removed redundant import | Fix proposed |
| SA-02 | Duplicate `ShareJobButton` import | Removed redundant import | Fix proposed |
| SA-03 | Duplicate `toDirectJob` function | Removed redundant function declaration | Fix proposed |
| SA-04 | Static analysis not integrated into CI/CD | Added `npm run lint` to the frontend workflow | Fix proposed |

The duplicate declarations were identified through frontend CI parser errors. Their removal is intended to restore successful compilation while preserving existing functionality.

## 5. Maintenance and Refactoring

The maintenance activities focused on:

- Removing redundant code.
- Resolving integration errors following Sprint 4 merges.
- Preserving AI Job Matching functionality.
- Preserving Share Job Posting functionality.
- Preserving duplicate application prevention.
- Improving automated software quality verification.

## 6. Supporting Evidence

| Activity | Reference |
|---|---|
| Original frontend CI failure | [GitHub Actions Report](https://github.com/sahraali252/SSHAAM/actions/runs/46502848690) |
| Successful backend tests | [GitHub Actions Report](https://github.com/sahraali252/SSHAAM/actions/runs/46502848673) |
| Duplicate declaration fix | [Commit e3bb67c](https://github.com/sahraali252/SSHAAM/commit/e3bb67c) |
| Static analysis integration | [Commit 7043060](https://github.com/sahraali252/SSHAAM/commit/7043060) |

## 7. Validation Results

### Initial CI Results

- Backend workflow: Passed.
- Frontend test files passed: 10.
- Frontend test files failed: 3.
- Individual frontend tests passed: 54.
- Production build: Skipped due to frontend parsing errors.

### Final Validation Checklist

- [ ] Duplicate declaration fix reviewed and approved.
- [ ] Static analysis integration reviewed and approved.
- [ ] Oxlint successfully executed through GitHub Actions.
- [ ] Static analysis findings documented and addressed.
- [ ] All frontend tests passed.
- [ ] Frontend production build passed.
- [ ] Backend tests passed on the final integrated version.

Final static analysis results and any additional maintenance activities will be documented following successful integration and validation.

## 8. Conclusion

Sprint 4 maintenance activities aim to improve the reliability and maintainability of CareerConnect through code cleanup, automated testing, static analysis, and peer code reviews.

The proposed fixes address the identified integration errors and introduce automated static analysis into the CI/CD pipeline. Final verification remains pending until the corresponding pull requests are reviewed, merged, and successfully validated.
