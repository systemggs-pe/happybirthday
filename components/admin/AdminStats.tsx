import type { GuestStats } from "@/lib/types";

const items: Array<{ key: keyof GuestStats; label: string }> = [
  { key: "total", label: "Registrados" },
  { key: "confirmed", label: "Confirmados" },
  { key: "pending", label: "Pendientes" },
  { key: "declined", label: "Rechazados" }
];

export function AdminStats({ stats }: { stats: GuestStats }) {
  return (
    <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <div key={item.key} className="rounded-[1.5rem] border border-bone/10 bg-bone/7 p-5">
          <p className="text-xs font-semibold uppercase text-bone/52">{item.label}</p>
          <p className="mt-3 font-display text-5xl font-bold leading-none text-bone tabular-nums">
            {stats[item.key]}
          </p>
        </div>
      ))}
    </section>
  );
}
