import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, it, expect } from "vitest";

const formsCss = readFileSync(
  join(dirname(fileURLToPath(import.meta.url)), "../styles/forms.css"),
  "utf8",
);

describe("form checkbox styles", () => {
  it("overlays the native input on the visual box (never sr-only)", () => {
    const inputBlock = formsCss.match(
      /\.form-checkbox-input[\s\S]*?\}/,
    )?.[0];

    expect(inputBlock).toBeTruthy();
    expect(inputBlock).toContain("absolute inset-0");
    expect(inputBlock).not.toContain("sr-only");
  });

  it("shows a focus ring on the visual box when the input is focused", () => {
    expect(formsCss).toContain(
      ".form-checkbox:has(.form-checkbox-input:focus-visible)",
    );
  });
});