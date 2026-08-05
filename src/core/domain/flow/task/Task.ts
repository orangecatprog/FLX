import type { Step } from "./step";

export interface Task {
    name: string;
    steps: readonly Step[];
}
