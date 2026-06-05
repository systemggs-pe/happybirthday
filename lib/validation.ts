import { z } from "zod";
import { sanitizePlainText } from "@/lib/utils/text";

const text = (min: number, max: number) =>
  z.preprocess((value) => sanitizePlainText(value, max), z.string().min(min).max(max));

export const dniSchema = z.preprocess(
  (value) => (typeof value === "string" ? value.replace(/\D/g, "") : value),
  z.string().regex(/^\d{8}$/, "Ingresa un DNI valido de 8 digitos.")
);

export const loginSchema = z.object({
  password: z.string().min(8, "La clave debe tener al menos 8 caracteres.").max(160)
});

export const rsvpSchema = z.object({
  guestId: z.string().uuid("Invitado no valido."),
  status: z.enum(["confirmed", "declined"]),
  note: text(0, 280).optional()
});

export const eventSettingsSchema = z.object({
  eventTitle: text(3, 120),
  birthdayHosts: z
    .preprocess(
      (value) => {
        if (Array.isArray(value)) return value;
        if (typeof value === "string") {
          return value
            .split(",")
            .map((item) => sanitizePlainText(item, 80))
            .filter(Boolean);
        }
        return [];
      },
      z.array(z.string().min(1).max(80)).min(1).max(6)
    )
    .default([]),
  eventStartsAt: z.string().refine((value) => !Number.isNaN(Date.parse(value)), {
    message: "La fecha y hora no son validas."
  }),
  eventTimezone: text(3, 80).default("America/Lima"),
  venueName: text(2, 140),
  venueAddress: text(3, 240),
  venueLat: z.coerce.number().min(-90).max(90),
  venueLng: z.coerce.number().min(-180).max(180),
  googleMapsUrl: z
    .preprocess(
      (value) => {
        const clean = sanitizePlainText(value, 320);
        return clean.length ? clean : null;
      },
      z.string().url().nullable()
    )
    .optional()
    .default(null),
  invitationTemplate: text(10, 900),
  revealCopy: text(3, 320),
  callAudioSrc: text(0, 220).default("/audio/call.mp3"),
  ambientAudioSrc: text(0, 220).default("/audio/ambient.mp3")
});

export const guestSchema = z.object({
  dni: dniSchema,
  fullName: text(3, 180),
  invitationText: text(0, 900).optional()
});

export type EventSettingsInput = z.infer<typeof eventSettingsSchema>;
export type GuestInput = z.infer<typeof guestSchema>;
