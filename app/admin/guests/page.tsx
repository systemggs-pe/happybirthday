import { AdminNav } from "@/components/admin/AdminNav";
import { GuestForm } from "@/components/admin/GuestForm";
import { GuestTable } from "@/components/admin/GuestTable";
import { listGuests } from "@/lib/repositories/guests";
import { requireAdminSession } from "@/lib/security/session";

export const dynamic = "force-dynamic";

export default async function AdminGuestsPage() {
  await requireAdminSession();
  const guests = await listGuests();

  return (
    <main className="min-h-dvh px-4 py-6 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <AdminNav />
        <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
          <section className="rounded-[1.8rem] border border-bone/10 bg-bone/7 p-6">
            <p className="text-xs font-semibold uppercase text-phosphor">Registro manual</p>
            <h2 className="mt-2 font-display text-4xl font-bold leading-none">Agregar invitado</h2>
            <div className="mt-6">
              <GuestForm />
            </div>
          </section>
          <section className="grid content-start gap-4">
            <div>
              <p className="text-xs font-semibold uppercase text-bone/50">Lista completa</p>
              <h2 className="font-display text-4xl font-bold leading-none">Invitados registrados</h2>
            </div>
            <GuestTable guests={guests} />
          </section>
        </div>
      </div>
    </main>
  );
}
