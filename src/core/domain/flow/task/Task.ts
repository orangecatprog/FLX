import type { Step } from "./step";

export interface Task {
    steps: readonly Step[];
}
