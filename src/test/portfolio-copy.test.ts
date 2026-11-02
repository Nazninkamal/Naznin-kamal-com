import { describe, expect, it } from "vitest";
import { projects } from "@/lib/projects";

describe("Case-study storytelling", () => {
  it("uses first-person accounts for the work and outcome of every project", () => {
    for (const project of projects) {
      expect(project.summary).toMatch(/^I /);
      expect(project.approach).toMatch(/^I /);
      expect(project.validation).toMatch(/^I /);
      expect(project.takeaway).toMatch(/\b(I|me)\b/);
      for (const step of project.implementation) {
        expect(step.text).toMatch(/^I /);
      }
    }
  });

  it("does not claim multiple projects are the most recent", () => {
    for (const project of projects) {
      expect(project.takeaway).not.toContain("the most recent project");
    }
  });
});