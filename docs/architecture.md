# Architecture

This document describes the technical architecture of FLX for developers.

## Overview

FLX follows Clean Architecture with DDD principles. The codebase is organized into layers with strict dependency rules.

## Layers

```text
presentation/     CLI, API interfaces
       ↓
infrastructure/   I/O, external services, frameworks
       ↓
application/      Orchestration, use cases
       ↓
domain/           Business logic, entities, rules
```

### Domain Layer

The innermost layer. Contains business logic with zero external imports.

- Entities: Core business objects (Flow, Step, Trigger)
- Value Objects: Immutable domain values
- Rules: Business invariants and validation
- Interfaces: Ports for infrastructure

### Application Layer

Orchestrates domain logic. Contains use cases and application services.

- Use Cases: Single business operations
- Services: Orchestration logic
- DTOs: Data transfer between layers

### Infrastructure Layer

Implements interfaces defined in the domain. Contains I/O and external services.

- Parsers: YAML, JSON parsing
- Executors: Command execution
- Storage: File system, databases
- HTTP: External API calls

### Presentation Layer

User-facing interfaces.

- CLI: Command-line interface
- API: HTTP/REST endpoints (future)

## Dependency Rule

Dependencies point inward only. Domain never imports from infrastructure.

```text
domain ← application ← infrastructure ← presentation
```

Domain defines interfaces (ports). Infrastructure implements them (adapters).

## Module Structure

Each module owns a single domain:

```text
src/
  domain/
    flow/
      flow.ts           # Entity
      flow-rules.ts     # Business rules
      flow-types.ts     # Types and interfaces
  application/
    flow-executor.ts    # Use case
  infrastructure/
    yaml-parser.ts      # Adapter
  presentation/
    cli/
      index.ts          # Entry point
```

## Data Flow

1. Presentation receives input (CLI args, API request)
2. Application layer orchestrates the operation
3. Domain logic executes business rules
4. Infrastructure handles I/O operations
5. Response flows back through layers

## Testing Strategy

- Domain: Unit tests with fakes
- Application: Integration tests with mocked infrastructure
- Infrastructure: Integration tests with real I/O
- Presentation: E2E tests

## Configuration

- `tsconfig.json` - Strict TypeScript configuration
- `eslint.config.ts` - Linting rules
- `.prettierrc` - Formatting rules
- `vitest.config.ts` - Test configuration

## Build and Distribution

- Source: `src/`
- Output: `dist/` (generated, do not edit)
- Entry point: `src/index.ts`
