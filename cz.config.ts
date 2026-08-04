import { defineConfig } from "cz-git";

export default defineConfig({
    maxSubjectLength: 100,
    allowBreakingChanges: ["feat", "fix"],
    scopes: ["git", "lint", "editor"],
    types: [
        { value: "feat", name: "feat:     A new feature" },
        { value: "fix", name: "fix:      A bug fix" },
        { value: "docs", name: "docs:     Documentation only changes" },
        {
            value: "style",
            name: "style:    Changes that do not affect the meaning of the code\n            (white-space, formatting, missing semi-colons, etc)",
        },
        {
            value: "refactor",
            name: "refactor: A code change that neither fixes a bug nor adds a feature",
        },
        {
            value: "perf",
            name: "perf:     A code change that improves performance",
        },
        { value: "test", name: "test:     Adding missing tests" },
        {
            value: "chore",
            name: "chore:    Changes to the build process or auxiliary tools\n            and libraries such as documentation generation",
        },
        { value: "revert", name: "revert:   Revert to a commit" },
        { value: "WIP", name: "WIP:      Work in progress" },
        { value: "config", name: "config:   Change configuration files" },
        { value: "env", name: "env:      Change environment files" },
    ],
});
