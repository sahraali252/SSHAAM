# CareerConnect — Sprint 4 Work Plan

**Course:** SOEN 341 – Software Process  
**Semester:** Fall 2026  
**Team:** SSHAAM  
**Last Updated:** November 30, 2026

## 1. Sprint Goal

Finalize and integrate CareerConnect features, implement and validate innovative AI-enhanced functionality, improve software quality through testing and maintenance, and prepare the application for the final demonstration.

The team discussed the Sprint 4 feature scope with the TA, who confirmed that the existing functionality was appropriate and recommended adding AI-enhanced functionality.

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
- [x] Perform live AI feature testing.
- [x] Verify successful feature operation.

**Status:** Implementation, integration, automated testing, and manual feature testing completed.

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
- [x] Perform live AI feature testing.
- [x] Verify successful feature operation.

**Status:** Implementation, integration, automated testing, and manual feature testing completed.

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
- [x] Perform manual feature integration testing.

**Status:** Implementation, integration, and feature testing completed.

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
- [x] Perform live AI feature testing.
- [x] Verify successful feature operation.

**Status:** Implementation, integration, automated testing, and manual feature testing completed.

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
- [x] Perform manual feature testing.

**Status:** Implementation, integration, and feature testing completed.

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
- [x] Perform manual testing of integrated Sprint 4 features.

**Supporting Evidence:**

- [Frontend Compilation Correction — PR #99](https://github.com/sahraali252/SSHAAM/pull/99)
- [Duplicate Application Prevention — PR #96](https://github.com/sahraali252/SSHAAM/pull/96)

**Status:** Corrective maintenance and integrated Sprint 4 feature testing completed.

### P0 — Testing and Continuous Integration

**Team:** All members

- [x] Implement automated frontend and backend feature tests.
- [x] Automatically execute tests through GitHub Actions.
- [x] Record successful backend CI execution.
- [x] Resolve frontend CI compilation errors.
- [x] Verify successful frontend automated tests.
- [x] Verify successful frontend production build.
- [x] Perform manual application testing.
- [x] Test the three implemented AI-enhanced features.
- [x] Verify successful operation of Sprint 4 features.
- [x] Document reported manual testing results.
- [ ] Confirm comprehensive acceptance and regression testing coverage.

#### Manual Application Testing

The CareerConnect application was manually tested by Amine Ait Yakoub and subsequently tested by Sahra Ali using Aya Lakhoitri's computer.

The manual testing confirmed successful operation of the Sprint 4 features, including:

- AI Resume Feedback.
- AI Job Matching and Scoring.
- AI Mock Interview Practice.
- Share Job Posting.
- Duplicate Application Prevention.

Manual testing supplemented the automated frontend and backend testing performed through GitHub Actions.

The reported manual testing results are documented in the AI Feature Validation Report.

#### Recorded Quality Results

| Metric | Result |
|---|---|
| Frontend test files | 13/13 passing |
| Frontend individual tests | 81/81 passing |
| Frontend production build | Successful |
| Frontend CI workflow | Passed |
| Backend CI on integrated feature revision | Passed |
| Backend tests reported in PR #98 | 102 passing |
| Manual Sprint 4 feature testing | Successful |
| Live AI feature testing | Successful |

**Supporting Evidence:**

- [Backend CI Workflow](https://github.com/sahraali252/SSHAAM/actions/runs/46502848673)
- [Final Frontend CI Workflow](https://github.com/sahraali252/SSHAAM/actions/runs/46536289293)
- [AI Feature Validation Report](ai-feature-validation.md)

**Status:** Automated testing and manual Sprint 4 feature testing completed. Comprehensive acceptance, regression, and edge-case coverage remains subject to final verification.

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
- [ ] Address remaining static analysis warnings.

#### Static Analysis Results

| Metric | Result |
|---|---|
| Static analysis errors | 0 |
| Static analysis warnings | 16 |
| Automated lint execution | Successful |
| Production build | Successful |

The remaining warnings are documented as non-blocking maintenance issues.

The automated static analysis workflow executes successfully without preventing automated testing or production building.

**Supporting Documentation:**

- [Static Analysis and Maintenance Report](static-analysis-report.md)
- [Static Analysis Integration — PR #100](https://github.com/sahraali252/SSHAAM/pull/100)

**Status:** Static analysis integration and critical error correction completed. Remaining warnings documented.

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

The reviews address:

- Correctness.
- Maintainability.
- Security.
- Performance.
- Testing.
- Documentation.

- [x] Document reviews for all five Sprint 4 feature pull requests.
- [x] Review corrective maintenance changes.
- [x] Review static analysis integration.
- [x] Obtain formal approval for both maintenance pull requests.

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
- [x] Update AI Feature Validation Report with manual testing results.
- [x] Prepare Static Analysis and Maintenance Report.
- [x] Prepare Sprint 4 Team Summary Report.
- [x] Establish individual contribution log directory.
- [x] Complete Sahra's individual contribution log.
- [x] Complete Sahra's individual AI Usage Log.
- [x] Complete Sahra's individual Sprint 4 PDF report.
- [x] Complete Amine's individual contribution log.
- [x] Complete Amine's individual AI Usage Log.
- [x] Complete Amine's individual Sprint 4 PDF report.
- [x] Complete Aya's individual contribution log.
- [x] Complete Aya's individual AI Usage Log.
- [x] Complete Aya's individual Sprint 4 PDF report.
- [x] Complete Melissa's individual contribution log.
- [x] Complete Melissa's individual AI Usage Log.
- [x] Complete Melissa's individual Sprint 4 PDF report.
- [ ] Complete Hiba's individual contribution log.
- [ ] Complete Hiba's individual AI Usage Log.
- [ ] Complete Hiba's individual Sprint 4 PDF report.
- [ ] Complete Sara's individual contribution log.
- [ ] Complete Sara's individual AI Usage Log.
- [ ] Complete Sara's individual Sprint 4 PDF report.
- [ ] Verify all six individual contribution logs.
- [ ] Verify all six individual AI Usage Logs.
- [ ] Verify all six individual Sprint 4 PDF reports.
- [ ] Complete final meeting minutes verification.
- [ ] Complete final GitHub project board verification.

#### Individual Deliverable Progress

| Team Member | PDF Report | AI Usage Log | Contribution Log |
|---|---|---|---|
| Sahra Ali | Completed | Completed | Completed |
| Amine Ait Yakoub | Completed | Completed | Completed |
| Aya Lakhoitri | Completed | Completed | Completed |
| Melissa Luk | Completed | Completed | Completed |
| Hiba Tyridini | Pending | Pending | Pending |
| Sara Noori | Pending | Pending | Pending |

The individual completion statuses reflect the team's reported progress.

Each team member is responsible for completing and maintaining their own individual documentation.

**Supporting Documentation:**

- [AI Feature Validation Report](ai-feature-validation.md)
- [Static Analysis and Maintenance Report](static-analysis-report.md)
- [Sprint 4 Team Summary Report](sprint-4-summary-report.md)
- [Individual Contribution Logs](contribution-logs/)
- [Individual AI Logs and Reports](../../AI_Log/)
- [Meeting Minutes](../../meeting_minutes/)

**Status:** Main team documentation completed. Individual documentation for four team members completed. Remaining individual deliverables are assigned to Hiba and Sara.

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
- [x] Perform live AI Resume Feedback testing.
- [x] Perform live AI Job Matching testing.
- [x] Perform live AI Mock Interview testing.
- [x] Verify successful operation of all three AI-enhanced features.
- [x] Record reported manual testing results in the AI Feature Validation Report.
- [x] Document the distinction between automated and live AI testing.
- [x] Document limitations of AI-generated responses.
- [ ] Confirm comprehensive coverage of representative and edge-case inputs.

#### AI Feature Testing Results

| Feature | Automated Testing | Manual Live Testing |
|---|---|---|
| AI Resume Feedback | Passed | Successful |
| AI Job Matching and Scoring | Passed | Successful |
| AI Mock Interview Practice | Passed | Successful |

The AI-enhanced features were initially tested by Amine Ait Yakoub and subsequently tested by Sahra Ali using Aya Lakhoitri's computer.

The implemented features operated successfully during the reported manual testing sessions.

The AI Feature Validation Report has been updated to include the reported manual testing outcomes, automated testing evidence, validation strategies, privacy considerations, limitations, and failure-handling mechanisms.

Automated and manual testing provide evidence of successful feature operation under the tested conditions. They do not guarantee the accuracy of every possible AI-generated response.

Individual live test inputs and generated response transcripts were not recorded. Comprehensive live output evaluation is therefore distinguished from completed manual functional testing.

**Supporting Documentation:**

[AI Feature Validation Report](ai-feature-validation.md)

**Status:** AI implementation, live functional testing, and validation documentation completed. Comprehensive edge-case coverage remains subject to final verification.

### P0 — TA Consultation and Feature Scope

**Team:** All members

- [x] Discuss the existing CareerConnect feature scope with the TA.
- [x] Receive feedback regarding the existing functionality.
- [x] Receive the TA's recommendation to add AI-enhanced functionality.
- [x] Incorporate AI-enhanced functionality into Sprint 4.

The TA confirmed that the existing CareerConnect functionality was appropriate and recommended adding AI-enhanced functionality.

The team implemented AI Resume Feedback, AI Job Matching and Scoring, and AI Mock Interview Practice as part of Sprint 4.

**Status:** TA consultation completed and AI feature recommendation incorporated.

### P0 — Final Demonstration

**Team:** All members

- [x] Complete Sprint 4 feature implementation.
- [x] Integrate Sprint 4 features into main.
- [x] Record successful frontend and backend CI results.
- [x] Verify successful frontend production build.
- [x] Perform manual Sprint 4 application testing.
- [x] Verify operation of AI-enhanced features.
- [x] Verify operation of job-sharing functionality.
- [x] Verify operation of duplicate application prevention.
- [x] Prepare Sprint 4 team documentation.
- [x] Document manual AI feature testing results.
- [ ] Confirm comprehensive testing of previously implemented features.
- [ ] Prepare individual contribution explanations.
- [ ] Prepare technical and AI-assisted decision explanations.
- [ ] Complete recorded demonstration.
- [ ] Prepare live GitHub presentation.

**Status:** Sprint 4 application tested successfully. Final presentation and demonstration preparation remaining.

## 3. Sprint Completion Criteria

### Feature Implementation and Integration

- [x] All five Sprint 4 feature changes are implemented.
- [x] All five Sprint 4 feature changes are integrated into main.
- [x] AI Resume Feedback implemented and tested.
- [x] AI Job Matching implemented and tested.
- [x] AI Mock Interview Practice implemented and tested.
- [x] Share Job Posting implemented and tested.
- [x] Duplicate Application Prevention implemented and tested.
- [x] TA consultation and feature scope feedback documented.
- [x] TA recommendation to incorporate AI functionality implemented.

### Testing and Software Quality

- [x] Automated frontend and backend testing implemented.
- [x] Successful automated testing evidence recorded.
- [x] Successful continuous integration results recorded.
- [x] Frontend production build successful.
- [x] Manual Sprint 4 feature testing completed.
- [x] Live AI feature testing completed.
- [x] Static analysis integrated into CI/CD.
- [x] Identified maintenance issues documented.
- [x] Critical frontend compilation errors corrected.
- [x] Remaining static analysis warnings documented.
- [x] Five Sprint 4 retrospective feature reviews documented.
- [x] Two maintenance pull requests formally approved.
- [ ] Remaining static analysis warnings addressed.
- [ ] Comprehensive acceptance and regression testing coverage confirmed.

### Project Documentation

- [x] Sprint 4 Work Plan prepared and updated.
- [x] Static Analysis and Maintenance Report completed.
- [x] AI Feature Validation Report prepared.
- [x] AI Feature Validation Report updated with manual testing results.
- [x] Sprint 4 Team Summary Report completed.
- [x] Sprint 4 meeting minutes uploaded.
- [x] Individual contribution log structure created.
- [x] Individual AI Usage Log structure maintained.
- [x] Sahra's individual PDF report completed.
- [x] Sahra's individual AI Usage Log completed.
- [x] Sahra's individual contribution log completed.
- [x] Amine's individual PDF report completed.
- [x] Amine's individual AI Usage Log completed.
- [x] Amine's individual contribution log completed.
- [x] Aya's individual PDF report completed.
- [x] Aya's individual AI Usage Log completed.
- [x] Aya's individual contribution log completed.
- [x] Melissa's individual PDF report completed.
- [x] Melissa's individual AI Usage Log completed.
- [x] Melissa's individual contribution log completed.
- [ ] Hiba's individual PDF report completed.
- [ ] Hiba's individual AI Usage Log completed.
- [ ] Hiba's individual contribution log completed.
- [ ] Sara's individual PDF report completed.
- [ ] Sara's individual AI Usage Log completed.
- [ ] Sara's individual contribution log completed.
- [ ] All six individual contribution logs verified.
- [ ] All six individual AI Usage Logs verified.
- [ ] All six individual PDF reports verified.
- [ ] Final meeting minutes verification completed.
- [ ] GitHub project board receives final verification.

### Final Evaluation

- [x] Sprint 4 application functionality manually tested.
- [x] Three AI-enhanced features manually tested.
- [x] Automated software quality verification completed.
- [x] Main Sprint 4 team documentation completed.
- [ ] Final recorded demonstration completed.
- [ ] Live GitHub presentation prepared.
- [ ] Final repository audit completed.

## 4. Team Responsibilities

| Team Member | Primary Sprint 4 Responsibilities |
|---|---|
| Sahra Ali | Feature integration, merge conflict resolution, code reviews, frontend CI corrections, static analysis integration, manual application testing, technical documentation, and repository auditing. |
| Amine Ait Yakoub | AI feature implementation, Gemini integration, job sharing, duplicate application prevention, automated testing, manual application testing, and feature documentation. |
| Aya Lakhoitri | GitHub project management, user stories, milestones, repository organization, AI log structure, maintenance pull request reviews, and support for manual application testing. |
| Melissa Luk | Meeting minutes, project documentation, repository organization, and project management support. |
| Hiba Tyridini | Frontend quality assurance, testing, feature validation, and code review support. |
| Sara Noori | Frontend quality assurance, continuous integration, testing, and code review support. |

Individual contribution logs provide detailed evidence of each team member's completed activities.

Each team member is responsible for maintaining their individual contribution log, AI Usage Log, and Sprint 4 PDF report.

## 5. Board Rules

- **Backlog:** Future work not yet scheduled.
- **Ready:** Sprint 4 work ready to begin.
- **In Progress:** A team member is actively working on the task.
- **In Review:** Work is awaiting peer review or validation.
- **Done:** Work is completed, reviewed, and successfully validated.

Implementation completion, software maintenance, testing, and documentation are tracked separately to ensure that project progress is recorded accurately.

## 6. Sprint 4 Progress Summary

The five Sprint 4 feature changes have been implemented and integrated successfully.

The application includes three AI-enhanced features, job-sharing functionality, and improved duplicate application prevention.

The team consulted the TA regarding the project scope. The TA confirmed that the existing functionality was appropriate and recommended incorporating AI-enhanced functionality.

Automated frontend testing completed successfully with 81 passing tests across 13 test files. The frontend production build and continuous integration workflow also completed successfully.

Static analysis was integrated into the frontend CI/CD pipeline, with zero static analysis errors and 16 documented non-blocking warnings.

The Sprint 4 features were manually tested by Amine Ait Yakoub and subsequently by Sahra Ali using Aya Lakhoitri's computer. Successful feature operation was confirmed during these testing sessions.

The AI Feature Validation Report has been updated to document the reported manual testing outcomes alongside automated testing evidence, privacy considerations, limitations, and failure-handling mechanisms.

The four main Sprint 4 team documents have been completed:

- Sprint 4 Work Plan.
- Static Analysis and Maintenance Report.
- AI Feature Validation Report.
- Sprint 4 Team Summary Report.

Individual documentation has been completed by Sahra Ali, Amine Ait Yakoub, Aya Lakhoitri, and Melissa Luk.

The remaining individual deliverables are assigned to Hiba Tyridini and Sara Noori.

The remaining team activities concern final repository verification, outstanding maintenance considerations, comprehensive testing coverage verification, and preparation for the final evaluation.

## 7. Repository Reference

[CareerConnect GitHub Repository](https://github.com/sahraali252/SSHAAM)
