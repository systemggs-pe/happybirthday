"use server";

import { redirect } from "next/navigation";
import { checkRateLimit } from "@/lib/repositories/rate-limit";
import { assertSameOrigin } from "@/lib/security/csrf";
import { clearAdminSessionCookie, setAdminSessionCookie } from "@/lib/security/session";
import { verifyAdminPassword } from "@/lib/security/password";
import { loginSchema } from "@/lib/validation";

export type LoginState = {
  ok: boolean;
  message: string;
};

export async function loginAction(_previousState: LoginState, formData: FormData): Promise<LoginState> {
  try {
    await assertSameOrigin();
    const parsed = loginSchema.safeParse({ password: formData.get("password") });
    if (!parsed.success) {
      return { ok: false, message: parsed.error.issues[0]?.message ?? "Clave no valida." };
    }

    const rate = await checkRateLimit("admin_login", "admin", 6, 300);
    if (!rate.allowed) {
      return { ok: false, message: "Demasiados intentos. Vuelve a probar en unos minutos." };
    }

    const valid = await verifyAdminPassword(parsed.data.password);
    if (!valid) return { ok: false, message: "Clave incorrecta." };

    await setAdminSessionCookie();
  } catch (error) {
    console.error("Admin login failed", error);
    return {
      ok: false,
      message: error instanceof Error ? error.message : "No se pudo iniciar sesion."
    };
  }

  redirect("/admin");
}

export async function logoutAction() {
  await clearAdminSessionCookie();
  redirect("/admin/login");
}
