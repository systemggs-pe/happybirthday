import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/LoginForm";
import { getAdminSession } from "@/lib/security/session";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const session = await getAdminSession();
  if (session) redirect("/admin");

  return (
    <main className="grid min-h-dvh place-items-center px-4 py-8">
      <section className="w-full max-w-md rounded-[2rem] border border-bone/12 bg-bone/7 p-1.5 shadow-bevel">
        <div className="rounded-[calc(2rem-0.375rem)] bg-void/82 p-6">
          <p className="text-xs font-semibold uppercase text-phosphor">Acceso restringido</p>
          <h1 className="mt-2 font-display text-5xl font-bold leading-none">Admin Room</h1>
          <p className="mt-3 text-sm leading-relaxed text-bone/62">
            Gestiona evento, invitados y confirmaciones sin exponer secretos en el cliente.
          </p>
          <div className="mt-6">
            <LoginForm />
          </div>
        </div>
      </section>
    </main>
  );
}
