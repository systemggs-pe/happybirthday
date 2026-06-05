import "server-only";
import { getSupabaseAdminClient } from "@/lib/supabase/admin";
import type { RsvpStatus } from "@/lib/types";

export async function saveRsvp(input: {
  guestId: string;
  status: RsvpStatus;
  note?: string | null;
}) {
  const supabase = getSupabaseAdminClient();
  if (!supabase) return;

  const { error: responseError } = await supabase.from("rsvp_responses").upsert(
    {
      guest_id: input.guestId,
      status: input.status,
      note: input.note ?? null
    },
    { onConflict: "guest_id" }
  );

  if (responseError) {
    throw new Error(`No se pudo registrar la asistencia: ${responseError.message}`);
  }

  const { error: guestError } = await supabase
    .from("guests")
    .update({ status: input.status })
    .eq("id", input.guestId);

  if (guestError) {
    throw new Error(`No se pudo actualizar el estado del invitado: ${guestError.message}`);
  }
}
