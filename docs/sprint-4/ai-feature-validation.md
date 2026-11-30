# Sprint 4 – AI Feature Validation Report

**Project:** CareerConnect  
**Course:** SOEN 341 – Software Process  
**Sprint:** 4  
**Date:** November 30, 2026

## 1. Objective

During Sprint 4, CareerConnect integrates three AI-enhanced features to improve the job search, application, and interview preparation experience. This report documents their purpose, implementation, inputs, expected outputs, validation strategies, limitations, privacy considerations, and failure-handling mechanisms.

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

## 3. US-15 – AI-Assisted Resume Feedback

### Purpose

Provide job seekers with personalized feedback and recommendations to improve their resumes.

### Inputs

- Uploaded resume in PDF format.
- Extracted resume text.
- Resume text limited to 8,000 characters.

### Prompt Configuration

The model acts as a career advisor and evaluates only the information provided in the resume. It is instructed not to invent qualifications, skills, experience, or achievements.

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

### Limitations

- Scanned resumes without extractable text are unsupported.
- AI feedback may be subjective.
- Truncation may exclude relevant information.
- Resume scores do not guarantee employment outcomes.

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

The model compares the candidate's qualifications against job requirements. It is instructed to evaluate skills, experience, and education without considering personal characteristics or company prestige.

### Expected Outputs

- Job match score between 0 and 100.
- Matching skills.
- Missing skills.
- Explanation of the match score.
- Job recommendations sorted by score.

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

### Limitations

- Only recent active CareerConnect postings are evaluated.
- Matching scores are estimates rather than objective hiring decisions.
- Truncation may exclude relevant job requirements.
- AI recommendations require human verification.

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

### Limitations

- Generated questions are intended for practice.
- Questions are not guaranteed to appear in actual interviews.
- Question relevance depends on the available job description.
- AI-generated answering tips require human verification.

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

However, contact information redaction does not guarantee complete anonymization. Other personal information may remain in resume content. External AI processing also introduces privacy considerations that must be evaluated.

Prompt instructions do not guarantee complete protection against hallucinations, bias, or prompt injection.

Synthetic resumes should be used during initial testing and demonstrations.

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

## 8. Automated Testing and Validation

Dedicated automated backend tests have been implemented for all three AI features.

The backend CI workflow passed following Sprint 4 integration on November 30, 2026.

[Backend CI Testing Evidence](https://github.com/sahraali252/SSHAAM/actions/runs/46502848673)

Automated tests verify application behaviour, access restrictions, response validation, input preparation, and failure handling. However, automated tests alone do not establish the accuracy or relevance of every live AI-generated response.

### Manual Validation Checklist

- [ ] Generate feedback using a representative synthetic resume.
- [ ] Verify that resume feedback does not invent qualifications.
- [ ] Generate job matches for relevant and irrelevant postings.
- [ ] Verify matching and missing skills against the provided information.
- [ ] Generate 10 mock interview questions for a recruiter posting.
- [ ] Generate interview questions for an external posting.
- [ ] Verify the relevance of questions and answering tips.
- [ ] Test mock interview generation without a resume.
- [ ] Verify AI service failure handling.
- [ ] Document actual validation results and identified limitations.

**Manual Validation Status:** Pending final integrated application testing.

## 9. Implementation References

- `backend/app/services/ai_service.py`
- `backend/app/routers/ai_router.py`
- `backend/app/schemas.py`
- `frontend/src/services/ai.js`
- `frontend/src/components/AiJobMatches.jsx`
- `frontend/src/components/MockInterview.jsx`

## 10. Conclusion

CareerConnect incorporates three AI-enhanced features that extend its existing job search and application management functionality.

The implementation uses structured AI responses, authentication, contact information redaction, input limits, automated testing, and consistent failure handling to improve software reliability and maintainability.

Final manual validation remains necessary to confirm the relevance, accuracy, and appropriateness of live AI-generated outputs.
