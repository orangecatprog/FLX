# Contributing to FLX

Thank you for your interest in contributing to FLX!

This guide explains how to set up the project, make changes, and submit contributions.

## Development Setup

### Requirements

- Bun
- Git
- TypeScript knowledge

### Installation

Clone the repository:

```bash
git clone https://github.com/orangecatprog/flx.git
cd flx
```

Install dependencies:

```bash
bun install
```

---

## Development Commands

Run the linter:

```bash
bun lint
```

Format the code:

```bash
bun format
```

Run tests:

```bash
bun test
```

Build the project:

```bash
bun run build
```

---

## Branches

Create a branch for your changes:

```bash
git checkout -b feat/my-feature
```

Recommended branch names:

- `feat/` - New features
- `fix/` - Bug fixes
- `docs/` - Documentation
- `refactor/` - Code improvements
- `test/` - Tests

---

## Commits

FLX uses Conventional Commits.

Examples:

```text
feat(parser): add yaml parser
fix(cli): handle invalid arguments
docs(readme): improve installation guide
test(core): add executor tests
```

Use:

```bash
bun run commit
```

to create commits interactively.

---

## Pull Requests

Before opening a Pull Request:

- Make sure tests pass.
- Run the linter.
- Format your code.
- Add tests for new functionality.
- Keep changes focused.

Pull Requests should include:

- A clear description.
- The reason for the change.
- Testing information.

---

## Code Style

FLX follows these rules:

- TypeScript strict mode.
- No unnecessary `any`.
- Prefer explicit types.
- Keep modules small.
- Add tests for business logic.

For detailed architecture information, see [docs/architecture.md](docs/architecture.md).

---

## Questions

If you have questions, open a GitHub Discussion or Issue.
