import Link from "next/link";
import { LogOut } from "lucide-react";
import { logoutAction } from "@/app/admin/login/actions";

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/settings", label: "Evento" },
  { href: "/admin/guests", label: "Invitados" },
  { href: "/admin/export.csv", label: "CSV" }
];

export function AdminNav() {
  return (
    <header className="mb-8 flex flex-col gap-4 rounded-[1.6rem] border border-bone/12 bg-bone/7 p-4 shadow-bevel sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-xs font-semibold uppercase text-phosphor">Panel privado</p>
        <h1 className="font-display text-3xl font-bold leading-none">Scary Birthday Admin</h1>
      </div>
      <nav className="flex flex-wrap items-center gap-2" aria-label="Admin">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="min-h-11 rounded-full border border-bone/10 px-4 py-2 text-sm font-semibold text-bone/76 transition duration-300 hover:bg-bone/10"
          >
            {link.label}
          </Link>
        ))}
        <form action={logoutAction}>
          <button
            type="submit"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-blood/35 bg-blood/12 px-4 py-2 text-sm font-semibold text-bone transition duration-300 hover:bg-blood/22"
          >
            Salir <LogOut size={15} strokeWidth={1.6} />
          </button>
        </form>
      </nav>
    </header>
  );
}
