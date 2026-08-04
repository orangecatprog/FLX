import type { FlowData } from "./Flow.schema";

export class Flow {
    constructor(readonly data: FlowData) {}

    get name(): string {
        return this.data.name;
    }

    get steps(): readonly string[] {
        return this.data.steps;
    }
}
