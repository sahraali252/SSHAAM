# Sprint 4 AI Usage Log — Amine Ait Yakoub

**Project:** CareerConnect  
**Course:** SOEN 341 – Software Process  
**Sprint:** 4  
**Student:** Amine Ait Yakoub  
**Student ID:** 40315369

## 1. AI Tools Used

| AI Tool | Purpose | Date |
|---|---|---|
| Claude | AI feature requirements and implementation planning | November 17, 2026 |
| Claude | Gemini API integration and backend architecture | November 18, 2026 |
| Claude | Resume feedback implementation and validation | November 20, 2026 |
| Claude | AI job matching and scoring | November 22, 2026 |
| Claude | Job-sharing functionality and frontend testing | November 24, 2026 |
| Claude | Duplicate application prevention and feature integration | November 27, 2026 |
| Claude | AI mock interview implementation, testing, and documentation | November 30, 2026 |

Claude was used as a development assistance tool, while Google Gemini was integrated into CareerConnect to provide AI-enhanced functionality.

This log presents reconstructed prompts, approximate dates, and output summaries based on documented Sprint 4 development activities. The entries are not verbatim conversation transcripts. Implementation outcomes are supported by GitHub evidence.

## 2. Prompts Used

### Prompt 1 — Sprint 4 Feature Planning

**AI Tool:** Claude  
**Date:** November 17, 2026

**Prompt:**

Help me plan the implementation of AI-enhanced features for CareerConnect. Explain how AI resume feedback and AI job matching can be integrated into the existing React frontend and FastAPI backend.

### Prompt 2 — Gemini API Integration

**AI Tool:** Claude  
**Date:** November 18, 2026

**Prompt:**

How can I integrate the Google Gemini API into a FastAPI application using the google-genai SDK? Help me design a reusable AI service with structured JSON responses, environment variables, response validation, and error handling.

### Prompt 3 — Resume PDF Extraction and Privacy

**AI Tool:** Claude  
**Date:** November 18, 2026

**Prompt:**

Help me extract text from resume PDFs stored in Supabase Storage using Python and pypdf. How can I remove email addresses, phone numbers, and URLs before sending resume information to an external AI service?

### Prompt 4 — AI Resume Feedback

**AI Tool:** Claude  
**Date:** November 20, 2026

**Prompt:**

Help me implement an AI resume feedback feature that generates an overall score, strengths, suggested improvements, missing sections, and a summary. Ensure that the AI does not invent qualifications or professional experience.

### Prompt 5 — Resume Feedback Frontend

**AI Tool:** Claude  
**Date:** November 20, 2026

**Prompt:**

How can I integrate AI-generated resume feedback into the existing ResumeUpload React component? Include loading indicators, feedback cards, error messages, and a mechanism to clear outdated feedback when a resume is replaced or deleted.

### Prompt 6 — AI Job Matching Algorithm

**AI Tool:** Claude  
**Date:** November 22, 2026

**Prompt:**

Help me design an AI job matching feature that compares a job seeker's resume and professional profile against active recruiter-created job postings. Return match scores, matching skills, missing skills, and explanations for each recommendation.

### Prompt 7 — Job Matching Performance and Validation

**AI Tool:** Claude  
**Date:** November 22, 2026

**Prompt:**

How can I reduce the number of Gemini API requests when scoring multiple job postings? Help me validate job references, discard invalid or duplicate recommendations, and ensure that match scores remain between 0 and 100.

### Prompt 8 — Share Job Posting

**AI Tool:** Claude  
**Date:** November 24, 2026

**Prompt:**

Help me create a reusable React ShareJobButton component that supports copying job links, sharing through email, and sharing through LinkedIn. The sharing menu should close when the user clicks outside it or presses Escape.

### Prompt 9 — Shared Job Links

**AI Tool:** Claude  
**Date:** November 24, 2026

**Prompt:**

How can I create shareable links that open a specific recruiter-created job posting directly on the job search page? Also support valid external Himalayas job URLs and handle unavailable or archived job postings.

### Prompt 10 — Duplicate Application Prevention

**AI Tool:** Claude  
**Date:** November 27, 2026

**Prompt:**

Help me investigate why job seekers continue to see Apply buttons after submitting an application. How can I prevent duplicate applications consistently across the frontend and backend?

### Prompt 11 — Job Identifier Normalization

**AI Tool:** Claude  
**Date:** November 27, 2026

**Prompt:**

Help me normalize job identifiers so that external job URLs with different query parameters, fragments, or trailing slashes cannot bypass duplicate application checks. Ensure consistent behavior between JavaScript and Python.

### Prompt 12 — AI Mock Interview Practice

**AI Tool:** Claude  
**Date:** November 30, 2026

**Prompt:**

Help me implement an AI mock interview feature that generates exactly 10 technical and role-specific interview questions based on a job description and an optional uploaded resume. Include answering tips for each question and avoid unsupported company information.

### Prompt 13 — Mock Interview Authorization and Validation

**AI Tool:** Claude  
**Date:** November 30, 2026

**Prompt:**

How can I validate AI-generated interview questions and ensure that a user can only generate a mock interview for their own job application? Include handling for missing resumes, unavailable job details, invalid AI responses, and API failures.

### Prompt 14 — Automated Testing

**AI Tool:** Claude  
**Date:** November 30, 2026

**Prompt:**

Help me design backend Pytest and frontend Vitest test cases for AI resume feedback, AI job matching, job sharing, duplicate application prevention, and mock interview practice. Explain how to mock external services without requiring live API credentials in CI.

### Prompt 15 — Integration and Documentation

**AI Tool:** Claude  
**Date:** November 30, 2026

**Prompt:**

Help me document the Sprint 4 feature implementations, technical decisions, branch dependencies, automated testing results, error handling, and local testing instructions for the corresponding GitHub pull requests.

## 3. Generated Outputs

The following reconstructed output summaries describe the technical approaches reflected in the Sprint 4 implementation.

### Output 1 — Sprint 4 Feature Planning

**Related Prompt:** Prompt 1

**Summary of output:**

- Separate AI functionality into reusable backend services.
- Integrate resume feedback into the existing resume page.
- Integrate job matching into the existing job search page.
- Consider authentication, privacy, validation, and testing requirements.

The resulting implementation incorporated AI functionality into the existing CareerConnect architecture while preserving previously implemented features.

### Output 2 — Gemini API Integration

**Related Prompt:** Prompt 2

**Summary of output:**

- Use the google-genai SDK to communicate with Gemini.
- Store API credentials in environment variables.
- Support configurable AI model selection.
- Use structured JSON responses and Pydantic validation.
- Implement request timeouts and API failure handling.

The shared AI service was implemented in:

`backend/app/services/ai_service.py`

The AI endpoints were implemented in:

`backend/app/routers/ai_router.py`

The configured default model is gemini-3.5-flash-lite, with model selection supported through environment variables.

### Output 3 — Resume PDF Extraction and Privacy

**Related Prompt:** Prompt 3

**Summary of output:**

- Use pypdf to extract resume text.
- Retrieve uploaded resumes from Supabase Storage.
- Redact supported email addresses, phone numbers, and URLs.
- Limit the amount of text sent to the AI service.
- Handle unreadable and scanned PDFs appropriately.

The implementation includes text extraction, contact information redaction, input truncation, and error handling.

Contact information redaction reduces unnecessary exposure of personal information but does not guarantee complete anonymization.

### Output 4 — AI Resume Feedback

**Related Prompt:** Prompt 4

**Summary of output:**

Use a structured resume feedback response containing:

- Overall score between 0 and 100.
- Resume summary.
- Strengths.
- Suggested improvements.
- Missing sections.

The prompt instructs the model to use only the provided resume information and avoid inventing qualifications or professional experience.

The backend endpoint was implemented as:

`POST /ai/resume-feedback`

The implementation includes an 8,000-character resume input limit, structured response validation, and a 20-second request timeout.

The implementation is documented in Pull Request #92.

### Output 5 — Resume Feedback Frontend

**Related Prompt:** Prompt 5

**Summary of output:**

- Display resume feedback through structured cards.
- Include loading and error states.
- Integrate the feature into the existing ResumeUpload component.
- Clear outdated AI feedback when the resume changes.
- Handle incomplete or unavailable AI responses.

The frontend implementation allows users to review AI-generated recommendations before modifying their resumes.

### Output 6 — AI Job Matching Algorithm

**Related Prompt:** Prompt 6

**Summary of output:**

Generate job recommendations based on:

- Resume content.
- Professional headline.
- Skills.
- Experience.
- Education.
- Active recruiter-created job postings.

Each job match contains a score, matching skills, missing skills, and a short explanation.

The backend endpoint was implemented as:

`POST /ai/job-matches`

The implementation is documented in Pull Request #93.

### Output 7 — Job Matching Performance and Validation

**Related Prompt:** Prompt 7

**Summary of output:**

- Process multiple job postings in a single AI request.
- Limit the number of postings included in each request.
- Use temporary posting references to validate recommendations.
- Remove invalid or duplicate posting references.
- Sort results by match score.
- Restrict match scores to the range of 0 to 100.

The implementation processes up to 15 active recruiter postings in one Gemini request and displays the four highest-ranked matches.

The feature is activated on demand to avoid unnecessary AI API requests.

### Output 8 — Share Job Posting

**Related Prompt:** Prompt 8

**Summary of output:**

Create a reusable sharing component supporting:

- Copy link.
- Email sharing.
- LinkedIn sharing.
- Clipboard confirmation.
- Outside-click detection.
- Escape-key handling.

The implementation includes:

`frontend/src/components/ShareJobButton.jsx`

Sharing functionality is available through a reusable component rather than duplicating the implementation across multiple pages.

The functionality is documented in Pull Request #94.

### Output 9 — Shared Job Links

**Related Prompt:** Prompt 9

**Summary of output:**

- Use a posting identifier in the job search URL.
- Display shared recruiter postings directly.
- Display an unavailable-posting message when a posting is no longer active.
- Validate external Himalayas job URLs.
- Hide sharing controls when no valid sharing URL is available.

The implementation supports recruiter-created job links and valid external Himalayas job links.

Archived recruiter postings cannot be shared through the application.

### Output 10 — Duplicate Application Prevention

**Related Prompt:** Prompt 10

**Summary of output:**

- Check previously submitted applications across application entry points.
- Retain database-level duplicate protection.
- Improve error handling for repeated submissions.
- Replace Apply buttons with an Already applied message.
- Display the user's current application status.

The implementation includes:

- AlreadyApplied component.
- useAppliedJobs hook.
- Backend duplicate application validation.
- Improved handling of repeated application submissions.

The changes are documented in Pull Request #96.

### Output 11 — Job Identifier Normalization

**Related Prompt:** Prompt 11

**Summary of output:**

Normalize job identifiers by:

- Removing unnecessary whitespace.
- Removing supported external job URL query parameters.
- Removing URL fragments.
- Removing trailing slashes.
- Applying consistent normalization across frontend and backend entry points.

The implementation includes normalization utilities in:

`backend/app/schemas.py`

`frontend/src/utils/applications.js`

This improves duplicate application detection when external job URLs differ only in supported URL variations.

### Output 12 — AI Mock Interview Practice

**Related Prompt:** Prompt 12

**Summary of output:**

Generate a structured list of 10 interview questions containing:

- Question number.
- Interview question.
- Technical or role-specific category.
- Answering tip.

The AI prompts restrict questions to information supported by the supplied job details and available resume content.

The backend endpoint was implemented as:

`POST /ai/mock-interview/{application_id}`

The frontend implementation includes a MockInterview component with numbered questions, answering tips, loading indicators, and retry functionality.

The implementation is documented in Pull Request #98.

### Output 13 — Mock Interview Authorization and Validation

**Related Prompt:** Prompt 13

**Summary of output:**

- Verify ownership of the selected application.
- Restrict access to authenticated job seekers.
- Support interview generation without a resume.
- Validate question categories and response structure.
- Reject responses containing fewer than 10 questions.
- Handle unavailable AI services and invalid responses.

The resulting implementation includes application ownership verification, response validation, and consistent failure handling.

These controls improve reliability but do not guarantee that every live AI-generated question will be accurate or relevant.

### Output 14 — Automated Testing

**Related Prompt:** Prompt 14

**Summary of output:**

Automated test coverage includes:

- Authentication and authorization.
- PDF extraction and contact information redaction.
- Structured AI response validation.
- Job match score validation.
- Invalid and duplicate posting references.
- Job-sharing functionality.
- Duplicate application prevention.
- Interview question generation.
- Missing inputs.
- External service failures.
- Frontend loading and error states.

The implementation includes backend Pytest and frontend Vitest tests.

Gemini and Supabase dependencies are mocked in relevant automated tests, allowing test execution without live AI API credentials.

### Output 15 — Integration and Documentation

**Related Prompt:** Prompt 15

**Summary of output:**

- Organize feature development into separate Git branches.
- Document dependencies between feature branches.
- Provide implementation summaries in pull requests.
- Include local testing instructions.
- Link features to GitHub issues and acceptance criteria.
- Document test results and security considerations.

The five Sprint 4 feature pull requests contain implementation summaries, testing instructions, and supporting technical details.

## 4. Validation Activities

### Completed Validation and Repository Evidence

- [x] Feature implementation documented through GitHub pull requests.
- [x] Automated frontend and backend tests implemented.
- [x] AI response schemas and validation implemented.
- [x] Authentication and authorization controls implemented.
- [x] Contact information redaction implemented.
- [x] Input restrictions and truncation implemented.
- [x] AI service failure handling implemented.
- [x] Feature requirements and acceptance criteria documented.
- [x] Teammate code review feedback documented.
- [x] Successful backend CI results recorded.
- [x] Successful final frontend CI results recorded.
- [x] AI feature limitations documented.

### Validation Notes

The Sprint 4 implementation includes automated frontend and backend tests for the newly developed features.

The final feature pull request, PR #98, reported:

- 102 passing backend tests.
- 81 passing frontend tests.
- 17 new backend mock interview tests.
- 6 new frontend mock interview tests.

Following final integration and subsequent maintenance by Sahra Ali, the frontend workflow on the main branch reported:

- 13 out of 13 passing test files.
- 81 out of 81 passing frontend tests.
- Zero static analysis errors.
- 16 non-blocking static analysis warnings.
- A successful production build.

The AI feature implementations contain authentication, input preparation, structured response validation, contact information redaction, and failure-handling mechanisms.

Automated tests verify application behavior and expected responses using mocked external services. The documented automated testing evidence does not establish the accuracy or relevance of every live AI-generated response.

### Privacy and Security Validation

The AI feature implementations include the following safeguards:

- Authentication requirements for AI endpoints.
- Authorization restrictions for job seekers.
- Application ownership verification for mock interviews.
- Redaction of supported contact information.
- Environment variable configuration for API credentials.
- Input truncation to limit unnecessary information transmission.
- Structured AI response validation.
- Prompt instructions intended to prevent unsupported information.

### AI Feature Limitations

- AI-generated resume feedback may contain inaccurate or incomplete recommendations.
- AI job matching scores should not be treated as objective hiring decisions.
- Mock interview questions are intended for practice and are not guaranteed to appear in real interviews.
- Contact information redaction does not guarantee complete anonymization.
- Gemini API availability, network errors, and service limits can affect feature availability.
- Prompt instructions reduce but do not eliminate unsupported AI-generated information.
- Automated tests using mocked responses do not guarantee the accuracy of live AI-generated content.

## 5. Final Decisions

The following implementation decisions are supported by the documented Sprint 4 repository changes.

| Technical approach | Final decision | Reason |
|---|---|---|
| Shared AI backend service | Implemented | Reduces duplication across AI-enhanced features. |
| Gemini API integration | Implemented | Provides generative AI functionality within the existing backend. |
| Environment variable configuration | Implemented | Avoids committing API credentials to the repository. |
| Resume PDF extraction | Implemented | Allows uploaded resume information to be analyzed. |
| Contact information redaction | Implemented | Reduces unnecessary transmission of personal information. |
| Structured resume feedback | Implemented | Provides consistent and readable AI feedback. |
| Single-request job matching | Implemented | Reduces unnecessary API requests. |
| Job reference validation | Implemented | Prevents invalid or duplicate AI-generated job references from being displayed. |
| Reusable sharing component | Implemented | Supports multiple sharing methods without duplicating frontend functionality. |
| Job identifier normalization | Implemented | Improves duplicate application prevention. |
| Already applied status indicator | Implemented | Improves the user experience after application submission. |
| Structured mock interview questions | Implemented | Provides consistent technical and role-specific interview practice. |
| Application ownership validation | Implemented | Restricts access to authorized application owners. |
| Mocked automated testing | Implemented | Supports automated testing without live external service dependencies. |
| Pull request documentation | Implemented | Supports collaboration, integration, and maintenance. |

## 6. Sprint 4 Contribution Summary

### Assigned Work

- Implement AI-enhanced features.
- Develop additional CareerConnect functionality.
- Improve backend and frontend integration.
- Develop automated tests.
- Support software quality and maintainability.
- Document implementation and testing procedures.

### Completed Work

- Implemented AI-powered resume feedback.
- Implemented AI job matching and scoring.
- Implemented Share Job Posting functionality.
- Implemented duplicate application prevention.
- Implemented AI mock interview practice.
- Developed a reusable Gemini AI service.
- Integrated structured response validation.
- Implemented resume text extraction.
- Implemented contact information redaction.
- Implemented AI feature authentication and authorization.
- Implemented input validation and API failure handling.
- Developed automated frontend and backend tests.
- Documented feature implementation and testing procedures.
- Created five feature pull requests.
- Documented dependencies between feature branches.
- Supported integration of the newly developed features into CareerConnect through the team's merge process.

### Evidence in Repository

| Contribution | GitHub evidence |
|---|---|
| AI Resume Feedback | [PR #92](https://github.com/sahraali252/SSHAAM/pull/92) |
| AI Job Matching and Scoring | [PR #93](https://github.com/sahraali252/SSHAAM/pull/93) |
| Share Job Posting | [PR #94](https://github.com/sahraali252/SSHAAM/pull/94) |
| Duplicate Application Prevention | [PR #96](https://github.com/sahraali252/SSHAAM/pull/96) |
| AI Mock Interview Practice | [PR #98](https://github.com/sahraali252/SSHAAM/pull/98) |
| Resume Feedback user story | [Issue #24](https://github.com/sahraali252/SSHAAM/issues/24) |
| Job Matching user story | [Issue #90](https://github.com/sahraali252/SSHAAM/issues/90) |
| Share Job Posting user story | [Issue #91](https://github.com/sahraali252/SSHAAM/issues/91) |
| Duplicate Application Prevention | [Issue #95](https://github.com/sahraali252/SSHAAM/issues/95) |
| AI Mock Interview user story | [Issue #97](https://github.com/sahraali252/SSHAAM/issues/97) |
| Backend testing evidence | [Backend CI Workflow](https://github.com/sahraali252/SSHAAM/actions/runs/46502848673) |
| Final frontend testing evidence | [Frontend CI Workflow](https://github.com/sahraali252/SSHAAM/actions/runs/46536289293) |

### Teammate Review

Sahra Ali documented retrospective code reviews for Pull Requests #92, #93, #94, #96, and #98.

The reviews addressed:

- Correctness.
- Maintainability.
- Security.
- Performance.
- Testing.
- Documentation.

The reviews also identified additional validation and maintenance considerations.

Sahra contributed to resolving integration conflicts, correcting frontend compilation errors, and integrating automated static analysis following the feature implementation.

## 7. Reflection on AI Usage

The use of Claude during Sprint 4 represents the application of AI-assisted development within the software engineering process.

The development of AI-enhanced features required particular attention to input preparation, structured response validation, privacy, authorization, error handling, and the limitations of generated content.

AI-generated code and technical suggestions require human review and verification before integration into the application.

The use of reusable backend services and shared frontend components supported software maintainability and reduced unnecessary code duplication.

Automated tests, structured response schemas, GitHub pull requests, and teammate reviews provided important mechanisms for evaluating implementation quality.

The integration of Google Gemini into CareerConnect extended the application through personalized resume feedback, intelligent job matching, and AI-powered interview preparation.

The final responsibility for technical decisions, implementation correctness, and validation remains with the development team.

## Repository Reference

https://github.com/sahraali252/SSHAAM
