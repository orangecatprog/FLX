# AGENTS.md

This document provides instructions for AI coding agents working on the FLX repository.

## Project Overview

FLX is a fast, extensible automation flow engine written in TypeScript and powered by Bun.

The project focuses on simplicity, maintainability, performance, and developer experience.

## Tech Stack

- TypeScript
- Bun
- Vitest
- ESLint
- Prettier
- GitHub Actions

## Project Goals

- Keep the codebase simple.
- Prefer readability over cleverness.
- Design for extensibility.
- Minimize dependencies.
- Write deterministic code.

## Development Principles

- Follow SOLID principles where appropriate.
- Prefer composition over inheritance.
- Avoid premature optimization.
- Keep functions small and focused.
- Favor immutable data when practical.
- Use Screaming Architecture.
- Implement DDD (Domain-Driven Design) and Clean Architecture.
- Use the Dependency Inversion Principle.
- Don't modify code that actually works if it has a abstraction you can use.

## Code Style

- Use strict TypeScript.
- Avoid `any`.
- Prefer explicit types on public APIs.
- Use ES Modules.
- Keep imports organized.
- Follow ESLint and Prettier rules.

## Testing

Every new feature should include tests.

Run before submitting changes:

```bash
bun lint
bun test
```

## Commits

This repository follows Conventional Commits.

Examples:

```text
feat(parser): add yaml parser
fix(cli): improve error handling
docs(readme): update installation guide
```

## Pull Requests

Before creating a Pull Request:

- Ensure all tests pass.
- Run the linter.
- Keep changes focused.
- Avoid unrelated refactors.
- Update documentation when necessary.

## Dependencies

Before introducing a new dependency:

- Prefer the standard library.
- Consider Bun built-in APIs first.
- Keep the dependency tree small.
- Justify why the dependency is required.

## Architecture

Business logic should remain independent of:

- CLI
- File system
- External services
- Runtime implementation

Keep modules loosely coupled.

## Documentation

Whenever a public API changes:

- Update README if needed.
- Update examples.
- Update documentation comments.

## AI Agent Guidelines

When making changes:

1. Understand the existing architecture first.
2. Do not introduce unnecessary abstractions.
3. Preserve backwards compatibility whenever possible.
4. Do not remove features unless explicitly requested.
5. Prefer improving existing code over rewriting it.
6. Explain significant architectural decisions in Pull Requests.

The primary objective is to keep FLX maintainable, predictable, and easy to extend.
