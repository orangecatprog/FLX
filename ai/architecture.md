# Architecture Rules for AI Agents

## Layer Structure

```text
presentation/     →  CLI, API interfaces
infrastructure/   →  I/O, external services, frameworks
application/      →  Orchestration, use cases
domain/           →  Business logic, entities, rules
```

## Dependency Rule (Critical)

Dependencies point inward ONLY. Domain NEVER imports from infrastructure.

```text
domain ← application ← infrastructure ← presentation
```

**Rule**: Domain defines interfaces. Infrastructure implements them.

## Module Structure

Each module owns a single domain. Files in `src/`:

```text
src/
  domain/          # Business logic, zero external imports
  application/     # Orchestration, use cases
  infrastructure/  # I/O, parsers, external services
  presentation/    # CLI, API interfaces
```

## When Adding Code

1. **Business logic** → `domain/`
2. **Orchestration** → `application/`
3. **I/O operations** → `infrastructure/`
4. **User interface** → `presentation/`

## When Modifying Code

1. Check which layer the code belongs to
2. Ensure dependencies only point inward
3. Domain interfaces must not depend on infrastructure
4. Use dependency injection for external dependencies

## Anti-patterns (Avoid)

- Domain importing from infrastructure
- Business logic in presentation layer
- Direct I/O in domain layer
- Concrete implementations in domain interfaces
- Circular dependencies between modules

## Testing Rules

- Domain tests: Use fakes, no real I/O
- Application tests: Mock infrastructure
- Infrastructure tests: Real I/O allowed
- Presentation tests: E2E with mocked dependencies

## File Naming

- Folders: `kebab-case`
- Files: `PascalCase` for classes/interfaces, `camelCase` for utilities
- Test files: `foo.test.ts` next to `foo.ts`

## Type Rules

- No `any` - use `unknown` and narrow
- Use `import type` for type-only imports
- Respect `noUncheckedIndexedAccess` - check array/object access
- Respect `exactOptionalPropertyTypes` - handle optional correctly
