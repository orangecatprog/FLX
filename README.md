# FLX

> A fast and extensible automation flow engine.

![CI](https://github.com/orangecatprog/flx/actions/workflows/ci.yml/badge.svg?branch=main)
![CodeQL](https://github.com/orangecatprog/flx/actions/workflows/codeql.yml/badge.svg)
![License](https://img.shields.io/github/license/orangecatprog/flx)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)

## What is FLX?

> Pronounced "flex".

FLX is a fast and extensible automation flow engine.
It's designed to be easy to use, with a basic syntax similar to GitHub Workflows.
You can automate your common tasks with FLX without long scripts.

## Features

- YAML-based flow definitions
- Simple syntax inspired by GitHub Workflows
- Extensible step types
- Fast execution with Bun runtime
- Type-safe with TypeScript

## Installation

```bash
# Using Bun
bun install -g flx

# Using npm
npm install -g flx
```

## Usage

Create a flow file `my-flow.yml`:

```yaml
name: My Flow
on: manual

steps:
    - name: Say hello
      run: echo "Hello from FLX!"

    - name: Run tests
      run: bun test
```

Run the flow:

```bash
flx run my-flow.yml
```

## Development

### Prerequisites

- [Bun](https://bun.sh) runtime
- Git

### Setup

```bash
git clone https://github.com/orangecatprog/flx.git
cd flx
bun install
```

### Commands

```bash
bun install          # Install dependencies
bun test             # Run tests
bun lint             # Run linter
bun format           # Format code
bun run build        # Build for distribution
bun run typecheck    # Type check
```

### Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## Architecture

FLX follows Clean Architecture with DDD principles.
See [docs/architecture.md](docs/architecture.md) for details.

## Roadmap

See [docs/roadmap.md](docs/roadmap.md) for the project roadmap.

## License

[MIT](LICENSE)
