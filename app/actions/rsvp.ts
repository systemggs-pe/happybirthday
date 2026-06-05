"use server";

import type { ActionState } from "@/lib/types";
import { saveRsvp } from "@/lib/repositories/rsvp";
import { assertSameOrigin } from "@/lib/security/csrf";
import { rsvpSchema } from "@/lib/validation";

export async function submitRsvpAction(
  _previousState: ActionState,
  formData: FormData
): Promise<ActionState> {
  try {
    await assertSameOrigin();

    const parsed = rsvpSchema.safeParse({
      guestId: formData.get("guestId"),
      status: formData.get("status"),
      note: formData.get("note")
    });

    if (!parsed.success) {
      return {
        ok: false,
        message: parsed.error.issues[0]?.message ?? "Revisa los datos del RSVP."
      };
    }

    await saveRsvp(parsed.data);

    return {
      ok: true,
      message:
        parsed.data.status === "confirmed"
          ? "Confirmado. La lista de sobrevivientes fue actualizada."
          : "Respuesta registrada. Te vamos a extranar en la funcion."
    };
  } catch (error) {
    console.error("RSVP failed", error);
    return {
      ok: false,
      message: error instanceof Error ? error.message : "No se pudo guardar tu respuesta."
    };
  }
}
