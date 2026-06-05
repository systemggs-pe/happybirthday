"use client";

import { useActionState } from "react";
import { KeyRound } from "lucide-react";
import { loginAction, type LoginState } from "@/app/admin/login/actions";
import { ActionButton } from "@/components/ui/ActionButton";
import { FieldShell, TextInput } from "@/components/ui/FormField";

const initialState: LoginState = { ok: false, message: "" };

export function LoginForm() {
  const [state, formAction, pending] = useActionState(loginAction, initialState);

  return (
    <form action={formAction} className="grid gap-5">
      <FieldShell label="Clave admin" hint="En desarrollo, si no configuras hash, usa admin12345.">
        <TextInput
          type="password"
          name="password"
          minLength={8}
          maxLength={160}
          autoComplete="current-password"
          required
          placeholder="Clave privada"
        />
      </FieldShell>
      {state.message ? (
        <p role="alert" className="rounded-2xl border border-ember/35 bg-ember/10 px-4 py-3 text-sm text-ember">
          {state.message}
        </p>
      ) : null}
      <ActionButton type="submit" disabled={pending} icon={<KeyRound size={16} strokeWidth={1.7} />}>
        {pending ? "Verificando..." : "Entrar"}
      </ActionButton>
    </form>
  );
}
