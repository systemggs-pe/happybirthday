"use client";

import { useActionState } from "react";
import { UserPlus } from "lucide-react";
import { createGuestAction } from "@/app/admin/guests/actions";
import { ActionButton } from "@/components/ui/ActionButton";
import { FieldShell, TextArea, TextInput } from "@/components/ui/FormField";

const initialState = { ok: false, message: "" };

export function GuestForm() {
  const [state, formAction, pending] = useActionState(createGuestAction, initialState);

  return (
    <form action={formAction} className="grid gap-4">
      <div className="grid gap-4 md:grid-cols-2">
        <FieldShell label="DNI">
          <TextInput name="dni" inputMode="numeric" minLength={8} maxLength={8} required placeholder="00000000" />
        </FieldShell>
        <FieldShell label="Nombre completo">
          <TextInput name="fullName" required placeholder="Nombre Apellido" />
        </FieldShell>
      </div>
      <FieldShell label="Texto especial" hint="Opcional. Si queda vacio, usa la plantilla del evento.">
        <TextArea name="invitationText" maxLength={900} />
      </FieldShell>
      {state.message ? (
        <p
          role="status"
          className={`rounded-2xl border px-4 py-3 text-sm ${
            state.ok ? "border-phosphor/35 bg-phosphor/10 text-phosphor" : "border-ember/35 bg-ember/10 text-ember"
          }`}
        >
          {state.message}
        </p>
      ) : null}
      <ActionButton type="submit" disabled={pending} icon={<UserPlus size={16} strokeWidth={1.7} />}>
        {pending ? "Guardando..." : "Guardar invitado"}
      </ActionButton>
    </form>
  );
}
