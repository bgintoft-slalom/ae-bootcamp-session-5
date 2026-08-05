# Patterns Discovered

This file documents code patterns and solutions discovered during development. These patterns represent the project's accumulated knowledge about how to solve recurring problems consistently.

## How to Use This File

When you discover a pattern:
1. Add a new pattern entry below using the template
2. Include concrete code examples
3. Reference specific files where the pattern is used
4. Update the pattern as you learn more

---

## Pattern Template

```markdown
## Pattern: [Pattern Name]

**Context**: [When/where this pattern applies]

**Problem**: [What problem does this solve?]

**Solution**: [How to implement this pattern]

**Example**:
\```javascript
// Concrete code example
\```

**Related Files**:
- [file path](../path/to/file.js) - [description of usage]

**Notes**: [Additional insights or caveats]
```

---

## Pattern: Service Initialization with Empty Arrays vs Null

**Context**: When initializing service state or data stores in backend services and frontend components

**Problem**: Deciding whether to initialize collections as empty arrays `[]` or `null` can lead to inconsistency and unnecessary null checks throughout the codebase.

**Solution**: Use empty arrays `[]` for collection initialization instead of `null`. This provides:
- Consistent interface (always iterable)
- Fewer null checks required
- Clearer intent (empty collection vs absence of data)
- Safer default behavior with array methods

**Example**:
```javascript
// ✅ Good: Initialize with empty array
class TodoService {
  constructor() {
    this.todos = [];  // Safe to iterate immediately
  }
  
  getTodos() {
    return this.todos;  // No null check needed
  }
}

// ❌ Avoid: Initialize with null
class TodoService {
  constructor() {
    this.todos = null;  // Requires checks everywhere
  }
  
  getTodos() {
    return this.todos || [];  // Defensive null check required
  }
}
```

**Related Files**:
- `packages/backend/src/app.js` - Todo storage initialization
- `packages/frontend/src/App.js` - Todo state initialization

**Notes**: 
- Exception: Use `null` when you need to distinguish between "no data loaded yet" vs "loaded, but empty"
- For objects, consider empty object `{}` vs `null` using the same principle
- This pattern reduces cognitive load and prevents common null reference errors
