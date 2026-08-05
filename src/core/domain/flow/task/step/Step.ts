import type { StepAction } from "./StepAction";

export interface Step {
    action: StepAction;
    payload: string;
    with: Record<string, string>;
}
