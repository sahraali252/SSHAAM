# CareerConnect – Sprint 4 Plan

## Sprint Goal

Finalize and integrate all CareerConnect features, implement and validate innovative AI-enhanced functionality, improve software quality through testing and maintenance, and prepare the application for the final demonstration.

## Sprint 4 Work

### P0 – AI-Assisted Resume Feedback (US-15)

**Pull Request:** [#92](https://github.com/sahraali252/SSHAAM/pull/92)  
**Implementation:** Amine Ait Yakoub

- Integrate Google Gemini into the backend.
- Extract text from uploaded resumes.
- Implement structured AI-generated resume feedback.
- Display resume scores, strengths, and improvement recommendations.
- Implement privacy safeguards and failure handling.
- Create automated tests.

**Current status:** Merged; final manual validation pending.

### P0 – AI Job Matching and Scoring (US-16)

**Pull Request:** [#93](https://github.com/sahraali252/SSHAAM/pull/93)  
**Implementation:** Amine Ait Yakoub

- Compare job seeker profiles and resumes with active job postings.
- Generate AI-assisted job matching scores.
- Identify matching and missing skills.
- Display ranked job recommendations.
- Validate generated results.
- Implement automated tests and error handling.

**Current status:** Merged; final manual validation pending.

### P1 – Share Job Posting (US-17)

**Pull Request:** [#94](https://github.com/sahraali252/SSHAAM/pull/94)  
**Implementation:** Amine Ait Yakoub

- Implement shareable job posting links.
- Support sharing through email and LinkedIn.
- Integrate sharing functionality into the job listing interface.
- Test shared job links and user interactions.

**Current status:** Merged; final integration testing pending.

### P1 – AI Mock Interview Practice (US-18)

**Pull Request:** [#98](https://github.com/sahraali252/SSHAAM/pull/98)  
**Implementation:** Amine Ait Yakoub

- Generate 10 technical and role-specific interview questions.
- Use job descriptions and optional resume information.
- Provide answering tips for each question.
- Integrate interview practice into the application history dashboard.
- Implement authorization, validation, and failure handling.
- Create automated tests.

**Current status:** Merged; final manual validation pending.

### P0 – Software Maintenance and Integration

**Team:** All members

- Prevent duplicate job applications.
- Resolve merge conflicts.
- Remove duplicate code declarations.
- Verify frontend and backend integration.
- Preserve previously implemented functionality.
- Address defects identified during testing.

**Supporting Evidence:**

- [Duplicate Application Prevention – PR #96](https://github.com/sahraali252/SSHAAM/pull/96)
- Frontend CI correction branch: `fix/sprint4-frontend-ci`

**Current status:** In progress.

### P0 – Testing and Continuous Integration

**Team:** All members

- Finalize unit and acceptance tests.
- Automatically execute tests through GitHub Actions.
- Verify successful backend execution.
- Verify successful frontend tests and production build.
- Perform regression testing on previously implemented features.
- Validate live AI-generated outputs.

**Current status:** In progress.

### P0 – Static Analysis and Code Quality

**Team:** All members

- Integrate Oxlint into the frontend CI/CD pipeline.
- Identify and resolve coding issues.
- Improve code readability and maintainability.
- Conduct peer code reviews through GitHub pull requests.
- Document static analysis findings and corresponding maintenance commits.

**Supporting Documentation:** `docs/sprint-4/static-analysis-report.md`

**Current status:** In progress.

### P1 – Repository Organization and Documentation

**Team:** All members

- Maintain an organized repository structure.
- Update Sprint 4 user stories and acceptance criteria.
- Maintain meeting minutes.
- Complete individual contribution logs.
- Complete individual AI usage logs.
- Upload individual Sprint 4 PDF reports.
- Document AI feature validation.
- Prepare the Sprint 4 Summary Report.

**Current status:** In progress.

### P0 – Final Demonstration

**Team:** All members

- Verify authentication and profile management.
- Verify resume management.
- Verify job searching and filtering.
- Verify application submission and tracking.
- Verify recruiter dashboard functionality.
- Verify notifications and analytics.
- Demonstrate AI-enhanced features.
- Explain individual contributions and technical decisions.

**Current status:** Pending final validation.

## Sprint Completion Criteria

- [ ] All required features are implemented and integrated.
- [ ] Required TA approvals are confirmed.
- [ ] Acceptance and unit tests pass.
- [ ] Continuous integration workflows pass.
- [ ] Static analysis is integrated into CI/CD.
- [ ] Identified maintenance issues are documented and addressed.
- [ ] Sprint 4 features receive documented peer code reviews.
- [ ] AI features are validated and documented.
- [ ] Meeting minutes are uploaded.
- [ ] Individual contribution logs are completed.
- [ ] Individual AI usage logs and PDF reports are uploaded.
- [ ] GitHub project board is updated.
- [ ] Sprint 4 Summary Report is completed.
- [ ] Application is ready for final demonstration.

## Board Rules

- **Backlog:** Future work not yet scheduled.
- **Ready:** Sprint 4 work ready to begin.
- **In Progress:** A team member is actively working on the task.
- **In Review:** Work is awaiting peer review or validation.
- **Done:** Work is completed, reviewed, and successfully validated.

## Repository Reference

[CareerConnect GitHub Repository](https://github.com/sahraali252/SSHAAM)
