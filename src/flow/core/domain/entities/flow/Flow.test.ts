import { describe, it, expect } from "vitest";
import { Flow } from "./Flow";

describe("Flow", () => {
    it("should create a valid flow", () => {
        const flow = new Flow({
            name: "My Flow",
            steps: [],
        });

        expect(flow).toBeTruthy();
        expect(flow.name).toBe("My Flow");
        expect(flow.steps).toEqual([]);
    });

    it("exposes steps as a readonly array", () => {
        const flow = new Flow({ name: "My Flow", steps: ["build"] });
        expect(flow.steps).toEqual(["build"]);
    });
});
