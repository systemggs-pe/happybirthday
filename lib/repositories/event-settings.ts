import "server-only";
import { DEFAULT_EVENT_SETTINGS } from "@/lib/event-defaults";
import type { EventSettings } from "@/lib/types";
import { getSupabaseAdminClient } from "@/lib/supabase/admin";
import type { EventSettingsInput } from "@/lib/validation";

type EventSettingsRow = {
  id: "primary";
  event_title: string;
  birthday_hosts: string[];
  event_starts_at: string;
  event_timezone: string;
  venue_name: string;
  venue_address: string;
  venue_lat: number;
  venue_lng: number;
  google_maps_url: string | null;
  invitation_template: string;
  reveal_copy: string;
  call_audio_src: string;
  ambient_audio_src: string;
  updated_at?: string;
};

function toSettings(row: EventSettingsRow | null): EventSettings {
  if (!row) return DEFAULT_EVENT_SETTINGS;

  return {
    id: "primary",
    eventTitle: row.event_title,
    birthdayHosts: row.birthday_hosts ?? DEFAULT_EVENT_SETTINGS.birthdayHosts,
    eventStartsAt: row.event_starts_at,
    eventTimezone: row.event_timezone,
    venueName: row.venue_name,
    venueAddress: row.venue_address,
    venueLat: Number(row.venue_lat),
    venueLng: Number(row.venue_lng),
    googleMapsUrl: row.google_maps_url,
    invitationTemplate: row.invitation_template,
    revealCopy: row.reveal_copy,
    callAudioSrc: row.call_audio_src,
    ambientAudioSrc: row.ambient_audio_src,
    updatedAt: row.updated_at
  };
}

export async function getEventSettings(): Promise<EventSettings> {
  const supabase = getSupabaseAdminClient();
  if (!supabase) return DEFAULT_EVENT_SETTINGS;

  const { data, error } = await supabase
    .from("event_settings")
    .select("*")
    .eq("id", "primary")
    .maybeSingle();

  if (error) {
    console.error("Failed to load event settings", error);
    return DEFAULT_EVENT_SETTINGS;
  }

  return toSettings(data as EventSettingsRow | null);
}

export async function saveEventSettings(input: EventSettingsInput): Promise<EventSettings> {
  const supabase = getSupabaseAdminClient();

  const payload: EventSettingsRow = {
    id: "primary",
    event_title: input.eventTitle,
    birthday_hosts: input.birthdayHosts,
    event_starts_at: input.eventStartsAt,
    event_timezone: input.eventTimezone,
    venue_name: input.venueName,
    venue_address: input.venueAddress,
    venue_lat: input.venueLat,
    venue_lng: input.venueLng,
    google_maps_url: input.googleMapsUrl ?? null,
    invitation_template: input.invitationTemplate,
    reveal_copy: input.revealCopy,
    call_audio_src: input.callAudioSrc || DEFAULT_EVENT_SETTINGS.callAudioSrc,
    ambient_audio_src: input.ambientAudioSrc || DEFAULT_EVENT_SETTINGS.ambientAudioSrc
  };

  if (!supabase) {
    return toSettings(payload);
  }

  const { data, error } = await supabase
    .from("event_settings")
    .upsert(payload, { onConflict: "id" })
    .select("*")
    .single();

  if (error) throw new Error(`No se pudo guardar la configuracion: ${error.message}`);

  return toSettings(data as EventSettingsRow);
}
