import Link from "next/link";
import { AdminNav } from "@/components/admin/AdminNav";
import { AdminStats } from "@/components/admin/AdminStats";
import { GuestTable } from "@/components/admin/GuestTable";
import { getEventSettings } from "@/lib/repositories/event-settings";
import { getGuestStats, listGuests } from "@/lib/repositories/guests";
import { requireAdminSession } from "@/lib/security/session";
import { formatEventDateTime } from "@/lib/utils/text";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  await requireAdminSession();
  const [settings, stats, guests] = await Promise.all([getEventSettings(), getGuestStats(), listGuests()]);
  const formatted = formatEventDateTime(settings.eventStartsAt, settings.eventTimezone);

  return (
    <main className="min-h-dvh px-4 py-6 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <AdminNav />
        <div className="grid gap-6">
          <section className="rounded-[1.8rem] border border-bone/10 bg-bone/7 p-6">
            <p className="text-xs font-semibold uppercase text-phosphor">Evento activo</p>
            <div className="mt-3 grid gap-3 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <h2 className="font-display text-5xl font-bold leading-none">{settings.eventTitle}</h2>
                <p className="mt-3 text-bone/62">
                  {formatted.date}, {formatted.time}. {settings.venueName}
                </p>
              </div>
              <Link
                href="/admin/settings"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-bone/12 px-4 py-2 text-sm font-semibold text-bone/78 transition duration-300 hover:bg-bone/10"
              >
                Editar evento
              </Link>
            </div>
          </section>

          <AdminStats stats={stats} />

          <section className="grid gap-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase text-bone/50">Ultimos registros</p>
                <h2 className="font-display text-4xl font-bold leading-none">Invitados</h2>
              </div>
              <Link
                href="/admin/export.csv"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-bone px-4 py-2 text-sm font-semibold text-void transition duration-300 hover:bg-phosphor"
              >
                Exportar CSV
              </Link>
            </div>
            <GuestTable guests={guests.slice(0, 8)} />
          </section>
        </div>
      </div>
    </main>
  );
}
