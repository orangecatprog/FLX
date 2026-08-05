import type { Flow } from "../domain/flow";

export interface Runner {
    run(flow: Flow): Promise<void>;
}
