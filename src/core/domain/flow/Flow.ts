import type { Task } from "./task";
import type { Trigger } from "./trigger";

export interface Flow {
    name: string;
    triggers: Record<string, Trigger>;
    tasks: Record<string, Task>;
}
