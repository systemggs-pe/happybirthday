import { describe, expect, it } from "vitest";
import type { AdminGuestRecord } from "@/lib/types";
import { guestsToCsv } from "@/lib/utils/csv";

describe("guestsToCsv", () => {
  it("exports guests with escaped cells", () => {
    const guests: AdminGuestRecord[] = [
      {
        id: "00000000-0000-4000-8000-000000000000",
        dni: "40000000",
        fullName: 'Ana "Final"',
        status: "confirmed",
        source: "admin",
        invitationText: null,
        createdAt: "2026-01-01T00:00:00Z",
        updatedAt: "2026-01-01T00:00:00Z",
        rsvpStatus: "confirmed",
        rsvpNote: "Llego, con torta",
        rsvpUpdatedAt: "2026-01-01T00:00:00Z"
      }
    ];

    const csv = guestsToCsv(guests);

    expect(csv).toContain('"Ana ""Final"""');
    expect(csv).toContain('"Llego, con torta"');
  });
});
