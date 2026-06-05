"use client";

import { useActionState } from "react";
import { Check, X } from "lucide-react";
import { submitRsvpAction } from "@/app/actions/rsvp";
import { ActionButton } from "@/components/ui/ActionButton";
import { FieldShell, TextArea } from "@/components/ui/FormField";

type RsvpFormProps = {
  guestId: string;
};

const initialState = { ok: false, message: "" };

export function RsvpForm({ guestId }: RsvpFormProps) {
  const [state, formAction, pending] = useActionState(submitRsvpAction, initialState);

  return (
    <form action={formAction} className="grid gap-4">
      <input type="hidden" name="guestId" value={guestId} />
      <FieldShell label="Mensaje opcional" hint="Puedes dejar una nota corta para el panel admin.">
        <TextArea name="note" maxLength={280} placeholder="Ej. Llego con hambre y valor." />
      </FieldShell>

      <div className="grid gap-3 sm:grid-cols-2">
        <ActionButton
          type="submit"
          name="status"
          value="confirmed"
          disabled={pending}
          icon={<Check size={16} strokeWidth={1.7} />}
          className="w-full"
        >
          Si asistire
        </ActionButton>
        <ActionButton
          type="submit"
          name="status"
          value="declined"
          variant="secondary"
          disabled={pending}
          icon={<X size={16} strokeWidth={1.7} />}
          className="w-full"
        >
          No podre asistir
        </ActionButton>
      </div>

      <div aria-live="polite" className="min-h-6 text-sm text-bone/72">
        {state.message ? (
          <p className={state.ok ? "text-phosphor" : "text-ember"}>{state.message}</p>
        ) : null}
      </div>
    </form>
  );
}
