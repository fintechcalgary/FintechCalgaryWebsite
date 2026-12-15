import { describe, it, expect } from "vitest";
import { EVENT_TYPE } from "@/lib/constants";
import { startOfToday } from "@/lib/dates";
import {
  getEventTypeLabel,
  getRegisterTitle,
  getViewEventLabel,
  getEventListFilterContent,
  matchesEventListFilter,
  shouldShowEventTypeBadge,
} from "./eventHelpers";

describe("eventHelpers", () => {
  it("returns labels for all event types", () => {
    expect(getEventTypeLabel(EVENT_TYPE.EVENT)).toBe("Event");
    expect(getEventTypeLabel(EVENT_TYPE.WEBINAR)).toBe("Webinar");
    expect(getEventTypeLabel(EVENT_TYPE.COMPETITION)).toBe("Competition");
  });

  it("returns registration and view copy by type", () => {
    expect(getRegisterTitle(EVENT_TYPE.COMPETITION)).toBe(
      "Register for Competition",
    );
    expect(getViewEventLabel(EVENT_TYPE.WEBINAR)).toBe("View Webinar");
  });

  it("shows badges for webinar and competition only", () => {
    expect(shouldShowEventTypeBadge(EVENT_TYPE.WEBINAR)).toBe(true);
    expect(shouldShowEventTypeBadge(EVENT_TYPE.COMPETITION)).toBe(true);
    expect(shouldShowEventTypeBadge(EVENT_TYPE.EVENT)).toBe(false);
  });

  it("filters public event listings", () => {
    const today = startOfToday();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowIso = tomorrow.toISOString().slice(0, 10);

    const competition = {
      title: "Case Comp",
      date: tomorrowIso,
      eventType: EVENT_TYPE.COMPETITION,
      isPartner: false,
    };
    const partner = {
      title: "Partner Night",
      date: tomorrowIso,
      eventType: EVENT_TYPE.EVENT,
      isPartner: true,
    };

    expect(matchesEventListFilter(competition, "competitions", today)).toBe(true);
    expect(matchesEventListFilter(partner, "competitions", today)).toBe(false);
    expect(matchesEventListFilter(partner, "partner", today)).toBe(true);
    expect(matchesEventListFilter(competition, "all", today)).toBe(true);
  });

  it("falls back to the default filter content", () => {
    expect(getEventListFilterContent("unknown").title).toBe(
      getEventListFilterContent("all").title,
    );
  });
});