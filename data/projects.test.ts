import { describe, expect, it } from "vitest";

import { findProject, projects } from "./projects";

describe("project data", () => {
  it("finds a project by its canonical id", () => {
    expect(findProject("fitlog")?.name).toBe("Fitlog ");
  });

  it("finds a project by an alias", () => {
    expect(findProject("fitlog-kora")?.id).toBe("fitlog");
  });

  it("returns undefined for unknown ids and empty input", () => {
    expect(findProject("does-not-exist")).toBeUndefined();
    expect(findProject(undefined)).toBeUndefined();
  });

  it("keeps the canonical ids unique", () => {
    const ids = projects.map((project) => project.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
