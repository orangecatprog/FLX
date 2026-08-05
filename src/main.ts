import { start } from "./di";

const cli = start();

await cli.run(process.argv.slice(2));
