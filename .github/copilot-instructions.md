# Copilot Instructions for TODO Application

## Project Context

This is a full-stack TODO application with a React frontend and Express backend. Development follows an iterative, feedback-driven approach with emphasis on quality and testability.

**Current Phase**: Backend stabilization and frontend feature completion

**Tech Stack**:
- Backend: Node.js with Express
- Frontend: React
- Testing: Jest, Supertest, React Testing Library, Playwright

## Documentation References

Consult these documents to understand project architecture and standards:

- [docs/project-overview.md](../docs/project-overview.md) - Architecture, tech stack, and project structure
- [docs/testing-guidelines.md](../docs/testing-guidelines.md) - Test patterns and standards
- [docs/workflow-patterns.md](../docs/workflow-patterns.md) - Development workflow guidance

## Development Principles

Follow these core principles in all development work:

1. **Test-Driven Development**: Write tests first, then implement code to pass them (RED-GREEN-REFACTOR)
2. **Incremental Changes**: Make small, focused modifications that are easy to test and review
3. **Systematic Debugging**: Use test failures as guides to identify and fix issues
4. **Validation Before Commit**: Ensure all tests pass and no lint errors exist before committing

## Testing Scope

This project uses multiple testing layers for comprehensive quality assurance:

### Testing Tools
- **Backend**: Jest + Supertest for API endpoint testing
- **Frontend**: React Testing Library for component unit and integration tests
- **UI Testing**: Playwright for critical user journey automation
- **Manual Testing**: Browser-based exploratory validation and visual checks

### Why Multiple Testing Layers?
Combine fast feedback from unit/integration tests with end-to-end quality confidence from UI tests.

### Testing Approach by Context

**Backend API Changes**:
- Write Jest tests FIRST (RED phase)
- Run tests to see them fail
- Implement code to pass tests (GREEN phase)
- Refactor for quality (REFACTOR phase)

**Frontend Component Features**:
- Write React Testing Library tests FIRST for component behavior (RED phase)
- Run tests to see them fail
- Implement component code to pass tests (GREEN phase)
- Refactor for quality (REFACTOR phase)
- Follow with manual browser testing for full UI flows and visual validation

**This is true TDD**: Test first, then code to pass the test.

## Workflow Patterns

### 1. TDD Workflow
1. Write or fix tests first
2. Run tests and observe failure (RED)
3. Implement minimal code to pass tests (GREEN)
4. Refactor for quality while keeping tests passing (REFACTOR)
5. Verify all tests pass

### 2. Code Quality Workflow
1. Run lint command to identify issues
2. Categorize issues by type and severity
3. Fix issues systematically (one category at a time)
4. Re-validate with lint after fixes
5. Ensure no new issues introduced

### 3. Integration Workflow
1. Identify integration issue or missing connection
2. Debug to understand root cause
3. Write or update tests to cover the issue
4. Implement fix
5. Verify end-to-end functionality

### 4. UI Testing Workflow
1. Define critical user journeys
2. Create Playwright UI tests for those journeys
3. Run tests to establish baseline
4. Debug any failures (isolate cause: app bug, test bug, or environment)
5. Validate test coverage and stability

## Agent Usage

Use specialized agents for specific workflow needs:

### `tdd-developer` Agent
**Use for**: Implementation work and unit/integration TDD cycles
- Writing backend API endpoints with Jest tests
- Creating frontend components with React Testing Library tests
- Following RED-GREEN-REFACTOR cycle
- **Note**: Do NOT create or run Playwright UI tests in this mode

### `code-reviewer` Agent
**Use for**: Code quality improvements
- Addressing ESLint errors
- Fixing code style issues
- Improving code maintainability
- Reviewing code for best practices

### `test-engineer` Agent
**Use for**: End-to-end UI testing
- Authoring Playwright UI tests
- Running UI test suites
- Triaging UI test failures
- Performing test isolation checks
- **Owns all Playwright-related work**

## Memory System

Track development discoveries and patterns to improve AI assistance:

- **Persistent Memory**: This file (`.github/copilot-instructions.md`) contains foundational principles and workflows
- **Working Memory**: `.github/memory/` directory contains discoveries and patterns
- **Active Development**: Take notes in `.github/memory/scratch/working-notes.md` (not committed)
- **Session Complete**: Summarize key findings into `.github/memory/session-notes.md` (committed)
- **Pattern Discovery**: Document recurring code patterns in `.github/memory/patterns-discovered.md` (committed)
- **AI Context**: Reference these files when providing context-aware suggestions

For detailed guidance on using the memory system, see [.github/memory/README.md](memory/README.md).

## Workflow Utilities

Use GitHub CLI commands for workflow automation (available in all agent modes):

### Issue Management Commands
```bash
# List all open issues
gh issue list --state open

# View specific issue details
gh issue view <issue-number>

# View issue with all comments
gh issue view <issue-number> --comments
```

### Exercise Workflow
- The main exercise issue will have "Exercise:" in the title
- Exercise steps are posted as comments on the main issue
- Use these commands when `/execute-step` or `/validate-step` prompts are invoked

## Git Workflow

### Conventional Commits
Use conventional commit format for clear, semantic commit messages:

- `feat:` - New feature
- `fix:` - Bug fix
- `chore:` - Maintenance tasks (dependencies, config)
- `docs:` - Documentation changes
- `test:` - Test additions or modifications
- `refactor:` - Code refactoring without feature changes
- `style:` - Code style/formatting changes

**Examples**:
```bash
git commit -m "feat: add delete button to todo items"
git commit -m "fix: resolve duplicate todo creation issue"
git commit -m "test: add integration tests for todo API"
```

### Branch Strategy
- **Feature branches**: `feature/<descriptive-name>`
- **Bug fixes**: `fix/<issue-description>`
- **Main branch**: `main` (protected, requires PR)

### Commit Workflow
1. Stage all changes: `git add .`
2. Commit with conventional format: `git commit -m "type: description"`
3. Push to correct branch: `git push origin <branch-name>`
4. Create PR when feature is complete

---

**Remember**: When in doubt, refer to the documentation in `docs/` and follow TDD principles. Write tests first, make them pass, then refactor.
