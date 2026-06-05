"use server";

import { revalidatePath } from "next/cache";
import type { ActionState } from "@/lib/types";
import { createGuest } from "@/lib/repositories/guests";
import { assertSameOrigin } from "@/lib/security/csrf";
import { requireAdminSession } from "@/lib/security/session";
import { guestSchema } from "@/lib/validation";

export async function createGuestAction(
  _previousState: ActionState,
  formData: FormData
): Promise<ActionState> {
  try {
    await requireAdminSession();
    await assertSameOrigin();

    const parsed = guestSchema.safeParse({
      dni: formData.get("dni"),
      fullName: formData.get("fullName"),
      invitationText: formData.get("invitationText")
    });

    if (!parsed.success) {
      return {
        ok: false,
        message: parsed.error.issues[0]?.message ?? "Revisa el invitado."
      };
    }

    await createGuest(parsed.data);
    revalidatePath("/admin");
    revalidatePath("/admin/guests");

    return { ok: true, message: "Invitado guardado." };
  } catch (error) {
    console.error("Create guest failed", error);
    return {
      ok: false,
      message: error instanceof Error ? error.message : "No se pudo guardar el invitado."
    };
  }
}
