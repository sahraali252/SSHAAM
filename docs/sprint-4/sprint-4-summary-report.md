# CareerConnect — Sprint 4 Summary Report

**Course:** SOEN 341 – Software Process  
**Semester:** Fall 2026  
**Instructor:** Dr. Hassan Hajjdiab  
**Team:** SSHAAM  
**Project:** CareerConnect  
**Sprint:** 4

## Team Members

| Name | Student ID |
|---|---|
| Sahra Ali | 40328476 |
| Amine Ait Yakoub | 40315369 |
| Aya Lakhoitri | 40330319 |
| Melissa Luk | 40089387 |
| Hiba Tyridini | 40348854 |
| Sara Noori | 40224277 |

## 1. Sprint Objectives

The primary objective of Sprint 4 was to finalize CareerConnect
by extending its existing functionality, integrating innovative
AI-enhanced features, and improving overall software quality,
reliability, and maintainability.

Our Sprint 4 objectives included:

- Finalizing functionality developed during previous sprints.
- Implementing AI-enhanced features for job seekers.
- Improving the job search and application experience.
- Implementing job-sharing functionality.
- Preventing duplicate job applications.
- Expanding automated frontend and backend testing.
- Integrating automated static analysis into the CI/CD pipeline.
- Conducting structured code reviews.
- Improving repository organization and technical documentation.
- Preparing CareerConnect for the final project evaluation.

We focused on delivering additional functionality while maintaining
the quality and consistency of the existing application.

## 2. Features and Functionality Implemented

During Sprint 4, we implemented five major feature improvements,
including three AI-enhanced features.

### 2.1 AI Resume Feedback — US-15

We implemented an AI-powered resume feedback feature that allows
job seekers to receive personalized recommendations based on
their uploaded resumes.

The feature provides:

- An overall resume score between 0 and 100.
- A summary of the resume.
- Identified strengths.
- Suggested improvements.
- Identification of missing resume sections.

The implementation uses Google Gemini, resume PDF text extraction,
structured response validation, and contact information redaction.

The feature is integrated into the existing resume management
interface and includes loading states and error handling.

**Evidence:** [PR #92](https://github.com/sahraali252/SSHAAM/pull/92)

### 2.2 AI Job Matching and Scoring — US-16

We implemented an AI-powered job matching feature that provides
personalized job recommendations based on a job seeker's resume
and professional profile.

The feature evaluates active recruiter-created job postings and
provides:

- Personalized job match scores.
- Matching skills.
- Missing skills.
- Explanations for job recommendations.

The implementation processes up to 15 active recruiter postings
within a single AI request and displays up to four highest-ranked
recommendations.

AI-generated job references are validated to prevent invalid
or duplicate recommendations from being displayed.

**Evidence:** [PR #93](https://github.com/sahraali252/SSHAAM/pull/93)

### 2.3 Share Job Posting — US-17

We implemented reusable job-sharing functionality to allow users
to share recruiter-created and supported external job postings.

The feature supports:

- Copying job links.
- Sharing through email.
- Sharing through LinkedIn.
- Direct links to recruiter-created job postings.
- Valid external Himalayas job URLs.
- Clipboard confirmation.
- Handling unavailable or archived recruiter postings.

This feature improves accessibility and allows users to share
employment opportunities through multiple communication channels.

**Evidence:** [PR #94](https://github.com/sahraali252/SSHAAM/pull/94)

### 2.4 Duplicate Application Prevention

We improved the application submission process by implementing
additional safeguards against duplicate job applications.

The implementation includes:

- Consistent job identifier normalization.
- Frontend and backend duplicate application checks.
- Database-level duplicate protection.
- Handling repeated and concurrent application submissions.
- An AlreadyApplied component.
- A reusable useAppliedJobs hook.
- Application status indicators.

These improvements reduce unnecessary repeated submissions and
provide job seekers with clearer application status information.

**Evidence:** [PR #96](https://github.com/sahraali252/SSHAAM/pull/96)

### 2.5 AI Mock Interview Practice — US-18

We implemented an AI-powered interview preparation feature that
allows job seekers to practice interviews based on their
submitted job applications.

The feature provides:

- Ten technical and role-specific interview questions.
- Answering tips for each question.
- Questions based on job description information.
- Optional personalization using uploaded resume content.
- Loading, error, and retry functionality.

The implementation includes authentication, application ownership
verification, structured response validation, and AI service
failure handling.

The feature supports interview preparation even when the user
has not uploaded a resume.

**Evidence:** [PR #98](https://github.com/sahraali252/SSHAAM/pull/98)

## 3. Quality and Maintenance Work

### 3.1 Automated Testing

We expanded automated frontend and backend testing to support
the newly implemented Sprint 4 functionality.

Backend testing was performed using Pytest, while frontend
testing was performed using Vitest.

The automated test coverage includes:

- AI resume feedback.
- AI job matching.
- AI mock interview generation.
- Job-sharing functionality.
- Duplicate application prevention.
- Authentication and authorization.
- Invalid and missing inputs.
- Structured AI response validation.
- External service failures.
- Frontend loading and error states.

Relevant external dependencies were mocked to allow automated
testing without requiring live AI API credentials.

### 3.2 Continuous Integration

We maintained automated GitHub Actions workflows for frontend
and backend quality verification.

During final feature integration, we encountered frontend
compilation errors caused by duplicate declarations in
JobSearch.jsx.

We resolved these errors through Pull Request #99, restoring
successful frontend automated testing and production building.

We also integrated Oxlint into the frontend continuous
integration pipeline through Pull Request #100.

The updated frontend workflow performs:

1. Dependency installation.
2. Automated static analysis.
3. Automated frontend testing.
4. Production building.

### 3.3 Static Analysis and Maintenance

We integrated Oxlint to automatically identify potential
coding issues and maintainability concerns.

The initial analysis identified three duplicate declaration
errors and additional coding warnings.

The duplicate declarations were corrected, allowing the
frontend workflow to complete successfully.

The final recorded frontend quality results were:

| Quality Metric | Result |
|---|---|
| Frontend test files | 13/13 passing |
| Frontend individual tests | 81/81 passing |
| Static analysis errors | 0 |
| Static analysis warnings | 16 |
| Production build | Successful |
| Frontend CI workflow | Passed |
| Backend CI on integrated feature revision | Passed |

The final feature pull request also reported 102 passing
backend tests.

The remaining 16 static analysis warnings were documented
as outstanding maintenance issues. Recommended corrective
activities are described in the Static Analysis and
Maintenance Report.

### 3.4 Code Reviews

We conducted structured code reviews to evaluate the quality
of the Sprint 4 implementation.

Retrospective code review feedback was documented for five
feature pull requests:

- PR #92 — AI Resume Feedback.
- PR #93 — AI Job Matching and Scoring.
- PR #94 — Share Job Posting.
- PR #96 — Duplicate Application Prevention.
- PR #98 — AI Mock Interview Practice.

The reviews addressed:

- Correctness.
- Maintainability.
- Security.
- Performance.
- Testing.
- Documentation.

The two maintenance pull requests, PR #99 and PR #100,
received formal teammate approval before being merged.

### 3.5 Repository Organization

We improved repository organization by maintaining separate
directories for:

- Frontend source code.
- Backend source code.
- Automated tests.
- Project documentation.
- Meeting minutes.
- Individual AI usage logs and reports.
- GitHub Actions workflows.
- Individual contribution logs.

These organizational improvements support maintainability,
traceability, collaboration, and project evaluation.

### 3.6 Supporting Quality Documentation

Our detailed quality and maintenance activities are documented in:

- [Static Analysis and Maintenance Report](static-analysis-report.md)
- [AI Feature Validation Report](ai-feature-validation.md)
- [Sprint 4 Work Plan](work-plan.md)

Supporting pull requests and workflow results:

- [Frontend Compilation Correction — PR #99](https://github.com/sahraali252/SSHAAM/pull/99)
- [Static Analysis Integration — PR #100](https://github.com/sahraali252/SSHAAM/pull/100)
- [Final Frontend CI Workflow](https://github.com/sahraali252/SSHAAM/actions/runs/46536289293)
- [Backend CI Workflow](https://github.com/sahraali252/SSHAAM/actions/runs/46502848673)

## 4. Team Innovation and Original Features

During Sprint 4, we extended CareerConnect beyond traditional
job search and application management functionality.

Our main innovative contributions were the integration of
three AI-enhanced features:

| Innovative Feature | Purpose |
|---|---|
| AI Resume Feedback | Helps job seekers identify resume strengths and improvement opportunities. |
| AI Job Matching | Helps job seekers identify relevant opportunities based on their skills and experience. |
| AI Mock Interview Practice | Helps job seekers prepare for technical and role-specific interviews. |

These features support different stages of the employment
application process, including resume preparation, job
discovery, and interview preparation.

We developed reusable AI infrastructure using Google Gemini
to support the three AI-enhanced features through a common
backend service.

The AI implementation incorporates:

- Configurable AI model selection.
- Structured response validation.
- Authentication and authorization.
- Input preparation and truncation.
- Contact information redaction.
- Request timeouts.
- AI service failure handling.

We also introduced job-sharing functionality and duplicate
application prevention to improve the overall user experience.

### Responsible AI Integration

We considered privacy, reliability, and the limitations of
AI-generated content throughout the implementation.

The application includes safeguards intended to reduce
unsupported AI-generated information and unnecessary
transmission of personal information.

However, AI-generated recommendations are intended to assist
users rather than replace their own judgment.

Contact information redaction does not guarantee complete
anonymization, and automated tests using mocked AI responses
do not establish the accuracy of all live AI-generated outputs.

The implemented safeguards, validation strategies, limitations,
and representative testing scenarios are documented in the
AI Feature Validation Report.

## 5. Challenges and Resolutions

During Sprint 4, we encountered several technical and
organizational challenges.

### 5.1 Feature Integration and Merge Conflicts

Developing multiple features in separate branches introduced
merge conflicts involving shared frontend components and
project documentation.

We reviewed the conflicting implementations and combined
the required functionality while preserving existing
application behavior.

### 5.2 Frontend Continuous Integration Failures

Following feature integration, the frontend CI workflow
failed because of duplicate declarations in JobSearch.jsx.

We identified and removed the redundant imports and function
declaration through a dedicated maintenance pull request.

The correction restored successful automated frontend
testing and production building.

### 5.3 Static Analysis Integration

Integrating automated static analysis initially exposed
compilation errors and additional code quality warnings.

We synchronized the static analysis branch with the corrected
main branch and verified the updated workflow.

The final workflow completed successfully with zero static
analysis errors and 16 documented warnings.

### 5.4 AI Reliability and Privacy

Integrating an external AI service introduced challenges
related to response consistency, unsupported information,
personal information, and service availability.

We addressed these considerations through structured response
schemas, prompt instructions, input restrictions, contact
information redaction, authentication, authorization, and
failure-handling mechanisms.

Live AI output relevance remains a separate validation
activity from automated testing.

### 5.5 Local Development Environment Limitations

Local development environment difficulties affected some
manual application testing activities.

We used automated GitHub Actions workflows to obtain
independent evidence of successful automated testing
and production building.

Local testing limitations and outstanding live AI validation
were distinguished from completed automated quality checks.

### 5.6 Project Coordination and Documentation

Sprint 4 required coordination across feature development,
testing, quality assurance, repository organization, and
individual documentation.

We used GitHub issues, project boards, milestones, pull
requests, meeting minutes, and individual contribution
documentation to organize the team's activities.

## 6. Team Contributions

Each team member contributed to Sprint 4 through assigned
development, testing, project management, quality assurance,
or documentation responsibilities.

| Team Member | Primary Contributions and Responsibilities |
|---|---|
| Sahra Ali | Feature integration, merge conflict resolution, retrospective feature code reviews, frontend CI correction, Oxlint integration, quality verification, static analysis reporting, AI feature validation documentation, and repository auditing. |
| Amine Ait Yakoub | Full-stack feature development, Gemini API integration, AI resume feedback, AI job matching, job sharing, duplicate application prevention, AI mock interview practice, automated testing, and feature documentation. |
| Aya Lakhoitri | GitHub project-board organization, user stories, task assignments, milestone management, repository organization, AI log structure, and formal reviews of PR #99 and PR #100. |
| Melissa Luk | Meeting minutes, project documentation, repository organization, and project management support. |
| Hiba Tyridini | Assigned responsibilities involving frontend quality assurance, automated testing, feature validation, and code review support. |
| Sara Noori | Assigned responsibilities involving frontend quality assurance, continuous integration, testing, and code review support. |

Individual contribution logs and PDF reports provide additional
details regarding each team member's completed activities.

AI usage documentation records the tools, prompts, generated
outputs, validation activities, and decisions associated
with AI-assisted development.

Detailed individual documentation is organized in:

- [Individual Contribution Logs](contribution-logs/)
- [Individual AI Logs and Reports](../../AI_Log/)
- [Meeting Minutes](../../meeting_minutes/)

## 7. Repository Reference

The complete CareerConnect project repository is available at:

https://github.com/sahraali252/SSHAAM

The repository contains the application source code, automated
tests, GitHub Actions workflows, user stories, pull requests,
project documentation, meeting minutes, individual reports,
AI usage logs, and contribution logs.

## Conclusion

During Sprint 4, we extended CareerConnect through three
AI-enhanced features, job-sharing functionality, and improved
duplicate application prevention.

We also improved software quality through corrective
maintenance, automated testing, static analysis integration,
code reviews, repository organization, and technical
documentation.

The final integrated frontend workflow demonstrated successful
automated testing and production building, with zero static
analysis errors.

The Sprint 4 implementation demonstrates the application
of software engineering principles, collaborative development,
continuous integration, software maintenance, and AI-assisted
development.

Through our collective contributions, we have improved the
functionality, reliability, maintainability, and user experience
of CareerConnect while documenting outstanding validation
and maintenance considerations.
