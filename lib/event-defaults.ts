import type { EventSettings } from "@/lib/types";

export const DEFAULT_EVENT_SETTINGS: EventSettings = {
  id: "primary",
  eventTitle: "Scary Birthday Double Feature",
  birthdayHosts: ["Cumpleanero 1", "Cumpleanero 2"],
  eventStartsAt: "2026-10-31T21:00:00-05:00",
  eventTimezone: "America/Lima",
  venueName: "Ubicacion secreta",
  venueAddress: "Edita esta direccion desde el panel admin",
  venueLat: -18.0066,
  venueLng: -70.2463,
  googleMapsUrl: null,
  invitationTemplate:
    "Estas en la lista. La funcion empieza pronto y tu asiento esta reservado para sobrevivir hasta el pastel.",
  revealCopy: "La ubicacion se revelara solo para invitados verificados.",
  callAudioSrc: "/audio/call.mp3",
  ambientAudioSrc: "/audio/ambient.mp3"
};
