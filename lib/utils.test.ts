import { describe, expect, it } from "vitest";

import { cn } from "./utils";

describe("cn", () => {
  it("merges conflicting Tailwind classes", () => {
    expect(cn("px-2", "px-4")).toBe("px-4");
  });

  it("keeps the existing portfolio tokens intact", () => {
    expect(cn("bg-ink", "text-cream")).toBe("bg-ink text-cream");
  });
});
