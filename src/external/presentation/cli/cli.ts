import { readFile } from "node:fs/promises";

import type { RunFlow } from "../../../core/application/use-cases/RunFlow";

export class Cli {
    public constructor(private readonly runFlow: RunFlow) {}

    public async run(args: string[]): Promise<void> {
        const [command, file] = args;

        switch (command) {
            case "run":
                await this.runCommand(file);
                return;

            default:
                throw new Error(`Unknown command '${command}'.`);
        }
    }

    private async runCommand(file?: string): Promise<void> {
        if (!file) {
            throw new Error("Flow file is required.");
        }

        const content = await readFile(file, "utf8");

        await this.runFlow.execute(content);
    }
}
