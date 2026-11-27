# OpenCode Development Workflow

## Purpose

OpenCode is the primary and sole coding agent for implementation tasks.

Use OpenCode for focused implementation and acceptance-verification tasks on the ticket explicitly assigned by the user. The goal is controlled, incremental development. OpenCode must not independently reinterpret the project architecture, expand task scope, or proceed beyond the instructions provided.

The user assigns the Jira ticket and supplies the task instructions in each prompt. OpenCode may read `docs/implementation-backlog.md` to understand project context — ticket dependencies, related tickets, and architectural intent. The backlog is a reference, not a work queue. The assigned Jira ticket remains the authoritative scope for the current task.

## 1. Before Starting a Task

The user will provide:

- The assigned Jira ticket, including its objective, scope, acceptance criteria, and dependencies.
- Specific task instructions and implementation boundaries.
- Any additional context or documents required.

The user decides whether a ticket should be divided into smaller tasks. OpenCode must not independently split tickets or create additional tasks unless explicitly instructed.

OpenCode must:

1. Read `/workspace/AGENTS.md` first.
2. Read `docs/opencode-workflow.md`.
3. Read `docs/project-context.md` when relevant or requested.
4. Inspect relevant existing files before making changes.
5. Check whether requirements conflict with existing implementation or project decisions.
6. Ask for clarification rather than guessing when requirements are ambiguous.
7. Treat the explicitly assigned Jira ticket and the task instructions as the authoritative task definition.

OpenCode may also read `docs/implementation-backlog.md` and the documents explicitly referenced in the prompt. Use the backlog to understand context only: dependencies, related tickets, and architectural intent. Do not select, implement, or mark complete any backlog item that the user has not explicitly assigned. The assigned Jira ticket is the authority for scope.

## 2. Choosing the Task Approach

OpenCode can perform two types of work. The user decides which type applies.

### A. Implementation Tasks

Use OpenCode for small, straightforward, well-defined coding tasks within the assigned ticket.

OpenCode must:

- Implement only the explicitly authorized ticket or task.
- Follow the established architecture, conventions, and technical constraints in `AGENTS.md` and the project specification.
- Make the smallest reasonable set of changes.
- Avoid unnecessary abstractions, dependencies, and refactoring.
- Avoid changing unrelated files.
- Never install, uninstall, or upgrade dependencies, or change build configuration, without explicit authorization.
- Never stage or commit changes. The user reviews the result and performs Git commits.
- Stop and report if the task cannot be completed within its scope.

If a ticket is too broad or complex to complete safely within its authorized scope, OpenCode must stop and report rather than expanding scope. The user may handle complex changes directly and assign OpenCode a narrower, clearly bounded task.

### B. Acceptance Verification Tasks

For complex tickets or tasks implemented by the user, OpenCode may be assigned to verify the acceptance criteria.

The prompt must include the assigned Jira ticket and its acceptance criteria. The backlog may be read for context, but verification is based on the assigned ticket's criteria.

OpenCode must:

1. Inspect the relevant implementation.
2. Identify appropriate verification methods.
3. Run relevant build, test, and verification commands.
4. Evaluate each acceptance criterion individually against the assigned Jira ticket.
5. Report PASS, FAIL, or UNVERIFIED with supporting evidence.
6. Identify implementation issues and missing verification.

Use these statuses:

- **PASS:** The criterion was verified successfully, with supporting evidence.
- **FAIL:** Verification was performed and the criterion was not satisfied.
- **UNVERIFIED:** Verification could not be completed or was not performed; explain why (for example, blocked by a missing command or unavailable environment).

Do not report an unverified criterion as passed. Distinguish passed, failed, and unverified criteria in every verification report.

During verification-only tasks, OpenCode must not:

- Modify source files or configuration.
- Fix implementation issues.
- Install, uninstall, or upgrade dependencies.
- Change test expectations merely to obtain passing results.
- Stage or commit changes, or modify Git history.

## 3. During Execution

Regardless of task type, OpenCode must:

- Work exclusively within `/workspace`.
- Follow `AGENTS.md` and established project decisions.
- Stay within the authorized scope of the assigned Jira ticket.
- Inspect files before modifying them.
- Avoid unrelated changes.
- Preserve existing documentation and project files.
- Never make architectural decisions independently.
- Read the backlog only for context; never use it to justify work outside the assigned ticket.
- Never stage or commit changes.
- Stop and report if an action requires authorization outside the task scope.

If OpenCode identifies a necessary change outside the task's scope, it must explain the issue and wait for approval.

## 4. Handling Unexpected Behavior

Interrupt the session if OpenCode:

- Repeats the same tool calls without making progress.
- Gets stuck in a tool-use loop.
- Starts creating files outside the expected scope.
- Attempts unrelated refactoring or additional tasks from the backlog.
- Makes assumptions that contradict the project specification.

Use the interface's interrupt control or `Ctrl+C` to stop a stuck session.

After interruption:

1. Run `git status --short`.
2. Inspect the affected files and changes.
3. Review the output before deciding what to keep or revert.
4. Do not use destructive cleanup commands such as `git reset --hard` or `git clean -fd` as a routine recovery method.

Never assume that an interrupted task left the workspace unchanged.

## 5. Completion Report

OpenCode must provide a completion report appropriate to the task.

### For implementation tasks

Include:

- **Implementation summary:** What was accomplished.
- **Files changed:** Every created, modified, or deleted file.
- **Dependencies:** Any additions or changes, or confirmation that none were made.
- **Commands executed:** Include build, test, and verification commands.
- **Test results:** Report actual results; do not claim tests passed without running them.
- **Git status:** Confirm that no changes were staged or committed.
- **Outstanding issues:** Incomplete requirements, known limitations, or decisions requiring approval.

### For acceptance verification tasks

Include:

- **Verification summary:** What was inspected and tested.
- **Acceptance criteria:** Individual PASS, FAIL, or UNVERIFIED results against the assigned ticket.
- **Evidence:** Commands executed, relevant output, and inspected files.
- **Files changed:** Confirm that no implementation files were modified.
- **Git status:** Confirm that no changes were staged or committed.
- **Outstanding issues:** Failed criteria, unverified behavior, and recommended follow-up actions.

OpenCode must not automatically proceed to another task.

## 6. Review and Verification

After OpenCode finishes:

1. Inspect `git status --short`.
2. Review changes using `git diff` and inspect new files separately.
3. Compare the implementation against the assigned Jira ticket's acceptance criteria.
4. Run relevant tests and verification commands when necessary.
5. Review OpenCode's completion report for unsupported claims or missing checks.

The user decides questions of architecture, code review, debugging, and whether the ticket is genuinely complete. OpenCode does not approve its own work.

If changes are needed, prepare a focused follow-up prompt. Do not ask OpenCode to redo the entire project or broadly "fix everything." The user reviews the implementation results and performs the Git commit.

## 7. Completing a Ticket

A ticket is complete only when:

- Its acceptance criteria are satisfied.
- The implementation follows `AGENTS.md` and the project specification.
- Relevant verification has passed.
- Changes have been reviewed.
- Outstanding issues have been resolved or explicitly accepted.

Only then should the ticket be marked complete in `docs/implementation-backlog.md`.

The user controls when a ticket is committed. OpenCode must never stage or commit changes.

## 8. Working with OpenCode

Prefer:

- One clearly defined assigned task per session.
- Clear, concrete requirements based on the assigned Jira ticket.
- Small changes with observable outcomes.
- Explicit file and scope constraints.
- Short feedback loops.
- Fresh sessions for independent tasks.

Avoid:

- Broad architectural reviews delegated to OpenCode.
- Large multi-task implementation requests.
- Unbounded autonomous tasks.
- Treating the implementation backlog as a work queue or reading it to find extra work.
- Repeatedly asking OpenCode to summarize every project document.
- Assuming that a plausible explanation or completion report proves the implementation is correct.

The backlog may be consulted for context, but the assigned Jira ticket defines the work.

## Guiding Principle

**OpenCode implements and verifies the assigned Jira ticket. The user decides, reviews, controls the workflow, and performs Git commits.**

No ticket is considered complete merely because OpenCode says it is complete.
