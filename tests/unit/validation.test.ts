import { describe, expect, it } from "vitest";
import { dniSchema, eventSettingsSchema, guestSchema } from "@/lib/validation";

describe("validation schemas", () => {
  it("normalizes and validates an 8 digit DNI", () => {
    expect(dniSchema.parse("40 000 000")).toBe("40000000");
    expect(dniSchema.safeParse("123").success).toBe(false);
  });

  it("sanitizes guest text input", () => {
    const guest = guestSchema.parse({
      dni: "40000000",
      fullName: " <Invitado Demo> ",
      invitationText: "Hola <script>alert(1)</script>"
    });

    expect(guest.fullName).toBe("Invitado Demo");
    expect(guest.invitationText).not.toContain("<script>");
  });

  it("accepts complete event settings", () => {
    const settings = eventSettingsSchema.parse({
      eventTitle: "Scary Birthday",
      birthdayHosts: "Ana, Luis",
      eventStartsAt: "2026-10-31T21:00",
      eventTimezone: "America/Lima",
      venueName: "Casa final",
      venueAddress: "Calle 123",
      venueLat: "-18.0066",
      venueLng: "-70.2463",
      googleMapsUrl: "",
      invitationTemplate: "Bienvenido {nombre}, estas invitado.",
      revealCopy: "Calculando ruta.",
      callAudioSrc: "/audio/call.mp3",
      ambientAudioSrc: "/audio/ambient.mp3"
    });

    expect(settings.birthdayHosts).toEqual(["Ana", "Luis"]);
    expect(settings.googleMapsUrl).toBeNull();
  });
});
