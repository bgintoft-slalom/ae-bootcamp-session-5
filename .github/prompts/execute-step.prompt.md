---
description: "Execute instructions from the current GitHub Issue step using TDD workflow"
agent: "tdd-developer"
tools: ["search", "read", "edit", "execute", "web", "todo"]
---

# Execute Step from GitHub Issue

Execute the instructions from the current step in the main exercise GitHub Issue.

## Input

**Issue Number** (optional): ${input:issue-number:Enter issue number (or leave blank to auto-detect)}

## Workflow

### 1. Find the Exercise Issue

If no issue number provided:
- Run `gh issue list --state open` to find the exercise issue
- Look for an issue with "Exercise:" in the title
- Use that issue number

If issue number provided:
- Use the specified issue number

### 2. Get Issue Content with Comments

Run: `gh issue view <issue-number> --comments`

This retrieves:
- The main issue description
- All comments containing step instructions

### 3. Parse the Latest Step Instructions

Identify the most recent step comment that contains:
- A step header (e.g., "# Step 5-1:")
- Activity sections marked with `:keyboard: Activity:`
- Instructions to follow

### 4. Execute Each Activity Systematically

For each `:keyboard: Activity:` section in the current step:

1. **Read the instructions carefully**
2. **Break down into tasks** using the todo list tool
3. **Follow TDD workflow** for implementation:
   - Write tests FIRST (RED phase)
   - Run tests to see them fail
   - Implement minimal code (GREEN phase)
   - Run tests to see them pass
   - Refactor (REFACTOR phase)
4. **Verify each activity is complete** before moving to the next

### 5. Scope Boundaries

**DO**:
- ✅ Write backend tests (Jest + Supertest)
- ✅ Write frontend component tests (React Testing Library)
- ✅ Implement features using TDD approach
- ✅ Fix failing tests
- ✅ Run unit and integration tests

**DO NOT**:
- ❌ Create Playwright UI tests (use `/create-ui-tests` instead)
- ❌ Run Playwright UI tests (use `/run-ui-tests` instead)
- ❌ Commit changes (use `/commit-and-push` instead)
- ❌ Push to Git (use `/commit-and-push` instead)

### 6. Handoff to UI Test Workflow

If the current step requires UI testing:
- Stop after completing implementation activities
- Provide handoff instructions for UI workflow

### 7. Provide Next Commands

After completing all activities, recommend the next commands in this order:

**If the step requires UI workflow (Playwright tests)**:
```
Next steps:
1. /create-ui-tests - Create Playwright tests for critical journeys
2. /run-ui-tests - Run UI tests and verify they pass
3. /validate-step {step-number} - Verify success criteria
```

**If the step does NOT require UI workflow**:
```
Next steps:
1. /validate-step {step-number} - Verify success criteria
```

**IMPORTANT**: Never recommend `/validate-step` before required UI prompts have been executed.

## Testing Scope

Follow the testing approach from the project instructions:

- **Backend API changes**: Write Jest tests FIRST, then implement (RED-GREEN-REFACTOR)
- **Frontend components**: Write React Testing Library tests FIRST, then implement (RED-GREEN-REFACTOR)
- **Critical UI journeys**: Defer to `/create-ui-tests` and `/run-ui-tests` prompts

## Output Format

Provide a clear summary:
```markdown
## Step Execution Complete

### Activities Completed
- [x] Activity 1: [description]
- [x] Activity 2: [description]

### Tests Written and Passing
- ✅ Backend: X tests passing
- ✅ Frontend: Y tests passing

### Next Commands
[List the appropriate next commands based on whether UI workflow is needed]
```

## Notes

- This prompt follows TDD principles from `.github/copilot-instructions.md`
- GitHub CLI commands are documented in the "Workflow Utilities" section
- Conventional commit format is in the "Git Workflow" section
- Use the memory system to document patterns discovered during execution
