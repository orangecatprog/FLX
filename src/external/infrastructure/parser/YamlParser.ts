import { parse } from "yaml";

import type { Parser } from "../../../core/contracts/Parser";
import type { Flow } from "../../../core/domain/flow";
import type { Task } from "../../../core/domain/flow/task";
import type { Step } from "../../../core/domain/flow/task/step";
import { StepAction } from "../../../core/domain/flow/task/step";
import type { Trigger } from "../../../core/domain/flow/trigger";

export class YamlParser implements Parser {
    public parse(data: string): Flow {
        return this.toFlow(parse(data));
    }

    private toFlow(raw: unknown): Flow {
        const flow = this.assertObject(raw, "Flow");

        return {
            name: this.parseName(flow),
            triggers: this.parseTriggers(flow),
            tasks: this.parseTasks(flow),
        };
    }

    private parseName(flow: Record<string, unknown>): string {
        if (typeof flow.name !== "string") {
            throw new Error("Flow name must be a string.");
        }

        return flow.name;
    }

    private parseTriggers(flow: Record<string, unknown>): Record<string, Trigger> {
        if (flow.triggers === undefined) {
            return {};
        }

        const triggers = this.assertObject(flow.triggers, "Triggers");

        return Object.fromEntries(Object.entries(triggers).map(([name, raw]) => [name, this.parseTrigger(name, raw)]));
    }

    private parseTrigger(name: string, raw: unknown): Trigger {
        const trigger = this.assertObject(raw, `Trigger '${name}'`);

        return {
            name,
            with: this.parseWith(trigger.with),
        };
    }

    private parseTasks(flow: Record<string, unknown>): Record<string, Task> {
        if (flow.tasks === undefined) {
            return {};
        }

        const tasks = this.assertObject(flow.tasks, "Tasks");

        return Object.fromEntries(Object.entries(tasks).map(([name, raw]) => [name, this.parseTask(name, raw)]));
    }

    private parseTask(name: string, raw: unknown): Task {
        const task = this.assertObject(raw, `Task '${name}'`);

        if (!Array.isArray(task.steps)) {
            throw new Error(`Task '${name}' steps must be an array.`);
        }

        return {
            steps: task.steps.map((step) => this.parseStep(step)),
        };
    }

    private parseStep(raw: unknown): Step {
        const step = this.assertObject(raw, "Step");

        const actionKeys = Object.keys(step).filter((key) => key !== "with");

        if (actionKeys.length !== 1) {
            throw new Error("A step must contain exactly one action.");
        }

        const action = actionKeys[0];

        if (action === undefined) {
            throw new Error("Step action is missing.");
        }

        const payload = step[action];

        if (typeof payload !== "string") {
            throw new Error(`Step '${action}' payload must be a string.`);
        }

        return {
            action: this.parseAction(action),
            payload,
            with: this.parseWith(step.with),
        };
    }

    private parseWith(raw: unknown): Record<string, string> {
        if (raw === undefined) {
            return {};
        }

        const withObject = this.assertObject(raw, "with");

        return Object.fromEntries(
            Object.entries(withObject).map(([key, value]) => {
                if (typeof value !== "string") {
                    throw new Error(`'with.${key}' must be a string.`);
                }

                return [key, value];
            }),
        );
    }

    private parseAction(action: string): StepAction {
        switch (action) {
            case "run":
                return StepAction.RUN;

            case "ask":
                return StepAction.ASK;

            case "sub":
                return StepAction.SUB;

            case "print":
                return StepAction.PRINT;

            default:
                throw new Error(`Unknown step action '${action}'.`);
        }
    }

    private assertObject(value: unknown, name: string): Record<string, unknown> {
        if (value === null || typeof value !== "object" || Array.isArray(value)) {
            throw new Error(`${name} must be an object.`);
        }

        return value as Record<string, unknown>;
    }
}
