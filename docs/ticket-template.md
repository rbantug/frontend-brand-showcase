# OpenCode Task Prompt Template

Use this template when preparing a task for OpenCode. The user explicitly assigns the Jira ticket and supplies it here. OpenCode may consult `docs/implementation-backlog.md` for context (dependencies, related tickets, and architectural intent), but the assigned ticket remains the authoritative scope. OpenCode must not select or implement other backlog items.

Choose the appropriate task type: **Implementation** or **Acceptance Verification**.

---

# [TICKET-ID]: [TASK TITLE]

## 1. Project Instructions

Before starting, read and follow:

1. `/workspace/AGENTS.md`
2. `/workspace/docs/opencode-workflow.md`
3. `/workspace/docs/project-context.md` (when relevant or explicitly requested)

You may read `/workspace/docs/implementation-backlog.md` for context: ticket dependencies, related tickets, and architectural intent. Do not treat it as a work queue or implement tickets that have not been assigned.

The assigned Jira ticket and task instructions below are the authoritative instructions for this task. Acceptance verification is based on this ticket's acceptance criteria.

Follow all project safety, architecture, and workflow rules. Do not stage or commit changes; the user reviews the result and performs Git commits.

## 2. Original Ticket

**Ticket:** [TICKET-ID — TITLE]

**Objective:**
[Original ticket objective]

**Scope:**
- [Original scope item]
- [Original scope item]

**Acceptance Criteria:**
- [Acceptance criterion]
- [Acceptance criterion]

**Dependencies:** [Completed dependencies or None]

## 3. Task Type

[Choose one]

### A. Implementation

**Task objective:**

[Describe the specific implementation task.]

**Requirements:**
- [Specific requirement]
- [Specific requirement]

**Permitted files:**
- [File path]
- [File path]

**Restrictions:**
- Modify only files necessary for this task.
- Do not expand the task scope or implement unrelated backlog items.
- Do not install, uninstall, or upgrade dependencies, or change build configuration, unless explicitly authorized.
- Do not stage or commit changes.

**Verification:**

- [Relevant command or expected behavior]
- [Additional verification, if applicable]

Stop after completing this task and provide the implementation completion report.

### B. Acceptance Verification

**Verification objective:**

Verify the assigned Jira ticket's acceptance criteria against the existing implementation.

**Instructions:**

1. Inspect the relevant implementation.
2. Identify appropriate verification methods.
3. Run relevant build, test, and verification commands.
4. Evaluate every acceptance criterion from the assigned ticket individually.
5. Provide supporting evidence for each result.

Use these statuses:

- **PASS:** Verified successfully with supporting evidence.
- **FAIL:** Verification was performed and the criterion was not satisfied.
- **UNVERIFIED:** Verification could not be completed or was not performed; explain why (for example, blocked by a missing command or unavailable environment).

Do not report an unverified criterion as passed. Distinguish passed, failed, and unverified criteria in the report.

**Restrictions:**

- Do not modify source files or configuration.
- Do not fix implementation issues.
- Do not install, uninstall, or upgrade dependencies.
- Do not change test expectations to obtain passing results.
- Do not stage or commit changes.

Report failures and recommended follow-up actions. Stop after verification.

## 4. Completion Report

For implementation tasks, report:

- Implementation summary.
- Files created, modified, or deleted.
- Dependencies added or changed.
- Commands executed and actual results.
- Confirmation that no changes were staged or committed.
- Outstanding issues.

For verification tasks, report:

- Verification summary.
- Individual acceptance criteria from the assigned ticket and PASS/FAIL/UNVERIFIED status.
- Commands executed and actual results.
- Supporting evidence.
- Confirmation that implementation files were not modified.
- Confirmation that no changes were staged or committed.
- Outstanding issues and recommended follow-up actions.

Do not claim success without evidence.

**Do not proceed to another task without authorization.**
