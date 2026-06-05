"use server";

import { revalidatePath } from "next/cache";
import type { ActionState } from "@/lib/types";
import { saveEventSettings } from "@/lib/repositories/event-settings";
import { assertSameOrigin } from "@/lib/security/csrf";
import { requireAdminSession } from "@/lib/security/session";
import { eventSettingsSchema } from "@/lib/validation";

export async function saveSettingsAction(
  _previousState: ActionState,
  formData: FormData
): Promise<ActionState> {
  try {
    await requireAdminSession();
    await assertSameOrigin();

    const parsed = eventSettingsSchema.safeParse({
      eventTitle: formData.get("eventTitle"),
      birthdayHosts: formData.get("birthdayHosts"),
      eventStartsAt: formData.get("eventStartsAt"),
      eventTimezone: formData.get("eventTimezone"),
      venueName: formData.get("venueName"),
      venueAddress: formData.get("venueAddress"),
      venueLat: formData.get("venueLat"),
      venueLng: formData.get("venueLng"),
      googleMapsUrl: formData.get("googleMapsUrl"),
      invitationTemplate: formData.get("invitationTemplate"),
      revealCopy: formData.get("revealCopy"),
      callAudioSrc: formData.get("callAudioSrc"),
      ambientAudioSrc: formData.get("ambientAudioSrc")
    });

    if (!parsed.success) {
      return {
        ok: false,
        message: parsed.error.issues[0]?.message ?? "Revisa la configuracion."
      };
    }

    await saveEventSettings(parsed.data);
    revalidatePath("/");
    revalidatePath("/admin");
    revalidatePath("/admin/settings");

    return { ok: true, message: "Configuracion guardada." };
  } catch (error) {
    console.error("Save settings failed", error);
    return {
      ok: false,
      message: error instanceof Error ? error.message : "No se pudo guardar."
    };
  }
}
