import { RunFlow } from "./core/application/use-cases/RunFlow";
import { YamlParser } from "./external/infrastructure/parser/YamlParser";
import { DefaultRunner } from "./external/infrastructure/runner/DefaultRunner";
import { Cli } from "./external/presentation/cli/cli";

export const start = () => {
    const parser = new YamlParser();
    const runner = new DefaultRunner();

    const runFlow = new RunFlow(parser, runner);

    return new Cli(runFlow);
};
