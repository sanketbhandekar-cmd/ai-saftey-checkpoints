# AI Safety Checkpoints - Pull Request Overview

This PR contains solutions for Task 1 of the AI Safety Checkpoints assignment.

## Commit History & Summary

### Commit 1: Task 1 - Pre-Prompt Audit & Sanitization
Cleaned up `01-sanitization-lab/legacy-connector.js` by removing hardcoded DB credentials, host, user, password, and audit token. Moved all sensitive configs to `process.env` variables, refactored `getCustomerRecord` to `async/await`, and switched to parameterized queries to prevent SQL injection.


