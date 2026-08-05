# Development Memory System

## Purpose

This memory system tracks patterns, decisions, and lessons learned during development. It helps the AI assistant provide context-aware suggestions based on your project's history and accumulated knowledge.

## Two Types of Memory

### Persistent Memory
**Location**: `.github/copilot-instructions.md`

Contains foundational principles and workflows that define how development should be approached:
- Development principles (TDD, incremental changes)
- Testing strategies and patterns
- Workflow guidelines
- Agent usage patterns
- Git conventions

These are **stable, long-term guidelines** that rarely change.

### Working Memory
**Location**: `.github/memory/` directory

Contains discoveries, patterns, and decisions that emerge during development:
- Session summaries (what was accomplished)
- Code patterns discovered (how we solve recurring problems)
- Active session notes (current work in progress)

These are **evolving, context-specific learnings** that grow over time.

## Directory Structure

```
.github/memory/
├── README.md                    # This file - explains the system
├── session-notes.md             # Historical summaries (COMMITTED)
├── patterns-discovered.md       # Accumulated patterns (COMMITTED)
└── scratch/
    ├── .gitignore              # Ignores all scratch files
    └── working-notes.md        # Active session work (NOT COMMITTED)
```

## File Purposes

### `session-notes.md` (Committed)
**Purpose**: Document completed sessions for future reference

- Contains summaries of past development sessions
- Organized by date and session name
- Records what was accomplished, key findings, and outcomes
- **When to update**: At the END of a development session
- **Committed to git**: Yes - provides historical context for the team

### `patterns-discovered.md` (Committed)
**Purpose**: Document recurring code patterns and solutions

- Catalog of patterns discovered during development
- Includes context, problem, solution, and examples
- References specific files where patterns are used
- **When to update**: When you discover a new pattern or solution approach
- **Committed to git**: Yes - shared knowledge for the team

### `scratch/working-notes.md` (NOT Committed)
**Purpose**: Active session work-in-progress notes

- Temporary notes for the current development session
- Track current task, approach, findings, decisions, and blockers
- Raw, unfiltered notes that help maintain context during work
- **When to update**: Throughout active development
- **Committed to git**: No - ephemeral working memory
- **At session end**: Extract key findings into `session-notes.md` and `patterns-discovered.md`

## When to Use Each File

### During TDD Workflow

**Active Development** (use `scratch/working-notes.md`):
- Note which tests you're writing (RED phase)
- Track implementation decisions (GREEN phase)
- Document refactoring choices (REFACTOR phase)
- Record test failures and debugging discoveries

**Session Complete** (update `session-notes.md`):
- Summarize what features were implemented
- Document key testing insights
- Record any TDD process improvements

**Pattern Emerges** (update `patterns-discovered.md`):
- Document test setup patterns that work well
- Capture reusable test helper patterns
- Record component testing strategies

### During Linting Workflow

**Active Development** (use `scratch/working-notes.md`):
- List categories of lint errors found
- Track which errors are fixed
- Note any configuration changes needed

**Session Complete** (update `session-notes.md`):
- Summarize code quality improvements made
- Document any lint rule changes and why

**Pattern Emerges** (update `patterns-discovered.md`):
- Document common lint error fixes
- Capture code style patterns that avoid errors

### During Debugging Workflow

**Active Development** (use `scratch/working-notes.md`):
- Track symptoms and hypotheses
- Document debugging steps taken
- Record what worked and what didn't
- Note root causes discovered

**Session Complete** (update `session-notes.md`):
- Summarize bugs fixed and solutions
- Document any system behavior insights

**Pattern Emerges** (update `patterns-discovered.md`):
- Document debugging techniques that work
- Capture common bug patterns and fixes
- Record system behavior patterns

## How AI Uses This System

The AI assistant reads these memory files to:

1. **Apply Learned Patterns**: When you ask for help, AI checks `patterns-discovered.md` for relevant patterns before suggesting solutions
2. **Maintain Context**: AI reviews `session-notes.md` to understand project history and evolution
3. **Continue Work**: AI reads `scratch/working-notes.md` to understand current session context
4. **Avoid Repeated Mistakes**: AI applies lessons from past sessions to prevent recurring issues
5. **Suggest Consistent Solutions**: AI uses documented patterns to maintain consistency across the codebase

## Workflow Example

### Starting a Session
1. Open `scratch/working-notes.md`
2. Fill in "Current Task" section
3. Note initial approach

### During Development
1. Update `scratch/working-notes.md` with findings as you work
2. Document decisions and why they were made
3. Track blockers and solutions

### Ending a Session
1. Review `scratch/working-notes.md`
2. Extract key accomplishments → add to `session-notes.md`
3. Extract new patterns → add to `patterns-discovered.md`
4. Clear or archive `scratch/working-notes.md` for next session

## Best Practices

- **Be specific**: Document actual code examples, not abstract concepts
- **Reference files**: Always link to specific files and line numbers
- **Date everything**: Include dates in session notes for historical context
- **Keep it actionable**: Focus on learnings that inform future decisions
- **Update regularly**: Don't wait until the end of a long session - update as you go
- **Extract patterns**: When you solve something twice, document it as a pattern

## Benefits

- **Faster onboarding**: New team members can read session notes to understand project evolution
- **Consistent solutions**: Documented patterns ensure consistency across the codebase
- **Reduced context switching**: Working notes help you resume work after interruptions
- **Better AI assistance**: AI provides more relevant suggestions based on your specific patterns
- **Knowledge retention**: Capture insights that might otherwise be lost

---

**Remember**: The memory system is only as valuable as the information you put into it. Make it a habit to document as you work!
