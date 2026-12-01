// @vitest-environment jsdom

import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { BrandMark } from "./brand-mark";

describe("BrandMark", () => {
  it("renders the decorative knob mark hidden from assistive technology", () => {
    render(<BrandMark className="mark" />);
    const mark = screen.getByTestId("brand-mark");
    expect(mark.getAttribute("aria-hidden")).toBe("true");
    expect(mark.getAttribute("class")).toBe("mark");
    expect(mark.querySelectorAll("path")).toHaveLength(3);
    expect(mark.querySelector("circle")?.getAttribute("r")).toBe("17.5");
  });
});
