import { describe, expect, it, vi } from "vitest";

import { Cli } from "./cli";

import type { RunFlow } from "../../../core/application/use-cases/RunFlow";

vi.mock("node:fs/promises", () => ({
    readFile: vi.fn().mockResolvedValue("name: test"),
}));

describe("Cli", () => {
    it("should execute run command", async () => {
        const runFlow: RunFlow = {
            execute: vi.fn().mockResolvedValue(undefined),
        } as unknown as RunFlow;

        const cli = new Cli(runFlow);

        await cli.run(["run", "flow.yml"]);

        expect(runFlow.execute).toHaveBeenCalledWith("name: test");
    });

    it("should throw when command is unknown", async () => {
        const runFlow: RunFlow = {
            execute: vi.fn(),
        } as unknown as RunFlow;

        const cli = new Cli(runFlow);

        await expect(cli.run(["unknown"])).rejects.toThrow("Unknown command 'unknown'.");
    });

    it("should throw when file is missing", async () => {
        const runFlow: RunFlow = {
            execute: vi.fn(),
        } as unknown as RunFlow;

        const cli = new Cli(runFlow);

        await expect(cli.run(["run"])).rejects.toThrow("Flow file is required.");
    });
});
