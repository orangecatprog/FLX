import { describe, expect, it, vi } from "vitest";

import { DefaultRunner } from "./DefaultRunner";

import { StepAction } from "../../../core/domain/flow/task/step";
import type { Flow } from "../../../core/domain/flow";

describe("DefaultRunner", () => {
    const runner = new DefaultRunner();

    it("should execute all tasks and steps", async () => {
        const log = vi.spyOn(console, "log").mockImplementation(() => {});

        const flow: Flow = {
            name: "test-flow",

            triggers: {},

            tasks: {
                build: {
                    steps: [
                        {
                            action: StepAction.PRINT,
                            payload: "Hello",
                            with: {},
                        },
                        {
                            action: StepAction.RUN,
                            payload: "echo World",
                            with: {},
                        },
                    ],
                },
            },
        };

        await runner.run(flow);

        expect(log).toHaveBeenCalledWith("Hello");
        expect(log).toHaveBeenCalledWith("World");

        log.mockRestore();
    });

    it("should execute tasks in order", async () => {
        const log = vi.spyOn(console, "log").mockImplementation(() => {});

        const flow: Flow = {
            name: "order-test",

            triggers: {},

            tasks: {
                first: {
                    steps: [
                        {
                            action: StepAction.PRINT,
                            payload: "first",
                            with: {},
                        },
                    ],
                },

                second: {
                    steps: [
                        {
                            action: StepAction.PRINT,
                            payload: "second",
                            with: {},
                        },
                    ],
                },
            },
        };

        await runner.run(flow);

        expect(log.mock.calls).toEqual([["first"], ["second"]]);

        log.mockRestore();
    });

    it("should throw when command fails", async () => {
        const flow: Flow = {
            name: "failure",

            triggers: {},

            tasks: {
                test: {
                    steps: [
                        {
                            action: StepAction.RUN,
                            payload: "command_that_does_not_exist",
                            with: {},
                        },
                    ],
                },
            },
        };

        await expect(runner.run(flow)).rejects.toThrow("Command failed");
    });
});
