import type { Parser } from "../../contracts/Parser";
import type { Runner } from "../../contracts/Runner";

export class RunFlow {
    public constructor(
        private readonly parser: Parser,
        private readonly runner: Runner,
    ) {}

    public async execute(data: string): Promise<void> {
        const flow = this.parser.parse(data);

        await this.runner.run(flow);
    }
}
