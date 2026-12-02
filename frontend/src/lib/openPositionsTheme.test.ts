import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const css = readFileSync(resolve(__dirname, "../styles/openPositions.css"), "utf8");

describe("Open Positions final call to action", () => {
  it("has no parent surface or border in either theme", () => {
    expect(css).toMatch(
      /\.open-positions-final-cta\s*\{[^}]*border:\s*0;[^}]*background:\s*transparent;/,
    );
    expect(css).not.toMatch(/\[data-theme="dark"\] \.open-positions-page \.open-positions-final-cta/);
  });

  it("removes the inherited Join Us page surface in dark mode", () => {
    expect(css).toMatch(/\[data-theme="dark"\] \.open-positions-page\s*\{\s*background:\s*transparent;\s*\}/);
  });
});
