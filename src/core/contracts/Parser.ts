import type { Flow } from "../domain/flow";

export interface Parser {
    parse(source: string): Flow;
}
