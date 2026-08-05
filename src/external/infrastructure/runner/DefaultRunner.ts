import { exec } from "node:child_process";
import { promisify } from "node:util";
import readline from "node:readline/promises";

import type { Runner } from "../../../core/contracts/Runner";
import type { Flow } from "../../../core/domain/flow";
import type { Task } from "../../../core/domain/flow/task";
import type { Step } from "../../../core/domain/flow/task/step";
import { StepAction } from "../../../core/domain/flow/task/step";

const execAsync = promisify(exec);

export class DefaultRunner implements Runner {
    public async run(flow: Flow): Promise<void> {
        for (const task of Object.values(flow.tasks)) {
            await this.runTask(task);
        }
    }

    private async runTask(task: Task): Promise<void> {
        for (const step of task.steps) {
            await this.runStep(step);
        }
    }

    private async runStep(step: Step): Promise<void> {
        switch (step.action) {
            case StepAction.RUN:
                await this.runCommand(step);
                return;

            case StepAction.ASK:
                await this.ask(step);
                return;

            case StepAction.PRINT:
                this.print(step);
                return;

            default:
                throw new Error(`Unsupported action '${step.action}'`);
        }
    }

    private async runCommand(step: Step): Promise<void> {
        try {
            const { stdout, stderr } = await execAsync(step.payload, {
                env: {
                    ...process.env,
                    ...step.with,
                },
            });

            if (stdout) {
                console.log(stdout.trim());
            }

            if (stderr) {
                console.error(stderr.trim());
            }
        } catch (error) {
            throw new Error(`Command failed: '${step.payload}'`, {
                cause: error,
            });
        }
    }

    private async ask(step: Step): Promise<void> {
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout,
        });

        try {
            const answer = await rl.question(`${step.payload}: `);

            console.log(answer);
        } finally {
            rl.close();
        }
    }

    private print(step: Step): void {
        console.log(step.payload);
    }
}
