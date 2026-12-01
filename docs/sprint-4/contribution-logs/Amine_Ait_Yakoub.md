# Sprint 4 Individual Contribution Log — Amine Ait Yakoub

**Project:** CareerConnect  
**Course:** SOEN 341 – Software Process  
**Sprint:** 4  
**Student:** Amine Ait Yakoub  
**Student ID:** 40315369

## 1. Responsibilities

During Sprint 4, my responsibilities included:

- Developing AI-enhanced CareerConnect features.
- Implementing backend and frontend functionality.
- Integrating the Google Gemini API.
- Improving software reliability and maintainability.
- Developing automated frontend and backend tests.
- Preparing feature documentation and pull requests.

## 2. Detailed Contribution Log

The dates below correspond to the documented feature integration milestones and associated development activities.

| Date | Activity | Outcome | Evidence |
|---|---|---|---|
| November 27, 2026 | Developed reusable Gemini AI service | Established shared AI infrastructure for CareerConnect | [PR #92](https://github.com/sahraali252/SSHAAM/pull/92) |
| November 27, 2026 | Implemented resume PDF text extraction | Enabled analysis of uploaded resumes | [PR #92](https://github.com/sahraali252/SSHAAM/pull/92) |
| November 27, 2026 | Implemented contact information redaction | Reduced unnecessary transmission of personal information | [PR #92](https://github.com/sahraali252/SSHAAM/pull/92) |
| November 27, 2026 | Implemented AI Resume Feedback | Provided structured resume scores, strengths, improvements, and summaries | [PR #92](https://github.com/sahraali252/SSHAAM/pull/92) |
| November 27, 2026 | Implemented AI Job Matching | Generated personalized job recommendations based on resume and profile information | [PR #93](https://github.com/sahraali252/SSHAAM/pull/93) |
| November 27, 2026 | Optimized AI job matching requests | Processed multiple job postings within a single AI request | [PR #93](https://github.com/sahraali252/SSHAAM/pull/93) |
| November 27, 2026 | Implemented job recommendation validation | Filtered invalid and duplicate job references | [PR #93](https://github.com/sahraali252/SSHAAM/pull/93) |
| November 27, 2026 | Implemented Share Job Posting | Enabled sharing through clipboard, email, and LinkedIn | [PR #94](https://github.com/sahraali252/SSHAAM/pull/94) |
| November 27, 2026 | Implemented shared job links | Enabled direct access to shared recruiter postings and valid external job URLs | [PR #94](https://github.com/sahraali252/SSHAAM/pull/94) |
| November 30, 2026 | Implemented duplicate application prevention | Improved protection against repeated job applications | [PR #96](https://github.com/sahraali252/SSHAAM/pull/96) |
| November 30, 2026 | Implemented job identifier normalization | Improved consistent duplicate detection across frontend and backend | [PR #96](https://github.com/sahraali252/SSHAAM/pull/96) |
| November 30, 2026 | Implemented AlreadyApplied component and useAppliedJobs hook | Displayed application status and prevented unnecessary repeated applications | [PR #96](https://github.com/sahraali252/SSHAAM/pull/96) |
| November 30, 2026 | Implemented AI Mock Interview Practice | Generated 10 technical and role-specific interview questions with answering tips | [PR #98](https://github.com/sahraali252/SSHAAM/pull/98) |
| November 30, 2026 | Implemented mock interview authorization | Restricted interview generation to authorized application owners | [PR #98](https://github.com/sahraali252/SSHAAM/pull/98) |
| November 30, 2026 | Implemented automated feature tests | Expanded frontend and backend test coverage | [PR #98](https://github.com/sahraali252/SSHAAM/pull/98) |
| November 30, 2026 | Documented feature implementation | Provided technical descriptions, testing instructions, and branch dependencies | [Feature Pull Requests](https://github.com/sahraali252/SSHAAM/pulls?q=is%3Apr+is%3Amerged) |

## 3. Feature Implementation Contributions

### 3.1 AI Resume Feedback — US-15

I implemented an AI-powered resume feedback feature that allows job seekers to receive structured recommendations based on their uploaded resumes.

My contributions included:

- Integrating Google Gemini into the backend.
- Implementing resume PDF text extraction using pypdf.
- Implementing structured AI-generated resume feedback.
- Providing an overall resume score between 0 and 100.
- Generating strengths, suggested improvements, missing sections, and summaries.
- Implementing contact information redaction.
- Integrating feedback into the existing resume management interface.
- Implementing loading states and error handling.
- Developing relevant automated tests.

**Evidence:** [Pull Request #92](https://github.com/sahraali252/SSHAAM/pull/92)

### 3.2 AI Job Matching and Scoring — US-16

I developed an AI-powered job matching feature that provides personalized job recommendations based on a job seeker's resume and professional profile.

My contributions included:

- Implementing AI-powered job recommendations.
- Comparing resume and professional profile information with active recruiter postings.
- Generating job match scores, matching skills, missing skills, and explanations.
- Processing up to 15 active recruiter postings in a single AI request.
- Displaying up to four highest-ranked job recommendations.
- Validating AI-generated job references.
- Removing invalid and duplicate recommendations.
- Integrating AI job matching into the job search interface.
- Developing automated frontend and backend tests.

**Evidence:** [Pull Request #93](https://github.com/sahraali252/SSHAAM/pull/93)

### 3.3 Share Job Posting — US-17

I implemented a job-sharing feature that allows users to share recruiter-created and supported external job postings through multiple sharing methods.

My contributions included:

- Developing a reusable ShareJobButton component.
- Implementing clipboard sharing.
- Implementing email sharing.
- Implementing LinkedIn sharing.
- Adding direct links to recruiter-created job postings.
- Supporting valid external Himalayas job URLs.
- Implementing unavailable and archived posting handling.
- Adding clipboard confirmation and sharing menu interactions.
- Developing automated frontend tests.

**Evidence:** [Pull Request #94](https://github.com/sahraali252/SSHAAM/pull/94)

### 3.4 Duplicate Application Prevention

I improved the application submission process by implementing additional safeguards against duplicate job applications.

My contributions included:

- Implementing consistent job identifier normalization.
- Improving duplicate application validation.
- Retaining database-level duplicate protection.
- Implementing handling for repeated and concurrent application submissions.
- Developing the AlreadyApplied component.
- Developing the useAppliedJobs hook.
- Integrating application status indicators into relevant frontend components.
- Developing automated frontend and backend tests.

**Evidence:** [Pull Request #96](https://github.com/sahraali252/SSHAAM/pull/96)

### 3.5 AI Mock Interview Practice — US-18

I developed an AI-powered mock interview feature that helps job seekers prepare for interviews based on their submitted job applications.

My contributions included:

- Implementing AI-powered interview preparation.
- Generating 10 technical and role-specific interview questions.
- Including answering tips for generated questions.
- Using job description information and optional resume content.
- Implementing application ownership verification.
- Implementing structured AI response validation.
- Supporting interview preparation without an uploaded resume.
- Implementing frontend loading, error, and retry functionality.
- Developing automated frontend and backend tests.

**Evidence:** [Pull Request #98](https://github.com/sahraali252/SSHAAM/pull/98)

## 4. Software Quality and Maintainability

Throughout Sprint 4, I incorporated software quality and maintainability considerations into my feature implementations.

My contributions included:

- Developing reusable backend AI services.
- Developing reusable frontend components.
- Configuring environment variables for API credentials.
- Implementing structured response schemas.
- Implementing authentication and authorization controls.
- Implementing input validation and truncation.
- Implementing contact information redaction.
- Configuring AI service request timeouts.
- Implementing external service failure handling.
- Developing automated regression and feature tests.
- Providing technical documentation within pull requests.

These practices supported maintainability, reliability, security, and consistency across the newly implemented features.

I designed the shared Gemini AI service to reduce duplication and allow multiple AI-enhanced features to use a common backend infrastructure.

I also incorporated structured response validation and error-handling mechanisms to improve the reliability of AI-generated outputs and application behavior.

## 5. Testing Contributions

I developed automated test coverage for the following areas:

- AI resume feedback.
- Resume text extraction.
- Contact information redaction.
- AI job matching.
- Job recommendation validation.
- Job-sharing functionality.
- Duplicate application prevention.
- Job identifier normalization.
- Mock interview generation.
- Authentication and authorization.
- Missing and invalid inputs.
- AI service failures.
- Frontend loading and error states.

I used Pytest for backend automated testing and Vitest for frontend automated testing.

I incorporated mocked external dependencies into relevant automated tests to support testing without requiring live AI API credentials.

### Testing Results

| Quality Metric | Result |
|---|---|
| Backend tests reported in PR #98 | 102 passing |
| Frontend tests reported in PR #98 | 81 passing |
| New backend mock interview tests reported | 17 |
| New frontend mock interview tests reported | 6 |
| Final integrated frontend test files | 13/13 passing |
| Final integrated frontend tests | 81/81 passing |
| Final frontend production build | Successful |
| Feature pull requests | 5 merged |

The final integrated frontend results followed additional maintenance and CI improvements completed by Sahra Ali.

The automated tests support verification of application behavior under tested conditions. They do not establish the accuracy or relevance of every live AI-generated response.

## 6. Collaboration and Code Review

During Sprint 4, I collaborated with my teammates to support feature integration, software quality, and project completion.

My collaboration activities included:

- Collaborating with Sahra Ali during feature integration.
- Organizing my feature development into separate branches.
- Documenting implementation details and branch dependencies.
- Submitting five feature pull requests.
- Supporting the integration of Sprint 4 features into main.
- Providing implementation and testing information through GitHub.
- Providing technical documentation to support feature reviews and maintenance.

Sahra Ali documented retrospective code reviews for all five of my feature pull requests.

The reviews addressed:

- Correctness.
- Maintainability.
- Security.
- Performance.
- Testing.
- Documentation.

These reviews supported the evaluation of my implementations and identified additional maintenance and validation considerations.

## 7. Repository Evidence

The following GitHub artifacts provide evidence of my individual Sprint 4 contributions.

| Contribution | Evidence |
|---|---|
| AI Resume Feedback | [PR #92](https://github.com/sahraali252/SSHAAM/pull/92) |
| AI Job Matching | [PR #93](https://github.com/sahraali252/SSHAAM/pull/93) |
| Share Job Posting | [PR #94](https://github.com/sahraali252/SSHAAM/pull/94) |
| Duplicate Application Prevention | [PR #96](https://github.com/sahraali252/SSHAAM/pull/96) |
| AI Mock Interview Practice | [PR #98](https://github.com/sahraali252/SSHAAM/pull/98) |
| Resume Feedback user story | [Issue #24](https://github.com/sahraali252/SSHAAM/issues/24) |
| Job Matching user story | [Issue #90](https://github.com/sahraali252/SSHAAM/issues/90) |
| Share Job Posting user story | [Issue #91](https://github.com/sahraali252/SSHAAM/issues/91) |
| Duplicate Application Prevention | [Issue #95](https://github.com/sahraali252/SSHAAM/issues/95) |
| Mock Interview user story | [Issue #97](https://github.com/sahraali252/SSHAAM/issues/97) |
| Backend testing evidence | [Backend CI](https://github.com/sahraali252/SSHAAM/actions/runs/46502848673) |
| Final frontend testing evidence | [Frontend CI](https://github.com/sahraali252/SSHAAM/actions/runs/46536289293) |

## 8. Individual Documentation

My contributions are further documented through the following repository artifacts:

- [Personal AI Log and Reports Folder](../../../AI_Log/Amine_Ait_Yakoub)
- [Sprint 4 AI Usage Log](../../../AI_Log/Amine_Ait_Yakoub/Sprint4_AI_Usage_Log.md)
- [AI Feature Validation Report](../ai-feature-validation.md)
- [Sprint 4 Work Plan](../work-plan.md)

I used Claude as a development assistance tool during Sprint 4, while Google Gemini was integrated into CareerConnect to provide AI-enhanced functionality.

My AI Usage Log documents reconstructed AI-assisted development activities, technical approaches, implementation decisions, validation evidence, and limitations.

## 9. Contribution Summary

I contributed to Sprint 4 primarily through full-stack feature development, AI integration, automated testing, and technical documentation.

I implemented three AI-enhanced features: AI Resume Feedback, AI Job Matching, and AI Mock Interview Practice. I also implemented Share Job Posting functionality and duplicate application prevention.

I developed reusable AI infrastructure, structured response validation, privacy safeguards, authorization controls, and error-handling mechanisms to improve application reliability and maintainability.

Through my contributions, I helped improve the functionality, innovation, maintainability, and overall software quality of CareerConnect.

My completed implementation activities are supported by GitHub pull requests, user stories, automated testing evidence, source code, and project documentation.

## Repository Reference

https://github.com/sahraali252/SSHAAM
