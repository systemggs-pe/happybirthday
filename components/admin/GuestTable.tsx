import type { AdminGuestRecord } from "@/lib/types";

function badgeClass(status: AdminGuestRecord["status"]) {
  if (status === "confirmed") return "border-phosphor/35 bg-phosphor/10 text-phosphor";
  if (status === "declined") return "border-blood/45 bg-blood/15 text-bone";
  return "border-ember/35 bg-ember/10 text-ember";
}

export function GuestTable({ guests }: { guests: AdminGuestRecord[] }) {
  if (!guests.length) {
    return (
      <div className="rounded-[1.5rem] border border-bone/10 bg-bone/7 p-6 text-sm text-bone/62">
        Aun no hay invitados registrados. Carga invitados o deja que entren por DNI.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-[1.5rem] border border-bone/10 bg-bone/7">
      <table className="min-w-[760px] w-full text-left text-sm">
        <thead className="bg-void/72 text-xs uppercase text-bone/50">
          <tr>
            <th className="px-4 py-3">DNI</th>
            <th className="px-4 py-3">Nombre</th>
            <th className="px-4 py-3">Origen</th>
            <th className="px-4 py-3">Estado</th>
            <th className="px-4 py-3">Nota RSVP</th>
            <th className="px-4 py-3">Actualizado</th>
          </tr>
        </thead>
        <tbody>
          {guests.map((guest) => (
            <tr key={guest.id} className="border-t border-bone/8">
              <td className="px-4 py-3 font-semibold tabular-nums">{guest.dni}</td>
              <td className="max-w-[18rem] px-4 py-3">{guest.fullName}</td>
              <td className="px-4 py-3">{guest.source === "admin" ? "Admin" : "DNI API"}</td>
              <td className="px-4 py-3">
                <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${badgeClass(guest.status)}`}>
                  {guest.status}
                </span>
              </td>
              <td className="max-w-[18rem] px-4 py-3 text-bone/62">{guest.rsvpNote ?? "Sin nota"}</td>
              <td className="px-4 py-3 text-bone/55">
                {new Intl.DateTimeFormat("es-PE", {
                  dateStyle: "short",
                  timeStyle: "short"
                }).format(new Date(guest.updatedAt))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
