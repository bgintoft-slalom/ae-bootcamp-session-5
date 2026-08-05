---
description: "Create UI tests for critical user journeys using Playwright with Page Object Model"
agent: "test-engineer"
tools: ["search", "read", "edit", "execute", "todo"]
---

# Create UI Tests for Critical Journeys

Create Playwright UI tests for critical user journeys using Page Object Model patterns.

## Input

**Journeys** (optional): ${input:journeys:Enter journeys to test (or leave blank for default set)}

Default journeys if not specified:
- Create todo
- Edit todo
- Toggle todo completion
- Delete todo
- Error state handling (at least 1 error-path test)

## Hard Limit: Maximum 5 Tests

**CRITICAL CONSTRAINT**: Create a maximum of 5 Playwright test cases in this run.

**Target**: 3-5 total test cases
- Include at least 1 error-path test within the 3-5 total
- If more than 5 candidate scenarios exist, select the 5 highest-risk scenarios
- List deferred scenarios instead of creating additional tests

**Before finishing**:
- Count all created/updated test cases (`test(...)` or `it(...)` blocks)
- If count > 5, reduce to exactly 5 highest-priority scenarios
- Do not claim "small scope" if final count exceeds 5

## Workflow

### 1. Analyze Required Journeys

Determine which journeys need UI test coverage:
- If user specified journeys, use those
- Otherwise, use the default set (create, edit, toggle, delete, error states)
- Prioritize the top 5 highest-risk scenarios if there are more than 5 candidates

### 2. Check Existing Tests

Search for existing UI tests:
```bash
find packages/frontend/tests/ui -name "*.spec.js"
```

Review existing test coverage to avoid duplication.

### 3. Create or Update Page Objects

**Location**: `packages/frontend/tests/ui/pages/`

**Page Object Pattern**:
- Define selectors once in the page object class
- Create methods for user interactions
- Use accessibility-first selectors (getByRole, getByLabel)
- Avoid brittle CSS selectors
- Use state-based waits, not arbitrary timeouts

**Example Structure**:
```javascript
// pages/TodoPage.js
export class TodoPage {
  constructor(page) {
    this.page = page;
    // Define selectors
    this.todoInput = page.getByRole('textbox', { name: /add todo/i });
    this.addButton = page.getByRole('button', { name: /add/i });
  }
  
  async goto() {
    await this.page.goto('http://localhost:3000');
    await this.page.waitForLoadState('networkidle');
  }
  
  async addTodo(text) {
    await this.todoInput.fill(text);
    await this.addButton.click();
    await this.page.waitForSelector(`text=${text}`);
  }
  
  // More interaction methods...
}
```

### 4. Create Test Cases

**Location**: `packages/frontend/tests/ui/e2e.spec.js` (or new spec file)

**Test Structure**:
- Use Page Object Model - separate interactions from assertions
- Each test should be independent (no shared state)
- Use descriptive test names that explain user intent
- Focus tests on scenario assertions, not implementation details
- Keep tests deterministic (same input → same output)

**Selector Priority**:
1. Accessibility-first: `getByRole`, `getByLabelText`
2. User-visible: `getByText`, `getByPlaceholder`
3. Test IDs: `getByTestId` (last resort)
4. Avoid: CSS selectors (brittle)

**Example Test**:
```javascript
import { test, expect } from '@playwright/test';
import { TodoPage } from './pages/TodoPage';

test.describe('Todo Application', () => {
  let todoPage;
  
  test.beforeEach(async ({ page }) => {
    todoPage = new TodoPage(page);
    await todoPage.goto();
  });
  
  test('user can add a new todo', async () => {
    await todoPage.addTodo('Buy groceries');
    
    const todo = await todoPage.getTodoByText('Buy groceries');
    await expect(todo).toBeVisible();
  });
  
  // Maximum 4 more tests (5 total limit)
});
```

### 5. Ensure Test Isolation

Each test must be independent:
- Use `beforeEach` to set up fresh state
- Don't rely on previous test execution
- Clean up after tests if needed

### 6. Include Error Path Test

At least 1 of the 5 tests must cover error handling:
- API failure scenarios
- Validation errors
- Network errors
- Empty state handling

### 7. Verify Test Count

Before completing:
- Count all `test(...)` and `it(...)` blocks created/updated
- Ensure total ≤ 5
- If > 5, reduce to highest-priority 5 scenarios
- List any deferred scenarios in the output

## Output Format

Provide a summary of test creation:

```markdown
## UI Tests Created

### Test Count
- ✅ Created/updated: X test cases (limit: 5)
- ✅ Error-path tests: Y test case(s)

### Files Changed
- `packages/frontend/tests/ui/pages/TodoPage.js` - Page Object Model
- `packages/frontend/tests/ui/e2e.spec.js` - Test scenarios

### Scenarios Covered
1. ✅ Create todo - User can add a new todo item
2. ✅ Toggle todo - User can mark todo as complete
3. ✅ Delete todo - User can remove a todo item
4. ✅ Edit todo - User can update todo text
5. ✅ Error handling - User sees error message on API failure

### Deferred Scenarios (if any)
- Filter todos (not critical path)
- Persist data on reload (covered by integration tests)

### Selector Strategy Used
- Accessibility-first: getByRole, getByLabel
- State-based waits: waitForSelector, expect().toBeVisible()
- Page Object Model: Centralized selectors and interactions

### Next Steps
- Run UI tests: `/run-ui-tests`
- If tests pass, validate step: `/validate-step {step-number}`
```

## Best Practices Applied

✅ **Page Object Model**: Separated interactions from assertions
✅ **Stable Selectors**: Used accessibility-first approach
✅ **State-Based Waits**: No arbitrary timeouts
✅ **Test Isolation**: Independent test cases
✅ **Deterministic**: Predictable outcomes
✅ **Error Coverage**: Included error-path test(s)
✅ **Hard Limit**: Maximum 5 test cases

## Notes

- This prompt uses the test-engineer agent for UI test creation
- Page Object Model reduces duplication and improves maintainability
- Accessibility-first selectors improve test stability and align with inclusive design
- Testing guidelines are in `.github/copilot-instructions.md` and `docs/testing-guidelines.md`
- The 5-test limit ensures focused, high-value test coverage without excessive overhead
