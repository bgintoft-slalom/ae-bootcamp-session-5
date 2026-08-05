---
description: "Analyze changes, generate commit message, and push to feature branch"
tools: ["read", "execute", "todo"]
---

# Commit and Push Changes

Analyze all changes, generate a conventional commit message, and push to a feature branch.

## Input

**Branch Name** (REQUIRED): ${input:branch-name:Enter feature branch name (e.g., feature/add-delete-button)}

## Prerequisites

Before committing, ensure:
- All tests pass (backend + frontend unit/integration tests)
- If the current step requires UI workflow: UI tests have passed (run `/run-ui-tests` first)
- No lint errors remain (run lint if needed)

## Workflow

### 1. Check for UI Test Requirement

If the current step includes UI test requirements:
- Verify that `npm run test:ui` has been run successfully OR
- Require that `/run-ui-tests` prompt was executed in the current chat
- Do not proceed if UI tests are required but not verified

### 2. Analyze Changes

Run: `git status` and `git diff` to see all changes

Review:
- Files added/modified/deleted
- Nature of changes (features, fixes, tests, docs, etc.)
- Scope of the commit

### 3. Generate Conventional Commit Message

Use the conventional commit format from the project Git Workflow:

**Format**: `type: description`

**Types**:
- `feat:` - New feature
- `fix:` - Bug fix
- `test:` - Test additions or modifications
- `chore:` - Maintenance tasks (dependencies, config)
- `docs:` - Documentation changes
- `refactor:` - Code refactoring without feature changes
- `style:` - Code style/formatting changes

**Examples**:
```bash
feat: add delete button to todo items
fix: resolve duplicate todo creation issue
test: add integration tests for todo API
chore: update dependencies
```

Generate a clear, descriptive commit message based on the changes analyzed.

### 4. Branch Management

**If branch does NOT exist**:
```bash
git checkout -b ${input:branch-name}
```

**If branch exists**:
```bash
git checkout ${input:branch-name}
```

**IMPORTANT**: 
- ❌ NEVER commit to `main` branch
- ❌ NEVER commit to any branch other than the user-provided branch name
- ✅ ONLY use the branch name provided by the user

### 5. Stage All Changes

```bash
git add .
```

### 6. Commit with Generated Message

```bash
git commit -m "<generated-conventional-commit-message>"
```

### 7. Push to Remote

```bash
git push origin ${input:branch-name}
```

If this is the first push for a new branch:
```bash
git push -u origin ${input:branch-name}
```

## Output Format

Provide a clear summary:
```markdown
## Commit and Push Complete

### Branch
- ✅ Working on: ${input:branch-name}

### Commit Message
```
<commit-type>: <description>
```

### Files Changed
- X files modified
- Y files added
- Z files deleted

### Pushed to Remote
- ✅ Pushed to origin/${input:branch-name}

### Next Steps
- Create a Pull Request: `gh pr create --base main --head ${input:branch-name}`
- Or continue working on the next step: `/execute-step`
```

## Error Handling

If branch name is not provided:
- Stop and ask the user for a branch name
- Explain the branch naming convention: `feature/<descriptive-name>`

If on `main` branch:
- Stop and refuse to commit
- Instruct user to provide a feature branch name

If there are no changes to commit:
- Report that working directory is clean
- No commit needed

## Notes

- This prompt follows Git workflow from `.github/copilot-instructions.md`
- Conventional commit format ensures clear, semantic commit history
- Feature branches keep `main` protected and enable PR workflow
