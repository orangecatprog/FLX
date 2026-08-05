import { describe, expect, it, vi } from "vitest";

import { RunFlow } from "./RunFlow";

import type { Parser } from "../../contracts/Parser";
import type { Runner } from "../../contracts/Runner";
import type { Flow } from "../../domain/flow";

describe("RunFlow", () => {
    it("should parse and run a flow", async () => {
        const flow: Flow = {
            name: "test",

            triggers: {},

            tasks: {},
        };

        const parser: Parser = {
            parse: vi.fn().mockReturnValue(flow),
        };

        const runner: Runner = {
            run: vi.fn().mockResolvedValue(undefined),
        };

        const useCase = new RunFlow(parser, runner);

        await useCase.execute("name: test");

        expect(parser.parse).toHaveBeenCalledWith("name: test");

        expect(runner.run).toHaveBeenCalledWith(flow);
    });

    it("should propagate parser errors", async () => {
        const parser: Parser = {
            parse: vi.fn().mockImplementation(() => {
                throw new Error("Invalid YAML");
            }),
        };

        const runner: Runner = {
            run: vi.fn(),
        };

        const useCase = new RunFlow(parser, runner);

        await expect(useCase.execute("invalid")).rejects.toThrow("Invalid YAML");

        expect(runner.run).not.toHaveBeenCalled();
    });

    it("should propagate runner errors", async () => {
        const flow: Flow = {
            name: "test",
            triggers: {},
            tasks: {},
        };

        const parser: Parser = {
            parse: vi.fn().mockReturnValue(flow),
        };

        const runner: Runner = {
            run: vi.fn().mockRejectedValue(new Error("Execution failed")),
        };

        const useCase = new RunFlow(parser, runner);

        await expect(useCase.execute("yaml")).rejects.toThrow("Execution failed");
    });
});
