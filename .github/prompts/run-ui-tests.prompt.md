---
description: "Run UI tests and summarize failures with root cause classification"
agent: "test-engineer"
tools: ["read", "execute", "todo"]
---

# Run UI Tests and Classify Failures

Run Playwright UI tests and provide a comprehensive failure analysis with root cause classification.

## Prerequisites

**MANDATORY FIRST STEP**: Install Playwright dependencies

```bash
npm run test:ui:install --workspace=frontend
```

**Why this is required**:
- In Ubuntu/Linux environments, Playwright browsers and system dependencies must be installed
- This command runs `playwright install --with-deps chromium`
- Must be run after container rebuild or fresh environment setup
- Includes automatic bounded remediation for common Yarn key issues (one retry)

**If installation fails**:
- Stop immediately and report the failure
- Do NOT attempt ad-hoc package hunting or broad OS troubleshooting
- Do NOT continue to run Playwright tests
- Report as environment blocker with:
  - Failing command
  - Key error lines from output
  - Recommendation to resolve environment issues first

## Workflow

### 1. Verify Backend and Frontend Are Running

UI tests require both servers to be running:

**Check if servers are running**:
```bash
# Check for backend (port 3001)
lsof -i :3001

# Check for frontend (port 3000)
lsof -i :3000
```

**If servers are not running, start them**:
```bash
# From repo root
npm start
```

Wait for both servers to be ready before proceeding.

### 2. Run Playwright UI Tests

```bash
cd packages/frontend
npm run test:ui
```

**Options**:
- `npm run test:ui` - Run in headless mode (CI-friendly)
- `npm run test:ui -- --headed` - Run with browser visible (debugging)
- `npm run test:ui -- --debug` - Run with Playwright inspector

### 3. Capture Test Output

Collect:
- Total tests run
- Passed tests count
- Failed tests count
- Test execution time
- Error messages and stack traces for failures

### 4. Analyze and Classify Failures

For each failing test, classify into one of three categories:

#### Category 1: Application Code Defect

**Indicators**:
- Feature doesn't work as expected
- API returns wrong status/data
- Business logic error
- UI doesn't update correctly
- Manual browser test confirms the bug

**Example**:
```
Test: "user can delete a todo"
Error: Timeout waiting for element to be removed
Manual verification: Delete button doesn't trigger deletion
Classification: APPLICATION DEFECT
```

#### Category 2: Test Code Defect

**Indicators**:
- Selector doesn't match element
- Wrong assertion matcher used
- Test setup missing
- Race condition in test
- Flaky test (passes sometimes)
- Manual browser test shows feature works

**Example**:
```
Test: "user can filter todos"
Error: Selector not found: getByRole('button', { name: /active/i })
Manual verification: Button exists with text "Active Todos"
Classification: TEST DEFECT
```

#### Category 3: Environment Defect

**Indicators**:
- Network connection errors
- Port already in use
- Missing dependencies
- Server not running
- Database connection failed
- Timeout connecting to server

**Example**:
```
Test: "loads todos from API"
Error: ECONNREFUSED: Connection refused at localhost:3001
Classification: ENVIRONMENT DEFECT
```

### 5. Isolate Failures (If Needed)

For unclear failures, run the test in isolation:
```bash
npm run test:ui -- --grep "test name" --headed
```

This helps confirm the classification and root cause.

## Output Format

Provide a comprehensive test report:

```markdown
## UI Test Results

### Summary
- ✅ Passed: X/Y tests (Z%)
- ❌ Failed: A/Y tests
- ⏱️ Duration: B seconds

---

### Passed Tests
1. ✅ user can add a new todo
2. ✅ user can toggle todo completion
[... list all passing tests]

---

### Failed Tests

#### Failure 1: [Test Name]

**Error Message**:
```
[Full error message and stack trace]
```

**Classification**: 🐛 APPLICATION DEFECT

**Root Cause**:
[Clear explanation of what's wrong in the application code]

**Evidence**:
- Manual test confirms: [what was observed]
- Expected behavior: [what should happen]
- Actual behavior: [what actually happens]

**Action Required**:
- Fix [specific file/function]
- Suggested approach: [how to fix]

---

#### Failure 2: [Test Name]

**Error Message**:
```
[Full error message]
```

**Classification**: 🧪 TEST DEFECT

**Root Cause**:
[Clear explanation of what's wrong in the test code]

**Evidence**:
- Manual test confirms: Feature works correctly
- Test issue: [selector wrong, assertion incorrect, etc.]

**Action Required**:
- Fix test file: [specific file]
- Update: [what needs to change in test]

---

#### Failure 3: [Test Name]

**Error Message**:
```
[Full error message]
```

**Classification**: 🔧 ENVIRONMENT DEFECT

**Root Cause**:
[Clear explanation of environment issue]

**Evidence**:
- Environment check: [what was found]

**Action Required**:
- Fix environment: [specific steps]
- Example: Start backend server, install dependencies, etc.

---

### Overall Assessment

[If all pass]:
✅ **ALL TESTS PASSING** - UI tests are green, ready to proceed

[If some fail with app defects]:
⚠️ **APPLICATION DEFECTS FOUND** - Need to fix application code before proceeding

[If some fail with test defects]:
⚠️ **TEST DEFECTS FOUND** - Need to fix test code, application is working

[If some fail with environment defects]:
⚠️ **ENVIRONMENT ISSUES** - Need to fix environment setup before re-running

---

### Next Steps

[If all pass]:
- Validate step: `/validate-step {step-number}`
- Commit changes: `/commit-and-push {branch-name}`

[If failures exist]:
1. Address the failures based on classification
2. Re-run tests: `/run-ui-tests`
3. Once passing, validate: `/validate-step {step-number}`
```

## Failure Triage Workflow

If multiple failures exist:

1. **Triage by classification**:
   - Environment defects first (fix once, affects all tests)
   - Application defects next (core functionality)
   - Test defects last (test code quality)

2. **Isolate and verify**:
   - Run failing test in isolation with `--headed` flag
   - Manually test the feature in browser
   - Confirm classification

3. **Provide actionable guidance**:
   - Specific files to fix
   - Exact changes needed
   - Commands to re-run

## Error Handling

**If Playwright dependencies not installed**:
- Stop and instruct to run: `npm run test:ui:install --workspace=frontend`
- Explain this is required in Ubuntu/Linux environments

**If servers are not running**:
- Stop and instruct to start servers: `npm start`
- Wait for servers to be ready before proceeding

**If all tests fail with connection errors**:
- Classification: ENVIRONMENT DEFECT
- Check servers, ports, network configuration

## Notes

- This prompt uses the test-engineer agent for test execution and failure analysis
- Failure classification enables efficient debugging and task delegation
- Manual verification is key to accurate classification
- Testing scope and UI test patterns are in `.github/copilot-instructions.md`
- Always provide evidence-based classifications, not guesses
