import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import SocialLinks from "./SocialLinks";

describe("SocialLinks", () => {
  it("renders the visible social profiles from profile data", () => {
    render(<SocialLinks />);

    const github = screen.getByLabelText("GitHub profile");
    expect(github.getAttribute("href")).toContain("github.com");
    expect(github.getAttribute("rel")).toBe("noopener noreferrer");
  });
});
