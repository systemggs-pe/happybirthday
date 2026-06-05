import { AdminNav } from "@/components/admin/AdminNav";
import { SettingsForm } from "@/components/admin/SettingsForm";
import { getEventSettings } from "@/lib/repositories/event-settings";
import { requireAdminSession } from "@/lib/security/session";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  await requireAdminSession();
  const settings = await getEventSettings();

  return (
    <main className="min-h-dvh px-4 py-6 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-5xl">
        <AdminNav />
        <section className="rounded-[1.8rem] border border-bone/10 bg-bone/7 p-6">
          <p className="text-xs font-semibold uppercase text-phosphor">Configuracion</p>
          <h2 className="mt-2 font-display text-5xl font-bold leading-none">Datos del evento</h2>
          <p className="mt-3 text-sm leading-relaxed text-bone/62">
            Estos datos alimentan la invitacion publica, countdown, ruta y mapa.
          </p>
          <div className="mt-6">
            <SettingsForm settings={settings} />
          </div>
        </section>
      </div>
    </main>
  );
}
