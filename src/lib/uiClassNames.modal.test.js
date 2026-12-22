import { describe, it, expect } from "vitest";
import {
  modalChromeStatic,
  modalPanel,
  modalPanelMaxHeight,
  modalScrollBody,
} from "./uiClassNames";

describe("content modal layout classes", () => {
  it("centers modal panels horizontally within the viewport shell", () => {
    expect(modalPanel).toContain("mx-auto");
  });

  it("defines a bounded scroll region for long forms", () => {
    expect(modalPanelMaxHeight).toContain("max-h-[min(");
    expect(modalScrollBody).toContain("overflow-y-auto");
    expect(modalScrollBody).toContain("overflow-anchor:none");
  });

  it("pins header and footer outside sticky scroll context", () => {
    expect(modalChromeStatic).toContain("shrink-0");
    expect(modalChromeStatic).toContain("!static");
  });
});