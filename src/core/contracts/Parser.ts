import type { Flow } from "../domain/flow/Flow";

export interface Parser {
    parse(source: string): Flow;
}
