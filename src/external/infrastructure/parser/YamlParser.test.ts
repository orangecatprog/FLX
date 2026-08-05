import { describe, expect, it } from "vitest";

import { YamlParser } from "./YamlParser";

import { StepAction } from "../../../core/domain/flow/task/step";

describe("YamlParser", () => {
    const parser = new YamlParser();

    describe("parse", () => {
        it("should parse a valid flow", () => {
            const yaml = `
name: example

triggers:
  manual:
    with:
      environment: test

tasks:
  build:
    steps:
      - run: bun install
      - print: Done
`;

            const result = parser.parse(yaml);

            expect(result).toEqual({
                name: "example",

                triggers: {
                    manual: {
                        name: "manual",
                        with: {
                            environment: "test",
                        },
                    },
                },

                tasks: {
                    build: {
                        steps: [
                            {
                                action: StepAction.RUN,
                                payload: "bun install",
                                with: {},
                            },
                            {
                                action: StepAction.PRINT,
                                payload: "Done",
                                with: {},
                            },
                        ],
                    },
                },
            });
        });

        it("should parse step with with options", () => {
            const yaml = `
name: example

tasks:
  build:
    steps:
      - run: bun test
        with:
          cwd: ./project
`;

            const result = parser.parse(yaml);

            expect(result.tasks.build?.steps[0]).toEqual({
                action: StepAction.RUN,
                payload: "bun test",
                with: {
                    cwd: "./project",
                },
            });
        });
    });

    describe("validation", () => {
        it("should throw when flow is not an object", () => {
            expect(() => parser.parse("- item")).toThrow("Flow must be an object.");
        });

        it("should throw when name is missing", () => {
            const yaml = `
tasks: {}
`;

            expect(() => parser.parse(yaml)).toThrow("Flow name must be a string.");
        });

        it("should throw when tasks is invalid", () => {
            const yaml = `
name: example

tasks: invalid
`;

            expect(() => parser.parse(yaml)).toThrow("Tasks must be an object.");
        });

        it("should throw when task steps is missing", () => {
            const yaml = `
name: example

tasks:
  build: {}
`;

            expect(() => parser.parse(yaml)).toThrow("Task 'build' steps must be an array.");
        });

        it("should throw when step has multiple actions", () => {
            const yaml = `
name: example

tasks:
  build:
    steps:
      - run: bun test
        print: hello
`;

            expect(() => parser.parse(yaml)).toThrow("A step must contain exactly one action.");
        });

        it("should throw when step action is unknown", () => {
            const yaml = `
name: example

tasks:
  build:
    steps:
      - unknown: value
`;

            expect(() => parser.parse(yaml)).toThrow("Unknown step action 'unknown'.");
        });

        it("should throw when step payload is not a string", () => {
            const yaml = `
name: example

tasks:
  build:
    steps:
      - run:
          command: test
`;

            expect(() => parser.parse(yaml)).toThrow("Step 'run' payload must be a string.");
        });

        it("should throw when with contains non-string values", () => {
            const yaml = `
name: example

tasks:
  build:
    steps:
      - run: bun test
        with:
          retries: 3
`;

            expect(() => parser.parse(yaml)).toThrow("'with.retries' must be a string.");
        });
    });
});
