# AI Safety Checkpoints - Pull Request Overview

This PR contains solutions for Task 1 and Task 2 of the AI Safety Checkpoints assignment.

## Commit History & Summary

### Commit 1: Task 1 - Pre-Prompt Audit & Sanitization
Cleaned up `01-sanitization-lab/legacy-connector.js` by removing hardcoded DB credentials, host, user, password, and audit token. Moved all sensitive configs to `process.env` variables, refactored `getCustomerRecord` to `async/await`, and switched to parameterized queries to prevent SQL injection.

### Commit 2: Task 2 - AI Diff Review & Vulnerability Hunting
Reviewed the AI-generated code patch in `02-vulnerable-diff-audit/fix-auth-handler.patch`. Identified 3 security issues (slopsquatting package import, missing auth check allowing role tampering, and leaking `process.env` in debug logs) and documented the detailed findings in `02-vulnerable-diff-audit/audit-report.md`.
