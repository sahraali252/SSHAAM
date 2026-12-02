# Sprint 4 – AI Feature Validation Report

**Project:** CareerConnect  
**Course:** SOEN 341 – Software Process  
**Sprint:** 4  
**Date:** November 30, 2026  
**Team:** SSHAAM

## 1. Objective

During Sprint 4, CareerConnect integrates three AI-enhanced features to improve the job search, application, and interview preparation experience.

This report documents their purpose, implementation, inputs, expected outputs, model configuration, validation strategies, testing results, limitations, privacy considerations, and failure-handling mechanisms.

The three AI-enhanced features are:

- US-15 — AI-Assisted Resume Feedback.
- US-16 — AI Job Matching and Scoring.
- US-18 — AI Mock Interview Practice.

The implemented features were evaluated through automated frontend and backend tests, teammate code reviews, and manual application testing.

## 2. AI Model Configuration

| Configuration | Value |
|---|---|
| AI Provider | Google Gemini |
| Default Model | gemini-3.5-flash-lite |
| Temperature | 0.2 |
| Request Timeout | 20 seconds |
| Response Format | JSON |
| Response Validation | Pydantic |
| Backend Framework | FastAPI |

All AI requests are handled through a shared backend service to ensure consistent response validation and error handling.

The AI model is configurable through environment variables, allowing the team to modify the model configuration without changing the feature implementation.

API credentials are stored in environment variables rather than directly in the application source code.

## 3. US-15 – AI-Assisted Resume Feedback

### Purpose

Provide job seekers with personalized feedback and recommendations to improve their resumes.

### Inputs

- Uploaded resume in PDF format.
- Extracted resume text.
- Resume text limited to 8,000 characters.

### Prompt Configuration

The model acts as a career advisor and evaluates only the information provided in the resume.

It is instructed not to invent qualifications, skills, experience, or achievements.

The model generates structured recommendations intended to help job seekers improve the quality and organization of their resumes.

### Expected Outputs

- Overall resume score between 0 and 100.
- Summary of resume quality.
- Identified strengths.
- Improvement recommendations.
- Missing resume sections.

### Validation Strategy

| Test Scenario | Expected Result |
|---|---|
| Valid resume | Structured feedback returned |
| Missing resume | HTTP 400 |
| Unreadable or scanned PDF | HTTP 400 |
| Unauthenticated user | HTTP 401 |
| Unauthorized recruiter | HTTP 403 |
| Gemini service failure | HTTP 503 |
| Invalid AI response | HTTP 503 |
| Long resume | Text is truncated |
| Personal contact information | Supported contact details are redacted |

### Manual Validation Results

The AI Resume Feedback feature was manually tested during the integrated application testing sessions.

Successful feature operation was reported by the team.

The manual testing supplemented the automated tests covering resume processing, structured response validation, authentication, authorization, and failure handling.

**Manual functional testing status:** Passed.

**Automated testing status:** Passed as part of the recorded CI results.

### Limitations

- Scanned resumes without extractable text are unsupported.
- AI feedback may be subjective.
- Truncation may exclude relevant information.
- Resume scores do not guarantee employment outcomes.
- AI-generated recommendations require human judgment.
- Prompt instructions do not guarantee that unsupported information will never appear.

### Supporting Evidence

- [Pull Request #92](https://github.com/sahraali252/SSHAAM/pull/92)
- `backend/tests/test_ai_resume_feedback.py`

## 4. US-16 – AI Job Matching and Scoring

### Purpose

Recommend relevant job opportunities based on the job seeker's resume, professional profile, and available job postings.

### Inputs

- Resume text limited to 5,000 characters.
- Professional profile information, including skills, experience, education, and headline.
- Up to 15 recent active CareerConnect job postings.
- Job descriptions limited to 700 characters per posting.

### Prompt Configuration

The model compares the candidate's qualifications against job requirements.

It is instructed to evaluate skills, experience, and education without considering personal characteristics or company prestige.

The model generates structured recommendations using temporary job references that are validated against the supplied job postings.

### Expected Outputs

- Job match score between 0 and 100.
- Matching skills.
- Missing skills.
- Explanation of the match score.
- Job recommendations sorted by score.
- Up to four highest-ranked job recommendations.

### Validation Strategy

| Test Scenario | Expected Result |
|---|---|
| Active job postings | Job matches returned |
| Multiple job postings | Results sorted by score |
| Inactive job postings | Excluded |
| More than 15 postings | Limited to 15 recent active postings |
| Duplicate job references | Duplicates discarded |
| Invented job references | Invalid references discarded |
| No active postings | Empty results with informational message |
| Missing resume | HTTP 400 |
| Gemini failure or invalid response | HTTP 503 |

### Manual Validation Results

The AI Job Matching and Scoring feature was manually tested during the integrated application testing sessions.

Successful feature operation and generation of job recommendations were reported by the team.

The manual testing supplemented automated tests covering job matching, score validation, job reference validation, duplicate recommendation handling, and AI service failures.

**Manual functional testing status:** Passed.

**Automated testing status:** Passed as part of the recorded CI results.

### Limitations

- Only recent active CareerConnect postings are evaluated.
- External job postings are not included in AI matching.
- Matching scores are estimates rather than objective hiring decisions.
- Truncation may exclude relevant job requirements.
- AI recommendations require human verification.
- Recommendations depend on the quality and completeness of the supplied resume and profile.

### Supporting Evidence

- [Pull Request #93](https://github.com/sahraali252/SSHAAM/pull/93)
- `backend/tests/test_ai_job_matching.py`

## 5. US-18 – AI Mock Interview Practice

### Purpose

Help job seekers prepare for interviews by generating practice questions based on positions they have applied for.

### Inputs

- Job application ID.
- Job title.
- Company name.
- Job description.
- Optional uploaded resume.
- Resume and job description limited to 4,000 characters each.

### Prompt Configuration

The model acts as an experienced interviewer and generates technical and role-specific questions based on the provided job information and optional resume.

The prompt instructs the model not to invent company information, assume unsupported qualifications, or generate generic behavioural questions.

### Expected Outputs

Exactly 10 numbered interview questions, each containing:

- Interview question.
- Technical or role-specific classification.
- Suggested answering tip.

### Validation Strategy

| Test Scenario | Expected Result |
|---|---|
| Valid job application | 10 numbered questions returned |
| Recruiter job posting | Database job details used |
| External job posting | Supplied job details used |
| Missing external job details | HTTP 400 |
| No uploaded resume | Questions generated using job details |
| Unreadable resume | Questions generated without resume |
| Another user's application | HTTP 404 |
| Fewer than 10 questions generated | HTTP 503 |
| More than 10 questions generated | Results limited to 10 |
| Gemini failure or invalid response | HTTP 503 |

### Manual Validation Results

The AI Mock Interview Practice feature was manually tested during the integrated application testing sessions.

Successful operation of the interview question generation functionality was reported by the team.

The manual testing supplemented automated tests covering application ownership verification, optional resume handling, structured response validation, question count restrictions, and AI service failures.

**Manual functional testing status:** Passed.

**Automated testing status:** Passed as part of the recorded CI results.

### Limitations

- Generated questions are intended for practice.
- Questions are not guaranteed to appear in actual interviews.
- Question relevance depends on the available job description.
- AI-generated answering tips require human verification.
- AI-generated questions may vary between requests.
- Limited job description information may reduce personalization.

### Supporting Evidence

- [Pull Request #98](https://github.com/sahraali252/SSHAAM/pull/98)
- `backend/tests/test_ai_mock_interview.py`

## 6. Privacy and Security Considerations

The AI features implement the following safeguards:

- Authentication is required to access AI endpoints.
- AI features are restricted to job seekers.
- Application ownership is verified before generating mock interview questions.
- Supported email addresses, telephone numbers, and URLs are replaced with placeholders.
- API credentials are stored in environment variables.
- Input text is truncated to limit unnecessary data transmission.
- Prompts instruct the model to disregard personal characteristics.
- Prompts instruct the model to treat supplied content as data rather than instructions.
- AI responses are validated using predefined schemas.

These safeguards reduce certain privacy and security risks associated with external AI processing.

However, contact information redaction does not guarantee complete anonymization. Other personal information may remain in resume content.

External AI processing also introduces privacy considerations associated with transmitting user-provided information to an external service.

Prompt instructions do not guarantee complete protection against hallucinations, bias, or prompt injection.

Synthetic resumes are recommended during initial testing and demonstrations to avoid unnecessary exposure of personal information.

## 7. Failure Handling

The shared AI service handles:

- Missing or invalid API credentials.
- Request timeouts.
- API rate limits.
- Network failures.
- Invalid JSON responses.
- Response schema validation failures.

When the AI service is unavailable, the application returns HTTP 503 with the following message:

"AI service is unavailable, try again later."

This provides a consistent error-handling mechanism across the AI-enhanced features.

The frontend also includes loading states and error messages to provide feedback when AI-generated results cannot be returned successfully.

## 8. Automated Testing and Validation

Dedicated automated backend and frontend tests have been implemented for the AI-enhanced features.

The backend CI workflow passed following Sprint 4 integration on November 30, 2026.

The final feature pull request, PR #98, reported:

- 102 passing backend tests.
- 81 passing frontend tests.
- 17 new backend mock interview tests.
- 6 new frontend mock interview tests.

Following corrective maintenance and static analysis integration, the final frontend continuous integration workflow reported:

| Quality Metric | Result |
|---|---|
| Frontend test files | 13/13 passing |
| Frontend individual tests | 81/81 passing |
| Static analysis errors | 0 |
| Static analysis warnings | 16 |
| Production build | Successful |
| Frontend CI workflow | Passed |
| Backend CI on integrated feature revision | Passed |

Automated tests verify application behaviour, access restrictions, response validation, input preparation, and failure handling.

Relevant external services are mocked during automated testing to allow consistent test execution without requiring live AI API credentials.

Automated tests alone do not establish the accuracy or relevance of every live AI-generated response.

### Sprint 4 Final Local Regression Testing

Regression testing was conducted on December 1–2, 2026, following backend authentication and authorization improvements.

| Validation Metric | Result |
|---|---|
| AI Resume Feedback | 19/19 passed |
| AI Job Matching | 15/15 passed |
| AI Mock Interview | 17/17 passed |
| Total AI backend tests | 51/51 passed |
| AI test execution time | 1.45 seconds |
| Total backend tests | 147/147 passed |
| Total frontend tests | 89/89 passed |
| Frontend test files | 14/14 passed |
| Combined backend and frontend tests | 236/236 passed |
| Static analysis errors | 0 |
| Static analysis warnings | 3 |
| Production build | Successful |

The AI regression tests verified authentication, authorization,
input validation, privacy protection, structured response
validation, and external service failure handling.

Fourteen additional security tests were introduced.

Six tests cover profile updates and resume upload and deletion.
Eight additional tests cover authenticated resume retrieval
and viewing, including authorized and unauthorized recruiter access.

All 51 AI tests passed without regression. These tests are
included in the total backend test count of 147.

#### Validation Limitations

- External AI services were mocked during automated testing.
- Live Gemini response accuracy was not independently verified.
#### CI Verification History

- Commit 573722f: CI passed with 228 automated tests.
- Commit cd06429: All four CI checks passed following resume access security improvements.
- Final local regression: 236/236 automated tests passed.

### Supporting Evidence

- [Backend CI Testing Evidence](https://github.com/sahraali252/SSHAAM/actions/runs/46502848673)
- [Final Frontend CI Testing Evidence](https://github.com/sahraali252/SSHAAM/actions/runs/46536289293)
- [AI Mock Interview Pull Request](https://github.com/sahraali252/SSHAAM/pull/98)
- [Frontend Maintenance Pull Request](https://github.com/sahraali252/SSHAAM/pull/99)
- [Static Analysis Integration Pull Request](https://github.com/sahraali252/SSHAAM/pull/100)

## 9. Manual Application Validation

The CareerConnect application was initially tested by Amine Ait Yakoub and subsequently tested by Sahra Ali using Aya Lakhoitri's computer.

The purpose of the manual testing was to verify the operation of the integrated Sprint 4 features within the running application.

The team reported successful operation of the newly implemented functionality.

### Manual Testing Results

| Feature | Manual Functional Testing | Result |
|---|---|---|
| AI Resume Feedback | Tested | Passed |
| AI Job Matching and Scoring | Tested | Passed |
| AI Mock Interview Practice | Tested | Passed |
| Share Job Posting | Tested | Passed |
| Duplicate Application Prevention | Tested | Passed |

### Completed Validation Activities

- [x] Run the integrated CareerConnect application.
- [x] Perform manual Sprint 4 feature testing.
- [x] Test AI Resume Feedback.
- [x] Test AI Job Matching and Scoring.
- [x] Test AI Mock Interview Practice.
- [x] Verify successful operation of the three AI-enhanced features.
- [x] Test Share Job Posting functionality.
- [x] Test duplicate application prevention.
- [x] Supplement automated testing with manual application testing.
- [x] Record the reported manual functional testing outcomes.
- [x] Document AI feature limitations.
- [x] Document privacy safeguards and failure-handling mechanisms.

**Manual Functional Validation Status:** Completed successfully.

### Representative and Edge-Case Validation

The following scenarios form part of the detailed AI validation strategy.

| Scenario | Validation Method |
|---|---|
| Valid uploaded resume | Automated testing and manual feature testing |
| Missing resume | Automated testing |
| Unreadable resume | Automated testing |
| Resume contact information redaction | Automated testing |
| Valid active job postings | Automated testing and manual feature testing |
| Invalid or duplicate job references | Automated testing |
| No active job postings | Automated testing |
| Valid job application for mock interview | Automated testing and manual feature testing |
| Mock interview without a resume | Automated testing |
| Unauthorized application access | Automated testing |
| Invalid AI response | Automated testing |
| External AI service failure | Automated testing |

The validation strategy also considers semantic relevance, unsupported qualifications, job recommendation accuracy, and interview question appropriateness.

The team reported successful live functional testing. Individual live test inputs and generated response transcripts were not recorded in this report.

Consequently, successful functional testing is distinguished from comprehensive evaluation of every representative and edge-case AI output.

## 10. Implementation References

### Backend

- `backend/app/services/ai_service.py`
- `backend/app/routers/ai_router.py`
- `backend/app/schemas.py`

### Frontend

- `frontend/src/services/ai.js`
- `frontend/src/components/AiJobMatches.jsx`
- `frontend/src/components/MockInterview.jsx`

### Automated Tests

- `backend/tests/test_ai_resume_feedback.py`
- `backend/tests/test_ai_job_matching.py`
- `backend/tests/test_ai_mock_interview.py`

### Feature Pull Requests

- [PR #92 — AI Resume Feedback](https://github.com/sahraali252/SSHAAM/pull/92)
- [PR #93 — AI Job Matching and Scoring](https://github.com/sahraali252/SSHAAM/pull/93)
- [PR #98 — AI Mock Interview Practice](https://github.com/sahraali252/SSHAAM/pull/98)

### Supporting Documentation

- [Sprint 4 Work Plan](work-plan.md)
- [Static Analysis and Maintenance Report](static-analysis-report.md)
- [Sprint 4 Team Summary Report](sprint-4-summary-report.md)

## 11. Conclusion

CareerConnect incorporates three AI-enhanced features that extend its existing job search and application management functionality.

The implementation uses structured AI responses, authentication, authorization, contact information redaction, input limits, automated testing, and consistent failure handling to improve software reliability and maintainability.

Automated frontend and backend testing provided evidence of successful application behaviour under the tested conditions.

The final frontend continuous integration workflow completed successfully with 81 passing tests across 13 test files, zero static analysis errors, and a successful production build.

Manual application testing was performed by Amine Ait Yakoub and Sahra Ali, with successful operation of the Sprint 4 features reported during the testing sessions.

The AI Resume Feedback, AI Job Matching and Scoring, and AI Mock Interview Practice features were successfully tested within the integrated application.

The combination of automated testing, manual application testing, structured response validation, teammate code reviews, and technical documentation supports the functional validation of the Sprint 4 AI-enhanced features.

AI-generated content remains subject to limitations, including possible inaccuracies, unsupported information, and variability between responses. Successful functional validation does not eliminate the need for human judgment when using AI-generated recommendations.

The implementation demonstrates the integration of AI-enhanced functionality with software engineering practices, automated quality verification, privacy considerations, and responsible AI development.

## Repository Reference

https://github.com/sahraali252/SSHAAM
