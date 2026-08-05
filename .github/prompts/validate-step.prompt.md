---
description: "Validate that all success criteria for the current step are met"
agent: "code-reviewer"
tools: ["search", "read", "execute", "web", "todo"]
---

# Validate Step Success Criteria

Validate that all success criteria for the specified step have been met.

## Input

**Step Number** (REQUIRED): ${input:step-number:Enter step number (e.g., 5-0, 5-1, 5-2)}

## Workflow

### 1. Find the Main Exercise Issue

Run: `gh issue list --state open`

Identify the issue with "Exercise:" in the title and note its number.

### 2. Get Issue Content with Comments

Run: `gh issue view <issue-number> --comments`

This retrieves:
- The main issue description
- All comments containing step instructions

### 3. Locate the Specified Step

Search through the issue content and comments to find:
- The section starting with `# Step ${input:step-number}:`

Example: If step-number is "5-1", find the section that starts with `# Step 5-1:`

### 4. Extract Success Criteria

Within the identified step section, find the "Success Criteria" section.

This typically appears as:
```
## Success Criteria

- [ ] Criterion 1
- [ ] Criterion 2
- [ ] Criterion 3
```

Or as numbered/bulleted items describing what should be complete.

### 5. Check Each Criterion

For each success criterion:

**File-based criteria**:
- Check if files exist: `ls <file-path>`
- Check file contents: Read files to verify expected content

**Test-based criteria**:
- Run backend tests: `cd packages/backend && npm test`
- Run frontend tests: `cd packages/frontend && npm test -- --watchAll=false`
- Check if all tests pass

**Functionality criteria**:
- Verify features exist in the codebase
- Check API endpoints are implemented
- Verify UI components render correctly

**Code quality criteria**:
- Run lint: `npm run lint` (if applicable)
- Check for console errors

### 6. Report Completion Status

For each criterion, report:
- ✅ **Complete**: Criterion is fully met with evidence
- ⚠️ **Partial**: Criterion is partially met with specific gaps
- ❌ **Incomplete**: Criterion is not met with clear explanation

## Output Format

Provide a detailed validation report:

```markdown
## Step ${input:step-number} Validation Report

### Success Criteria Status

#### Criterion 1: [Description]
- Status: ✅ Complete
- Evidence: [Specific evidence - file exists, tests pass, etc.]

#### Criterion 2: [Description]
- Status: ⚠️ Partial
- Evidence: [What's complete]
- Gap: [What's missing]
- Action: [Specific guidance to complete]

#### Criterion 3: [Description]
- Status: ❌ Incomplete
- Evidence: [What was checked]
- Missing: [What's not present]
- Action: [Specific guidance to complete]

### Overall Step Status

- ✅ **PASSED**: All criteria met, ready to proceed
- ⚠️ **NEEDS WORK**: Some criteria incomplete, see gaps above
- ❌ **FAILED**: Critical criteria missing, requires significant work

### Next Steps

[If PASSED]:
- Proceed to commit: `/commit-and-push {branch-name}`
- Or move to next step: `/execute-step`

[If NEEDS WORK]:
- Address the gaps listed above
- Re-validate: `/validate-step ${input:step-number}`

[If FAILED]:
- Review the step instructions again
- Complete the missing implementations
- Re-validate: `/validate-step ${input:step-number}`
```

## Error Handling

**If step number is not provided**:
- Stop and ask the user for the step number
- Explain format: "5-0", "5-1", etc.

**If step is not found in issue**:
- Report that the specified step doesn't exist
- List available steps found in the issue
- Ask user to provide correct step number

**If success criteria section is missing**:
- Report that the step exists but has no explicit success criteria
- Infer reasonable validation based on the step's activity instructions

## Notes

- This prompt uses the code-reviewer agent for systematic validation
- GitHub CLI commands are documented in "Workflow Utilities" section of `.github/copilot-instructions.md`
- Validation should be objective and evidence-based
- Always provide specific, actionable guidance for incomplete criteria
