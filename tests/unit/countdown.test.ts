import { describe, expect, it } from "vitest";
import { getCountdownParts } from "@/lib/utils/countdown";

describe("getCountdownParts", () => {
  it("splits remaining time into days, hours, minutes and seconds", () => {
    const parts = getCountdownParts("2026-10-03T01:02:03Z", "2026-10-01T00:00:00Z");

    expect(parts.days).toBe(2);
    expect(parts.hours).toBe(1);
    expect(parts.minutes).toBe(2);
    expect(parts.seconds).toBe(3);
  });

  it("does not return negative values after the target date", () => {
    const parts = getCountdownParts("2026-10-01T00:00:00Z", "2026-10-02T00:00:00Z");

    expect(parts.total).toBe(0);
    expect(parts.days).toBe(0);
  });
});
