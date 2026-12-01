# Sprint 4 AI Usage Log — Sahra Ali

**Project:** CareerConnect  
**Course:** SOEN 341 – Software Process  
**Sprint:** 4  
**Student:** Sahra Ali  
**Student ID:** 40328476

## 1. AI Tools Used

| AI Tool | Purpose | Date |
|---|---|---|
| ChatGPT | Sprint 4 requirements and planning | November 17, 2026 |
| ChatGPT | AI feature requirements and technical review | November 18, 2026 |
| ChatGPT | Software quality and testing strategies | November 20, 2026 |
| ChatGPT | AI feature validation and privacy considerations | November 22, 2026 |
| ChatGPT | Repository organization and code review planning | November 24, 2026 |
| ChatGPT | Merge conflict resolution and feature integration | November 27, 2026 |
| ChatGPT | Debugging, static analysis, CI/CD, code reviews, and documentation | November 30, 2026 |

ChatGPT was used as a development assistance tool throughout Sprint 4 to support technical planning, debugging, software maintenance, feature integration, code reviews, and project documentation.

This log presents reconstructed prompts, approximate dates, and output summaries based on documented Sprint 4 development activities rather than verbatim conversation transcripts. Implementation outcomes are supported by GitHub evidence.

## 2. Prompts Used

### Prompt 1 — Sprint 4 Requirements and Planning

**AI Tool:** ChatGPT  
**Date:** November 17, 2026

**Prompt:**

Review the Sprint 4 Project Guidelines and explain the requirements that our team needs to complete. Help identify the required features, software maintenance activities, testing requirements, and documentation.

### Prompt 2 — AI Feature Requirements

**AI Tool:** ChatGPT  
**Date:** November 18, 2026

**Prompt:**

Explain how the AI resume feedback and AI job matching features should work within CareerConnect. What functionality, inputs, outputs, and validation requirements should be considered when reviewing these features?

### Prompt 3 — Software Quality and Testing

**AI Tool:** ChatGPT  
**Date:** November 20, 2026

**Prompt:**

Explain the software quality and maintenance requirements for Sprint 4. What should we verify regarding unit tests, acceptance tests, continuous integration, code reviews, and static analysis?

### Prompt 4 — AI Validation and Privacy

**AI Tool:** ChatGPT  
**Date:** November 22, 2026

**Prompt:**

What should we consider when validating AI-generated resume feedback, job recommendations, and interview questions? Explain how to evaluate relevance, privacy, unsupported information, and AI service failures.

### Prompt 5 — Repository Organization and Code Reviews

**AI Tool:** ChatGPT  
**Date:** November 24, 2026

**Prompt:**

Help me organize the Sprint 4 repository deliverables and explain how to review feature pull requests based on correctness, maintainability, security, performance, testing, and documentation.

### Prompt 6 — Merge Conflict Resolution

**AI Tool:** ChatGPT  
**Date:** November 27, 2026

**Prompt:**

Help me resolve the merge conflicts between the Sprint 4 Share Job Posting branch and the main branch. Check every line and ensure that existing AI job matching and job-sharing functionality are preserved.

### Prompt 7 — Duplicate Application Prevention Integration

**AI Tool:** ChatGPT  
**Date:** November 27, 2026

**Prompt:**

Review the changes involving duplicate application prevention and help me resolve conflicts while keeping the AlreadyApplied component, useAppliedJobs hook, job identifier normalization, and ShareJobButton functionality.

### Prompt 8 — Frontend CI Failure Investigation

**AI Tool:** ChatGPT  
**Date:** November 30, 2026

**Prompt:**

Review the failed frontend GitHub Actions workflow and determine why the frontend tests and production build are failing. Identify the affected files and explain how to resolve the errors.

### Prompt 9 — Frontend Code Maintenance

**AI Tool:** ChatGPT  
**Date:** November 30, 2026

**Prompt:**

Help me correct the duplicate declarations in JobSearch.jsx without removing any required Sprint 4 functionality. Explain how to create a maintenance branch, commit the changes, and submit a pull request.

### Prompt 10 — Static Analysis Integration

**AI Tool:** ChatGPT  
**Date:** November 30, 2026

**Prompt:**

Help me integrate Oxlint into the frontend GitHub Actions workflow to satisfy the Sprint 4 static analysis requirement. Explain where to add the lint command and how to verify the updated workflow.

### Prompt 11 — Static Analysis Warning Interpretation

**AI Tool:** ChatGPT  
**Date:** November 30, 2026

**Prompt:**

Review the Oxlint warnings from the final frontend CI workflow. Categorize the warnings, explain their implications, and recommend appropriate maintenance activities.

### Prompt 12 — Sprint 4 Code Reviews

**AI Tool:** ChatGPT  
**Date:** November 30, 2026

**Prompt:**

Review the five Sprint 4 feature pull requests for correctness, maintainability, security, performance, testing, and documentation. Help me prepare review feedback based on the actual implementation.

### Prompt 13 — AI Feature Validation Documentation

**AI Tool:** ChatGPT  
**Date:** November 30, 2026

**Prompt:**

Review the implemented AI features and help me document their purpose, inputs, model configuration, expected outputs, validation strategy, privacy considerations, limitations, and failure-handling behavior according to the Sprint 4 requirements.

### Prompt 14 — Static Analysis and Maintenance Report

**AI Tool:** ChatGPT  
**Date:** November 30, 2026

**Prompt:**

Help me complete the Sprint 4 Static Analysis and Maintenance Report using the actual GitHub Actions results, resolved coding issues, remaining warnings, peer reviews, pull requests, and corrective commits.

### Prompt 15 — Final Repository Audit

**AI Tool:** ChatGPT  
**Date:** November 30, 2026

**Prompt:**

Open the GitHub repository and compare the current Sprint 4 implementation against the Sprint 4 Project Guidelines. Identify completed requirements, missing deliverables, and activities that still need to be completed.

## 3. Generated Outputs

### Output 1 — Sprint 4 Requirements and Planning

**Related Prompt:** Prompt 1

**Summary of output:**

- Identified the major Sprint 4 requirements.
- Explained the importance of completing previously implemented features.
- Identified required AI-enhanced features.
- Explained testing, maintenance, and documentation expectations.
- Suggested organizing Sprint 4 activities into a structured work plan.

The Sprint 4 Project Guidelines remained the primary reference for determining project requirements.

The resulting work plan organized implementation activities, responsibilities, quality requirements, and sprint completion criteria.

### Output 2 — AI Feature Requirements

**Related Prompt:** Prompt 2

**Summary of output:**

- Explained the expected functionality of AI resume feedback.
- Explained how resumes and professional profiles could be used for job matching.
- Identified appropriate input and output requirements.
- Suggested considering structured responses and error handling.
- Explained the importance of validating AI-generated recommendations.

These considerations supported the subsequent review of the AI features implemented by Amine Ait Yakoub.

### Output 3 — Software Quality and Testing

**Related Prompt:** Prompt 3

**Summary of output:**

- Explained the differences between unit, acceptance, integration, and regression testing.
- Identified the importance of automated testing through CI/CD.
- Explained the purpose of static analysis.
- Recommended reviewing code quality and maintainability.
- Identified the importance of documenting testing evidence.

These considerations supported subsequent software maintenance, continuous integration, and automated quality verification activities.

### Output 4 — AI Validation and Privacy

**Related Prompt:** Prompt 4

**Summary of output:**

- Recommended checking whether AI-generated outputs are relevant to the supplied information.
- Identified the risk of unsupported or invented information.
- Explained privacy concerns when processing resume information.
- Recommended reviewing contact information redaction.
- Suggested testing missing inputs, invalid responses, and unavailable AI services.

These considerations informed the AI Feature Validation Report.

The implemented privacy safeguards reduce unnecessary exposure of personal information but do not guarantee complete anonymization.

### Output 5 — Repository Organization and Code Reviews

**Related Prompt:** Prompt 5

**Summary of output:**

- Recommended separating source code, documentation, tests, meeting minutes, and AI usage logs.
- Explained the required code review categories.
- Recommended linking documentation to GitHub issues, commits, and pull requests.
- Identified the importance of maintaining individual contribution evidence.

These recommendations supported the organization of Sprint 4 documentation and subsequent pull request reviews.

### Output 6 — Merge Conflict Resolution

**Related Prompt:** Prompt 6

**Summary of output:**

- Identified conflicting imports, user stories, and frontend functionality.
- Explained which changes from each branch needed to be preserved.
- Suggested combined versions of conflicting code.
- Helped preserve AI job matching and job-sharing functionality during integration.

The merge conflict resolution involved files including:

- README.md
- frontend/src/pages/JobSearch.jsx
- frontend/src/components/RecruiterOpportunities.jsx

The combined implementation preserved required functionality from the different Sprint 4 branches.

### Output 7 — Duplicate Application Prevention Integration

**Related Prompt:** Prompt 7

**Summary of output:**

- Explained the purpose of the AlreadyApplied component.
- Reviewed the useAppliedJobs hook.
- Identified required job identifier normalization functionality.
- Recommended retaining duplicate application prevention alongside job-sharing features.
- Assisted with reviewing the combined frontend implementation.

The integration preserved previously implemented application-management functionality while incorporating the newly developed Sprint 4 features.

### Output 8 — Frontend CI Failure Investigation

**Related Prompt:** Prompt 8

**Summary of output:**

The AI identified three duplicate declarations in:

`frontend/src/pages/JobSearch.jsx`

The identified issues were:

- Duplicate getExternalJobUrl import.
- Duplicate ShareJobButton import.
- Duplicate toDirectJob function declaration.

These duplicate declarations caused frontend parsing errors, prevented three test files from running successfully, and blocked the production build.

The diagnosis was supported by the failed GitHub Actions workflow.

### Output 9 — Frontend Code Maintenance

**Related Prompt:** Prompt 9

**Summary of output:**

- Recommended removing only the redundant imports and function declaration.
- Provided guidance for creating the fix/sprint4-frontend-ci branch.
- Assisted with preparing the commit message and pull request description.
- Recommended verifying automated tests and the production build after the correction.

The maintenance changes were implemented through Pull Request #99.

Aya Lakhoitri reviewed and approved the changes before they were merged into the main branch.

The correction restored successful frontend compilation and automated testing.

### Output 10 — Static Analysis Integration

**Related Prompt:** Prompt 10

**Summary of output:**

- Identified Oxlint as the existing frontend static analysis tool.
- Recommended adding npm run lint to the frontend GitHub Actions workflow.
- Explained that static analysis should run after dependency installation and before automated testing and production building.
- Assisted with creating the sprint4/static-analysis-ci branch.
- Provided guidance for synchronizing the branch with the corrected main branch.

The following workflow configuration was modified:

`.github/workflows/frontend-tests.yml`

The updated frontend workflow performs:

1. Dependency installation.
2. Automated static analysis.
3. Automated frontend testing.
4. Production building.

The workflow modification was submitted through Pull Request #100, reviewed by Aya Lakhoitri, and successfully merged into the main branch.

### Output 11 — Static Analysis Warning Interpretation

**Related Prompt:** Prompt 11

**Summary of output:**

The AI assisted with categorizing the 16 remaining Oxlint warnings.

| Warning category | Count |
|---|---:|
| Missing React Hook dependencies | 6 |
| Variable initialization concerns | 4 |
| Synchronous state updates inside effects | 3 |
| Unused catch parameters | 3 |
| Total | 16 |

The recommended maintenance activities included:

- Reviewing React Hook dependency arrays.
- Stabilizing callback functions.
- Improving function declaration and initialization order.
- Refactoring unnecessary state updates within effects.
- Removing unused catch parameters or improving error handling.

These findings were documented in the Static Analysis and Maintenance Report as outstanding maintenance issues.

The warnings did not prevent the final frontend CI workflow from completing successfully.

### Output 12 — Sprint 4 Code Reviews

**Related Prompt:** Prompt 12

**Summary of output:**

The AI assisted with reviewing the following feature pull requests:

- PR #92: AI Resume Feedback.
- PR #93: AI Job Matching and Scoring.
- PR #94: Share Job Posting.
- PR #96: Duplicate Application Prevention.
- PR #98: AI Mock Interview Practice.

The review feedback addressed:

- Correctness.
- Maintainability.
- Security.
- Performance.
- Testing.
- Documentation.

The reviews also identified limitations involving live AI response relevance, privacy considerations, external job descriptions, and application error handling.

The resulting retrospective code review comments were posted on the corresponding GitHub pull requests.

### Output 13 — AI Feature Validation Documentation

**Related Prompt:** Prompt 13

**Summary of output:**

The AI assisted with preparing the AI Feature Validation Report for:

- AI-powered resume feedback.
- AI job matching and scoring.
- AI mock interview practice.

The documentation includes:

- Feature objectives.
- Input preparation.
- Gemini model configuration.
- Expected AI-generated outputs.
- Structured response validation.
- Authentication and authorization.
- Privacy safeguards.
- Feature limitations.
- Failure-handling mechanisms.
- Automated testing strategies.
- Representative and edge-case validation scenarios.

The documentation distinguishes implemented safeguards and automated test coverage from live AI output validation.

The report is available at:

`docs/sprint-4/ai-feature-validation.md`

### Output 14 — Static Analysis and Maintenance Report

**Related Prompt:** Prompt 14

**Summary of output:**

The AI assisted with organizing the final maintenance report, including:

- Static analysis objectives.
- Oxlint and GitHub Actions integration.
- Identified duplicate declaration errors.
- Corrective maintenance activities.
- Initial and final testing results.
- Remaining static analysis warnings.
- Recommended maintenance activities.
- Peer review evidence.
- Supporting GitHub commits and pull requests.

The report was prepared using documented GitHub Actions results and actual maintenance changes.

The final recorded results were:

- Zero static analysis errors.
- 16 non-blocking warnings.
- 13 passing frontend test files.
- 81 passing individual frontend tests.
- Successful production build.
- Successful frontend CI workflow.

The report is available at:

`docs/sprint-4/static-analysis-report.md`

### Output 15 — Final Repository Audit

**Related Prompt:** Prompt 15

**Summary of output:**

- Compared repository artifacts against the Sprint 4 guidelines.
- Identified completed features and merged pull requests.
- Reviewed Sprint 4 user stories and acceptance criteria.
- Identified incomplete documentation and individual deliverables.
- Organized remaining validation and maintenance activities.
- Assisted with reviewing the Sprint 4 Work Plan.
- Identified inconsistencies between the Share Job Posting acceptance criteria and implemented external sharing functionality.

The repository audit supported the organization of Sprint 4 deliverables and provided an overview of project readiness for the final evaluation.

## 4. Validation Activities

### Completed Validation and Repository Evidence

- [x] AI-assisted debugging recommendations compared against GitHub Actions logs.
- [x] Sprint 4 requirements reviewed against repository deliverables.
- [x] Merge conflicts reviewed and resolved.
- [x] Duplicate declaration errors identified and corrected.
- [x] Frontend maintenance changes submitted through GitHub pull requests.
- [x] Oxlint integrated into the frontend CI/CD pipeline.
- [x] Automated static analysis execution verified.
- [x] Frontend automated test results verified.
- [x] Successful backend CI results recorded.
- [x] Successful frontend production build verified.
- [x] Remaining static analysis warnings documented.
- [x] AI feature privacy safeguards and limitations documented.
- [x] AI feature failure-handling mechanisms reviewed.
- [x] Five retrospective feature code reviews documented.
- [x] Maintenance pull requests reviewed and approved by a teammate.
- [x] Supporting commits, pull requests, and CI workflows linked to documentation.
- [x] Sprint 4 work plan and technical reports prepared.

### Validation Notes

AI-assisted recommendations were evaluated against the existing repository implementation, GitHub Actions logs, pull request descriptions, and Sprint 4 Project Guidelines.

The initial frontend CI workflow reported:

- 10 passing test files.
- 3 failing test files.
- 54 passing individual tests.
- A failed frontend workflow.
- A skipped production build.

After resolving the duplicate declarations and integrating static analysis, the final frontend workflow reported:

- 13 out of 13 passing test files.
- 81 out of 81 passing individual tests.
- Zero static analysis errors.
- 16 non-blocking static analysis warnings.
- A successful production build.
- A successful frontend CI workflow.

The final frontend workflow completed in 25 seconds.

Both maintenance pull requests received approval from Aya Lakhoitri before being merged into the main branch.

The remaining static analysis warnings were documented accurately as outstanding maintenance issues rather than marked as resolved.

### Development Environment Validation

I configured the Gemini API environment variables locally to prepare the application for live AI testing.

I also investigated Python installation and local development environment issues.

Insufficient storage space and Python installation difficulties prevented completion of final local application testing on my computer.

The automated GitHub Actions workflows provided independent evidence of successful frontend testing, backend testing on the integrated feature revision, and frontend production building.

### AI Feature Review and Privacy Validation

The AI feature reviews considered the following implemented safeguards:

- Authentication requirements for AI endpoints.
- Authorization restrictions for job seekers.
- Application ownership verification.
- Contact information redaction.
- Input length restrictions.
- Structured AI response validation.
- API credential protection through environment variables.
- AI service timeout and failure handling.
- Prompt instructions intended to prevent unsupported information.

These safeguards improve application reliability and reduce certain privacy and security risks.

However, contact information redaction does not guarantee complete anonymization, and automated tests using mocked AI responses do not establish the relevance or accuracy of every live AI-generated response.

## 5. Final Decisions

| AI-assisted approach | Final decision | Reason |
|---|---|---|
| Sprint 4 requirements analysis | Reviewed and used | Supported understanding and organization of project requirements. |
| AI feature review recommendations | Reviewed and used | Helped identify relevant implementation and validation considerations. |
| Software quality recommendations | Used | Supported maintenance and automated testing activities. |
| Privacy and AI validation considerations | Modified and used | Supported documentation of safeguards and limitations. |
| Repository organization suggestions | Used | Improved organization of Sprint 4 documentation. |
| Merge conflict resolution suggestions | Modified and used | Preserved functionality from both branches while resolving conflicts. |
| Duplicate application integration suggestions | Reviewed and used | Helped preserve application-management functionality. |
| Duplicate declaration diagnosis | Used | Confirmed by actual frontend CI parser errors. |
| Frontend maintenance corrections | Used | Removed redundant code and restored successful compilation. |
| Oxlint CI integration | Used | Satisfied the automated static analysis integration requirement. |
| Static analysis warning classification | Used | Supported accurate documentation of outstanding maintenance issues. |
| Suggested fixes for remaining warnings | Deferred | Additional implementation and regression testing were required. |
| AI-assisted code review feedback | Reviewed, modified, and used | Supported structured reviews based on actual pull request changes. |
| AI Feature Validation Report | Modified and used | Documented the AI implementation, safeguards, and limitations. |
| Static Analysis and Maintenance Report | Modified and used | Recorded verified testing results and corrective commits. |
| Repository audit checklist | Modified and used | Organized project deliverables according to Sprint 4 requirements. |

## 6. Sprint 4 Contribution Summary

### Assigned Work

- Review the AI-enhanced feature implementation.
- Assist with feature integration.
- Support software maintenance and quality assurance.
- Contribute to testing and continuous integration.
- Maintain project documentation.
- Verify repository deliverables against Sprint 4 requirements.

### Completed Work

- Reviewed AI Resume Feedback implementation.
- Reviewed AI Job Matching and Scoring implementation.
- Reviewed Share Job Posting implementation.
- Reviewed Duplicate Application Prevention implementation.
- Reviewed AI Mock Interview Practice implementation.
- Posted retrospective code review feedback on five feature pull requests.
- Resolved Sprint 4 merge conflicts.
- Preserved functionality across integrated feature branches.
- Investigated frontend continuous integration failures.
- Corrected three duplicate declarations in JobSearch.jsx.
- Created and merged Pull Request #99.
- Integrated Oxlint into the frontend CI/CD pipeline.
- Created and merged Pull Request #100.
- Synchronized the static analysis branch with the updated main branch.
- Verified successful frontend continuous integration.
- Verified 81 passing frontend automated tests.
- Verified 13 passing frontend test files.
- Verified zero static analysis errors.
- Verified successful frontend production building.
- Documented 16 remaining static analysis warnings.
- Prepared the Sprint 4 Work Plan.
- Prepared the AI Feature Validation Report.
- Prepared the Static Analysis and Maintenance Report.
- Reviewed repository completeness against Sprint 4 guidelines.
- Reviewed GitHub user stories and acceptance criteria.
- Configured Gemini API environment variables locally.
- Investigated local development environment issues.
- Contributed to software quality, maintainability, and final project preparation.

### Evidence in Repository

| Contribution | GitHub evidence |
|---|---|
| AI Resume Feedback review | [PR #92](https://github.com/sahraali252/SSHAAM/pull/92) |
| AI Job Matching review | [PR #93](https://github.com/sahraali252/SSHAAM/pull/93) |
| Share Job Posting review | [PR #94](https://github.com/sahraali252/SSHAAM/pull/94) |
| Duplicate Application Prevention review | [PR #96](https://github.com/sahraali252/SSHAAM/pull/96) |
| AI Mock Interview review | [PR #98](https://github.com/sahraali252/SSHAAM/pull/98) |
| Frontend maintenance | [PR #99](https://github.com/sahraali252/SSHAAM/pull/99) |
| Static analysis integration | [PR #100](https://github.com/sahraali252/SSHAAM/pull/100) |
| Duplicate declaration correction | [Commit e3bb67c](https://github.com/sahraali252/SSHAAM/commit/e3bb67c) |
| Oxlint integration | [Commit 7043060](https://github.com/sahraali252/SSHAAM/commit/7043060) |
| Final static analysis integration | [Commit cd247b9](https://github.com/sahraali252/SSHAAM/commit/cd247b9) |
| Original frontend CI failure | [Failed workflow](https://github.com/sahraali252/SSHAAM/actions/runs/46502848690) |
| Final frontend validation | [Successful workflow](https://github.com/sahraali252/SSHAAM/actions/runs/46536289293) |
| Backend testing evidence | [Backend workflow](https://github.com/sahraali252/SSHAAM/actions/runs/46502848673) |
| Sprint 4 Work Plan | [Work Plan](https://github.com/sahraali252/SSHAAM/blob/main/docs/sprint-4/work-plan.md) |
| AI Feature Validation Report | [AI Validation Report](https://github.com/sahraali252/SSHAAM/blob/main/docs/sprint-4/ai-feature-validation.md) |
| Static Analysis and Maintenance Report | [Static Analysis Report](https://github.com/sahraali252/SSHAAM/blob/main/docs/sprint-4/static-analysis-report.md) |

### Teammate Review

Aya Lakhoitri reviewed and approved the frontend maintenance changes in Pull Request #99 and the static analysis integration in Pull Request #100.

The reviews addressed:

- Correctness.
- Maintainability.
- Security.
- Performance.
- Testing.
- Documentation.

Both maintenance pull requests were successfully merged into the main branch following peer approval.

I also contributed retrospective code reviews for the five Sprint 4 feature pull requests implemented by Amine Ait Yakoub.

These reviews supported feature integration, software quality assessment, technical documentation, and identification of additional validation and maintenance considerations.

## 7. Reflection on AI Usage

Throughout Sprint 4, ChatGPT was used as an assistance tool for project planning, debugging, code review, feature integration, software maintenance, CI/CD configuration, and technical documentation.

AI assistance helped identify coding issues, interpret workflow failures, organize maintenance activities, and improve the completeness of project documentation.

One significant application of AI assistance was identifying duplicate declarations that caused the frontend CI pipeline to fail. Resolving these issues restored successful frontend compilation and automated testing.

AI assistance also supported the integration of Oxlint into the frontend GitHub Actions workflow, establishing an automated mechanism for identifying potential coding and maintainability issues during future development.

The use of AI during code reviews helped organize feedback according to correctness, maintainability, security, performance, testing, and documentation.

AI-generated suggestions were not automatically considered correct. Recommendations were evaluated against the existing implementation, project requirements, GitHub Actions results, and teammate feedback.

The distinction between automated testing and live AI validation was maintained throughout the documentation process. Verified results were recorded accurately, while outstanding maintenance and validation activities were not falsely marked as completed.

Through AI-assisted debugging, software maintenance, continuous integration, and technical documentation, I contributed to improving the quality and maintainability of CareerConnect.

The final responsibility for technical decisions, implementation correctness, and validation remains with the development team.

## Repository Reference

https://github.com/sahraali252/SSHAAM
