"use client";

import { useActionState } from "react";
import { Save } from "lucide-react";
import { saveSettingsAction } from "@/app/admin/settings/actions";
import { ActionButton } from "@/components/ui/ActionButton";
import { FieldShell, TextArea, TextInput } from "@/components/ui/FormField";
import type { EventSettings } from "@/lib/types";

const initialState = { ok: false, message: "" };

function localDateTimeValue(value: string) {
  return value.slice(0, 16);
}

export function SettingsForm({ settings }: { settings: EventSettings }) {
  const [state, formAction, pending] = useActionState(saveSettingsAction, initialState);

  return (
    <form action={formAction} className="grid gap-5">
      <div className="grid gap-4 lg:grid-cols-2">
        <FieldShell label="Titulo del evento">
          <TextInput name="eventTitle" defaultValue={settings.eventTitle} required />
        </FieldShell>
        <FieldShell label="Cumpleaneros" hint="Separados por coma.">
          <TextInput name="birthdayHosts" defaultValue={settings.birthdayHosts.join(", ")} required />
        </FieldShell>
        <FieldShell label="Fecha y hora">
          <TextInput
            type="datetime-local"
            name="eventStartsAt"
            defaultValue={localDateTimeValue(settings.eventStartsAt)}
            required
          />
        </FieldShell>
        <FieldShell label="Zona horaria">
          <TextInput name="eventTimezone" defaultValue={settings.eventTimezone} required />
        </FieldShell>
        <FieldShell label="Lugar">
          <TextInput name="venueName" defaultValue={settings.venueName} required />
        </FieldShell>
        <FieldShell label="Direccion">
          <TextInput name="venueAddress" defaultValue={settings.venueAddress} required />
        </FieldShell>
        <FieldShell label="Latitud">
          <TextInput name="venueLat" type="number" step="any" defaultValue={settings.venueLat} required />
        </FieldShell>
        <FieldShell label="Longitud">
          <TextInput name="venueLng" type="number" step="any" defaultValue={settings.venueLng} required />
        </FieldShell>
        <FieldShell label="Google Maps URL" hint="Opcional. Si queda vacio, se genera con coordenadas.">
          <TextInput name="googleMapsUrl" type="url" defaultValue={settings.googleMapsUrl ?? ""} />
        </FieldShell>
        <FieldShell label="Audio llamada">
          <TextInput name="callAudioSrc" defaultValue={settings.callAudioSrc} />
        </FieldShell>
        <FieldShell label="Audio ambiente">
          <TextInput name="ambientAudioSrc" defaultValue={settings.ambientAudioSrc} />
        </FieldShell>
      </div>

      <FieldShell label="Invitacion personalizada" hint="Puedes usar {nombre}.">
        <TextArea name="invitationTemplate" defaultValue={settings.invitationTemplate} required />
      </FieldShell>
      <FieldShell label="Texto antes de revelar ubicacion">
        <TextArea name="revealCopy" defaultValue={settings.revealCopy} required />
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

      <ActionButton type="submit" disabled={pending} icon={<Save size={16} strokeWidth={1.7} />}>
        {pending ? "Guardando..." : "Guardar configuracion"}
      </ActionButton>
    </form>
  );
}
