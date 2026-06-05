export type GuestStatus = "pending" | "confirmed" | "declined";
export type GuestSource = "admin" | "dni_api";
export type RsvpStatus = "confirmed" | "declined";

export type EventSettings = {
  id: "primary";
  eventTitle: string;
  birthdayHosts: string[];
  eventStartsAt: string;
  eventTimezone: string;
  venueName: string;
  venueAddress: string;
  venueLat: number;
  venueLng: number;
  googleMapsUrl: string | null;
  invitationTemplate: string;
  revealCopy: string;
  callAudioSrc: string;
  ambientAudioSrc: string;
  updatedAt?: string;
};

export type GuestRecord = {
  id: string;
  dni: string;
  fullName: string;
  status: GuestStatus;
  source: GuestSource;
  invitationText: string | null;
  createdAt: string;
  updatedAt: string;
};

export type AdminGuestRecord = GuestRecord & {
  rsvpStatus: RsvpStatus | null;
  rsvpNote: string | null;
  rsvpUpdatedAt: string | null;
};

export type GuestStats = {
  total: number;
  confirmed: number;
  pending: number;
  declined: number;
};

export type DniLookupResult =
  | {
      ok: true;
      dni: string;
      fullName: string;
      raw: unknown;
      guest: GuestRecord;
      knownGuest: boolean;
    }
  | {
      ok: false;
      message: string;
      status?: number;
    };

export type ActionState = {
  ok: boolean;
  message: string;
};
