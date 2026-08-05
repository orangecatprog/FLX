import { defineConfig } from "cz-git";

export default defineConfig({
    maxSubjectLength: 100,
    allowBreakingChanges: ["feat", "fix"],
    scopes: [
        "domain",
        "application",
        "infrastructure",
        "presentation",
        "cli",
        "yaml",
        "examples",
        "docs",
        "ci",
        "config",
        "test",
    ],
});
