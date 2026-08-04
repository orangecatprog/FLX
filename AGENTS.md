# AGENTS: FLX

## Purpose

FLX is a fast and extensible automation flow engine. It uses a YAML syntax similar to GitHub Workflows to automate common tasks without long scripts.

## Tech Stack

- Language: TypeScript
- Runtime: Bun
- Testing: Vitest
- Linting and formatting: ESLint + Prettier
- CI: GitHub Actions

## Repository Structure

- `src/` - Source code. Each module owns a single domain.
- `docs/` - Architecture diagrams, design documents.
- `ai/` - Architecture rules for AI agents.
- `.github/` - CI workflows, PR templates, CODEOWNERS.

## Development Commands

- Install: `bun install`
- Lint: `bun lint`
- Lint fix: `bun lint:fix`
- Format: `bun format`
- Format check: `bun format:check`
- Test all: `bun test`
- Test single file: `bun test path/to/file.test.ts`
- Test coverage: `bun test:coverage`
- Build: `bun run build`
- Commit: `bun run commit` (interactive, enforces conventional commits)

## Architecture Rules

- **Screaming Architecture**: Business logic lives at the top level. The codebase should reveal its intent, not its frameworks.
- **Clean Architecture layers**: `domain` (business logic, zero external imports) → `application` (orchestration) → `infrastructure` (I/O, external services) → `presentation` (CLI, API).
- **Dependency rule**: Domain never imports from infrastructure. Dependencies point inward.
- **Dependency Injection**: Inject dependencies via interfaces. Never depend on concrete implementations in the domain.
- **Inversion of Control**: The domain defines what it needs; the outer layers provide it.

## Coding Conventions

- TypeScript strict mode. No unnecessary `any`.
- ES Modules only (`"type": "module"`).
- Naming: kebab-case folders, PascalCase files/classes/interfaces, camelCase variables/functions/methods.
- Use `import type` and `export type` for type-only imports/exports.
- Use barrels only for highly-related modules.
- Split modules into smaller ones. Keep files under ~300 lines.
- Respect the strict tsconfig: `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `verbatimModuleSyntax`.

## Testing

- Test file lives next to source: `foo.ts` → `foo.test.ts`.
- Use Fakes for abstractions.
- Use Mocks for dependencies.
- Run `bun test` before claiming done.

## Dependencies

- Prefer Bun built-in APIs over external packages.
- Keep the dependency tree small.
- Justify why a new dependency is required before adding it.

## Security Boundaries

- Never commit secrets, API keys or tokens.
- No force-push to main.

## Generated and Restricted Files

- `dist/` - Do not edit directly.

## Git Workflow

- Conventional Commits: `feat(scope): description`.
- Branch naming: `feat/`, `fix/`, `docs/`, `refactor/`, `test/`.
- Use `bun run commit` for interactive commits (enforced by commitlint + husky).
- Commits should be atomic and focused.

## Anti-patterns

- **Don't add abstractions prematurely.** Only introduce interfaces, factories, or patterns when there is a concrete second use case.
- **Don't refactor working code** unless there is an existing abstraction to adopt or a clear bug to fix.
- **Don't add dependencies** without checking if a Bun built-in or stdlib solution exists.
- **Don't use `any`.** Prefer `unknown` and narrow with type guards.
- **Don't skip tests.** Every new feature or bug fix must include tests.
- **Don't create large files.** If a file exceeds ~300 lines, split it.
- **Don't introduce frameworks** (Express, Nest, etc.) without explicit approval.
- **Don't modify `dist/`, lock files, or generated code** by hand.

## Completion Checklist

Before marking any task as completed:

1. Tests pass (`bun test`).
2. Linter passes (`bun lint`).
3. Formatter passes (`bun format:check`).
4. No unrelated refactors.
5. Documentation updated if public API changed.

## External References

For detailed architecture rules: @ai/architecture.md
For contributing guidelines: @CONTRIBUTING.md
For security policy: @SECURITY.md
