# CareerConnect — Sprint 4 Work Plan

**Course:** SOEN 341 – Software Process  
**Semester:** Fall 2026  
**Team:** SSHAAM  
**Last Updated:** November 30, 2026

## 1. Sprint Goal

Finalize and integrate CareerConnect features, implement and
validate innovative AI-enhanced functionality, improve software
quality through testing and maintenance, and prepare the
application for the final demonstration.

## 2. Sprint 4 Work

### P0 — AI-Assisted Resume Feedback (US-15)

**Implementation:** Amine Ait Yakoub  
**Reviewer:** Sahra Ali  
**Pull Request:** [#92](https://github.com/sahraali252/SSHAAM/pull/92)

- [x] Integrate Google Gemini into the backend.
- [x] Extract text from uploaded resumes.
- [x] Implement structured AI-generated resume feedback.
- [x] Display resume scores, strengths, and improvement recommendations.
- [x] Implement privacy safeguards and failure handling.
- [x] Create automated tests.
- [x] Integrate feature into main.
- [x] Document retrospective code review.
- [ ] Complete live AI output validation.

**Status:** Implementation complete; final live validation pending.

### P0 — AI Job Matching and Scoring (US-16)

**Implementation:** Amine Ait Yakoub  
**Reviewer:** Sahra Ali  
**Pull Request:** [#93](https://github.com/sahraali252/SSHAAM/pull/93)

- [x] Compare job seeker profiles and resumes with active job postings.
- [x] Generate AI-assisted job matching scores.
- [x] Identify matching and missing skills.
- [x] Display ranked job recommendations.
- [x] Implement structured result validation.
- [x] Implement automated tests and error handling.
- [x] Integrate feature into main.
- [x] Document retrospective code review.
- [ ] Complete live AI output validation.

**Status:** Implementation complete; final live validation pending.

### P1 — Share Job Posting (US-17)

**Implementation:** Amine Ait Yakoub  
**Reviewer:** Sahra Ali  
**Pull Request:** [#94](https://github.com/sahraali252/SSHAAM/pull/94)

- [x] Implement shareable job posting links.
- [x] Support clipboard sharing.
- [x] Support sharing through email and LinkedIn.
- [x] Integrate sharing functionality into the job listing interface.
- [x] Support valid external Himalayas job links.
- [x] Implement automated tests.
- [x] Resolve feature integration conflicts.
- [x] Integrate feature into main.
- [x] Document retrospective code review.
- [ ] Complete final manual integration testing.

**Status:** Implementation complete; final manual testing pending.

### P1 — AI Mock Interview Practice (US-18)

**Implementation:** Amine Ait Yakoub  
**Reviewer:** Sahra Ali  
**Pull Request:** [#98](https://github.com/sahraali252/SSHAAM/pull/98)

- [x] Generate 10 technical and role-specific interview questions.
- [x] Use job descriptions and optional resume information.
- [x] Provide answering tips for each question.
- [x] Integrate interview practice into the application history interface.
- [x] Implement authorization, validation, and failure handling.
- [x] Create automated tests.
- [x] Integrate feature into main.
- [x] Document retrospective code review.
- [ ] Complete live AI output validation.

**Status:** Implementation complete; final live validation pending.

### P0 — Duplicate Application Prevention

**Implementation:** Amine Ait Yakoub  
**Reviewer:** Sahra Ali  
**Pull Request:** [#96](https://github.com/sahraali252/SSHAAM/pull/96)

- [x] Implement consistent job identifier normalization.
- [x] Improve frontend and backend duplicate application checks.
- [x] Maintain database-level duplicate protection.
- [x] Implement AlreadyApplied component.
- [x] Implement useAppliedJobs hook.
- [x] Improve repeated application error handling.
- [x] Implement automated tests.
- [x] Integrate feature changes into main.
- [x] Document retrospective code review.
- [ ] Complete final manual regression testing.

**Status:** Implementation complete; final manual regression testing pending.

### P0 — Software Maintenance and Integration

**Primary Contributors:** Sahra Ali and Amine Ait Yakoub  
**Maintenance Reviewer:** Aya Lakhoitri

- [x] Resolve Sprint 4 feature integration conflicts.
- [x] Investigate frontend CI failures.
- [x] Identify duplicate declarations in JobSearch.jsx.
- [x] Remove duplicate imports and function declarations.
- [x] Restore successful frontend compilation.
- [x] Submit corrective maintenance pull request.
- [x] Obtain teammate approval.
- [x] Merge corrective maintenance into main.
- [x] Verify successful frontend automated testing.
- [ ] Complete final manual regression testing.

**Supporting Evidence:**

- [Frontend Compilation Correction — PR #99](https://github.com/sahraali252/SSHAAM/pull/99)
- [Duplicate Application Prevention — PR #96](https://github.com/sahraali252/SSHAAM/pull/96)

**Status:** Corrective maintenance complete; final manual regression testing pending.

### P0 — Testing and Continuous Integration

**Team:** All members

- [x] Implement automated frontend and backend feature tests.
- [x] Automatically execute tests through GitHub Actions.
- [x] Record successful backend CI execution.
- [x] Resolve frontend CI compilation errors.
- [x] Verify successful frontend automated tests.
- [x] Verify successful frontend production build.
- [ ] Verify final acceptance testing coverage.
- [ ] Complete manual regression testing.
- [ ] Validate live AI-generated outputs.

#### Recorded Quality Results

| Metric | Result |
|---|---|
| Frontend test files | 13/13 passing |
| Frontend individual tests | 81/81 passing |
| Frontend production build | Successful |
| Frontend CI workflow | Passed |
| Backend CI on integrated feature revision | Passed |
| Backend tests reported in PR #98 | 102 passing |

**Supporting Evidence:**

- [Backend CI Workflow](https://github.com/sahraali252/SSHAAM/actions/runs/46502848673)
- [Final Frontend CI Workflow](https://github.com/sahraali252/SSHAAM/actions/runs/46536289293)

**Status:** Automated CI verification complete; final acceptance, regression, and live AI testing outstanding.

### P0 — Static Analysis and Code Quality

**Implementation:** Sahra Ali  
**Reviewer:** Aya Lakhoitri  
**Pull Request:** [#100](https://github.com/sahraali252/SSHAAM/pull/100)

- [x] Integrate Oxlint into the frontend CI/CD pipeline.
- [x] Identify duplicate declaration errors.
- [x] Correct identified compilation errors.
- [x] Synchronize maintenance changes with main.
- [x] Obtain teammate approval for static analysis integration.
- [x] Merge static analysis workflow into main.
- [x] Verify automated lint execution.
- [x] Document remaining static analysis warnings.
- [x] Link corrective maintenance commits and pull requests.
- [x] Prepare Static Analysis and Maintenance Report.
- [ ] Complete remaining warning remediation and associated regression testing.

#### Static Analysis Results

| Metric | Result |
|---|---|
| Static analysis errors | 0 |
| Static analysis warnings | 16 |
| Automated lint execution | Successful |
| Production build | Successful |

**Supporting Documentation:**

- [Static Analysis and Maintenance Report](static-analysis-report.md)
- [Static Analysis Integration — PR #100](https://github.com/sahraali252/SSHAAM/pull/100)

**Status:** Static analysis integration complete; remaining warnings documented.

### P0 — Peer Code Reviews

**Feature Reviewer:** Sahra Ali  
**Maintenance Reviewer:** Aya Lakhoitri

| Pull Request | Reviewer | Review Status |
|---|---|---|
| PR #92 — AI Resume Feedback | Sahra Ali | Retrospective review documented |
| PR #93 — AI Job Matching | Sahra Ali | Retrospective review documented |
| PR #94 — Share Job Posting | Sahra Ali | Retrospective review documented |
| PR #96 — Duplicate Application Prevention | Sahra Ali | Retrospective review documented |
| PR #98 — AI Mock Interview Practice | Sahra Ali | Retrospective review documented |
| PR #99 — Frontend Compilation Correction | Aya Lakhoitri | Formally approved before merge |
| PR #100 — Static Analysis Integration | Aya Lakhoitri | Formally approved before merge |

The reviews address correctness, maintainability, security,
performance, testing, and documentation.

**Status:** Seven pull request reviews documented.

### P1 — Repository Organization and Documentation

**Team:** All members

- [x] Maintain separate frontend and backend directories.
- [x] Maintain automated tests and CI/CD workflows.
- [x] Organize project documentation.
- [x] Establish individual AI usage log directories.
- [x] Upload Sprint 4 meeting minutes.
- [x] Prepare Sprint 4 Work Plan.
- [x] Prepare AI Feature Validation Report.
- [x] Prepare Static Analysis and Maintenance Report.
- [x] Prepare Sprint 4 Team Summary Report.
- [x] Establish individual contribution log directory.
- [ ] Complete and verify all six individual contribution logs.
- [ ] Complete and verify all six individual AI usage logs.
- [ ] Verify all six individual Sprint 4 PDF reports.
- [ ] Complete final meeting minutes verification.
- [ ] Complete final GitHub project board verification.

**Supporting Documentation:**

- [AI Feature Validation Report](ai-feature-validation.md)
- [Static Analysis and Maintenance Report](static-analysis-report.md)
- [Sprint 4 Team Summary Report](sprint-4-summary-report.md)
- [Individual Contribution Logs](contribution-logs/)
- [Individual AI Logs and Reports](../../AI_Log/)
- [Meeting Minutes](../../meeting_minutes/)

**Status:** Main team documentation prepared; individual deliverable verification outstanding.

### P0 — AI Feature Validation

**Team:** All members

- [x] Document AI feature objectives.
- [x] Document AI inputs and expected outputs.
- [x] Document Gemini model configuration.
- [x] Document structured response validation.
- [x] Document authentication and authorization.
- [x] Document privacy safeguards and limitations.
- [x] Document AI service failure handling.
- [x] Document automated testing strategies.
- [x] Define representative and edge-case test scenarios.
- [ ] Execute and record live resume feedback validation.
- [ ] Execute and record live job matching validation.
- [ ] Execute and record live mock interview validation.
- [ ] Verify generated outputs are relevant and supported by provided data.

**Supporting Documentation:**

[AI Feature Validation Report](ai-feature-validation.md)

**Status:** Technical documentation complete; live AI testing outstanding.

### P0 — Final Demonstration

**Team:** All members

- [ ] Verify authentication and profile management.
- [ ] Verify resume management.
- [ ] Verify job searching and filtering.
- [ ] Verify application submission and tracking.
- [ ] Verify recruiter dashboard functionality.
- [ ] Verify notifications and analytics.
- [ ] Demonstrate AI resume feedback.
- [ ] Demonstrate AI job matching.
- [ ] Demonstrate AI mock interview practice.
- [ ] Demonstrate job-sharing functionality.
- [ ] Demonstrate duplicate application prevention.
- [ ] Prepare individual contribution explanations.
- [ ] Prepare technical and AI-assisted decision explanations.
- [ ] Complete recorded demonstration.
- [ ] Prepare live GitHub presentation.

**Status:** Pending final validation and demonstration preparation.

## 3. Sprint Completion Criteria

- [x] All five Sprint 4 feature changes are implemented and integrated.
- [ ] Previously implemented functionality is fully regression-tested.
- [ ] Required TA approvals are confirmed.
- [x] Automated frontend and backend test evidence is recorded.
- [ ] Final acceptance testing is completed.
- [x] Successful continuous integration results are recorded.
- [x] Static analysis is integrated into CI/CD.
- [x] Identified maintenance issues are documented.
- [x] Critical frontend compilation errors are corrected.
- [ ] Remaining static analysis warnings are addressed.
- [x] Sprint 4 features receive documented retrospective peer reviews.
- [x] Maintenance pull requests receive formal teammate approval.
- [x] AI feature validation documentation is prepared.
- [ ] Live AI output validation is completed.
- [x] Meeting minutes are uploaded.
- [ ] Final meeting minutes verification is completed.
- [ ] All six individual contribution logs are completed.
- [ ] All six individual AI usage logs are completed.
- [ ] All six individual PDF reports are uploaded.
- [ ] GitHub project board receives final verification.
- [x] Sprint 4 Team Summary Report is completed.
- [ ] Final application demonstration is prepared.
- [ ] Final repository audit is completed.

## 4. Team Responsibilities

| Team Member | Primary Sprint 4 Responsibilities |
|---|---|
| Sahra Ali | Feature integration, merge conflict resolution, code reviews, frontend CI corrections, static analysis integration, technical documentation, and repository auditing. |
| Amine Ait Yakoub | AI feature implementation, Gemini integration, job sharing, duplicate application prevention, automated testing, and feature documentation. |
| Aya Lakhoitri | GitHub project management, user stories, milestones, repository organization, AI log structure, and maintenance pull request reviews. |
| Melissa Luk | Meeting minutes, project documentation, repository organization, and project management support. |
| Hiba Tyridini | Frontend quality assurance, testing, feature validation, and code review support. |
| Sara Noori | Frontend quality assurance, continuous integration, testing, and code review support. |

Individual contribution logs provide detailed evidence of each
team member's completed activities.

## 5. Board Rules

- **Backlog:** Future work not yet scheduled.
- **Ready:** Sprint 4 work ready to begin.
- **In Progress:** A team member is actively working on the task.
- **In Review:** Work is awaiting peer review or validation.
- **Done:** Work is completed, reviewed, and successfully validated.

Implementation completion and final validation are tracked
separately to ensure that project progress is recorded accurately.

## 6. Repository Reference

[CareerConnect GitHub Repository](https://github.com/sahraali252/SSHAAM)
