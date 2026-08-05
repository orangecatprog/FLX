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

---

## Features

- YAML-based flow definitions.
- Simple syntax inspired by GitHub Workflows.
- Extensible step types.
- Flows, jobs, steps, and triggers.
- Fast execution.
- Type-safe with TypeScript.

## Why FLX?

FLX is designed to be easy to use, with a basic syntax similar to GitHub Workflows.
You can automate your common tasks with FLX without long scripts.
Long tasks you repeat often can be automated with FLX, and you can automate
long tasks you don't repeat often with GitHub Actions.

## Installation

Requires [Node.js](https://nodejs.org/) >= 20.

```sh
npm install -g flx-flow
```

## Usage

Create a flow file and run it:

```sh
flx run path/to/flow.yml
```

### Example flow

```yaml
name: Flow Example

triggers:
    manual:
        with: {}

tasks:
    start:
        steps:
            - print: Hello from FLX!

            - run: bun run test
```

### Step actions

| Action  | Description                       |
| ------- | --------------------------------- |
| `run`   | Execute the command in a shell.   |
| `print` | Print the message to the console. |
| `ask`   | Ask the value for a named input.  |

## Development

```sh
bun install
bun run dev -- run path/to/flow.yml
bun test
```
