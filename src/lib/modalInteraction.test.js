import { describe, it, expect, vi } from "vitest";
import {
  handleBackdropMouseDown,
  isBackdropMouseDown,
} from "./modalInteraction";

describe("isBackdropMouseDown", () => {
  it("is true only when the backdrop element itself is pressed", () => {
    const backdrop = { tagName: "DIV" };
    expect(
      isBackdropMouseDown({ target: backdrop, currentTarget: backdrop }),
    ).toBe(true);
    expect(
      isBackdropMouseDown({ target: { tagName: "SELECT" }, currentTarget: backdrop }),
    ).toBe(false);
  });
});

describe("handleBackdropMouseDown", () => {
  it("closes on direct backdrop press and prevents default", () => {
    const onClose = vi.fn();
    const preventDefault = vi.fn();
    const backdrop = {};

    handleBackdropMouseDown(
      { target: backdrop, currentTarget: backdrop, preventDefault },
      onClose,
    );

    expect(onClose).toHaveBeenCalledOnce();
    expect(preventDefault).toHaveBeenCalledOnce();
  });

  it("ignores presses that bubbled from modal content (e.g. select menus)", () => {
    const onClose = vi.fn();
    const backdrop = {};

    handleBackdropMouseDown(
      {
        target: { tagName: "OPTION" },
        currentTarget: backdrop,
        preventDefault: vi.fn(),
      },
      onClose,
    );

    expect(onClose).not.toHaveBeenCalled();
  });
});