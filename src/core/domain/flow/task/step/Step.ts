import type { StepAction } from "./StepAction";

export interface Step {
    name: string;
    action: StepAction;
    payload: string;
    with: Record<string, string>;
}
