import type { AdminGuestRecord } from "@/lib/types";

function escapeCell(value: unknown) {
  const text = String(value ?? "");
  const escaped = text.replaceAll('"', '""');
  return /[",\n\r]/.test(escaped) ? `"${escaped}"` : escaped;
}

export function guestsToCsv(guests: AdminGuestRecord[]) {
  const headers = [
    "dni",
    "full_name",
    "source",
    "status",
    "rsvp_status",
    "rsvp_note",
    "created_at",
    "updated_at"
  ];

  const rows = guests.map((guest) => [
    guest.dni,
    guest.fullName,
    guest.source,
    guest.status,
    guest.rsvpStatus ?? "",
    guest.rsvpNote ?? "",
    guest.createdAt,
    guest.updatedAt
  ]);

  return [headers, ...rows].map((row) => row.map(escapeCell).join(",")).join("\n");
}
