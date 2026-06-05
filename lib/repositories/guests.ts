import "server-only";
import type { AdminGuestRecord, GuestRecord, GuestSource, GuestStats } from "@/lib/types";
import { getSupabaseAdminClient } from "@/lib/supabase/admin";
import type { GuestInput } from "@/lib/validation";

type GuestRow = {
  id: string;
  dni: string;
  full_name: string;
  status: GuestRecord["status"];
  source: GuestSource;
  invitation_text: string | null;
  dni_payload?: unknown;
  created_at: string;
  updated_at: string;
};

type RsvpNested = {
  status: "confirmed" | "declined";
  note: string | null;
  updated_at: string | null;
  created_at: string | null;
};

type GuestWithRsvpRow = GuestRow & {
  rsvp_responses?: RsvpNested[] | RsvpNested | null;
};

function toGuest(row: GuestRow): GuestRecord {
  return {
    id: row.id,
    dni: row.dni,
    fullName: row.full_name,
    status: row.status,
    source: row.source,
    invitationText: row.invitation_text,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

function toAdminGuest(row: GuestWithRsvpRow): AdminGuestRecord {
  const nested = Array.isArray(row.rsvp_responses)
    ? row.rsvp_responses[0]
    : row.rsvp_responses ?? null;

  return {
    ...toGuest(row),
    rsvpStatus: nested?.status ?? null,
    rsvpNote: nested?.note ?? null,
    rsvpUpdatedAt: nested?.updated_at ?? nested?.created_at ?? null
  };
}

export async function findGuestByDni(dni: string): Promise<GuestRecord | null> {
  const supabase = getSupabaseAdminClient();
  if (!supabase) return null;

  const { data, error } = await supabase.from("guests").select("*").eq("dni", dni).maybeSingle();

  if (error) throw new Error(`No se pudo consultar el invitado: ${error.message}`);
  return data ? toGuest(data as GuestRow) : null;
}

export async function createGuest(input: GuestInput): Promise<GuestRecord> {
  const supabase = getSupabaseAdminClient();
  const fallback: GuestRecord = {
    id: crypto.randomUUID(),
    dni: input.dni,
    fullName: input.fullName,
    status: "pending",
    source: "admin",
    invitationText: input.invitationText || null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  if (!supabase) return fallback;

  const { data, error } = await supabase
    .from("guests")
    .upsert(
      {
        dni: input.dni,
        full_name: input.fullName,
        invitation_text: input.invitationText || null,
        source: "admin"
      },
      { onConflict: "dni" }
    )
    .select("*")
    .single();

  if (error) throw new Error(`No se pudo guardar el invitado: ${error.message}`);
  return toGuest(data as GuestRow);
}

export async function upsertGuestFromDni(params: {
  dni: string;
  fullName: string;
  raw: unknown;
}): Promise<GuestRecord> {
  const supabase = getSupabaseAdminClient();
  const fallback: GuestRecord = {
    id: crypto.randomUUID(),
    dni: params.dni,
    fullName: params.fullName,
    status: "pending",
    source: "dni_api",
    invitationText: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  if (!supabase) return fallback;

  const { data, error } = await supabase
    .from("guests")
    .upsert(
      {
        dni: params.dni,
        full_name: params.fullName,
        source: "dni_api",
        dni_payload: params.raw
      },
      { onConflict: "dni", ignoreDuplicates: false }
    )
    .select("*")
    .single();

  if (error) throw new Error(`No se pudo registrar el visitante: ${error.message}`);
  return toGuest(data as GuestRow);
}

export async function listGuests(): Promise<AdminGuestRecord[]> {
  const supabase = getSupabaseAdminClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("guests")
    .select("*, rsvp_responses(status,note,created_at,updated_at)")
    .order("created_at", { ascending: false });

  if (error) throw new Error(`No se pudo listar invitados: ${error.message}`);
  return (data as GuestWithRsvpRow[]).map(toAdminGuest);
}

export async function getGuestStats(): Promise<GuestStats> {
  const guests = await listGuests();
  return guests.reduce<GuestStats>(
    (stats, guest) => {
      stats.total += 1;
      stats[guest.status] += 1;
      return stats;
    },
    { total: 0, confirmed: 0, pending: 0, declined: 0 }
  );
}
