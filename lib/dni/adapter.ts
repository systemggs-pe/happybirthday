import "server-only";

type DniAdapterResult =
  | { ok: true; dni: string; fullName: string; raw: unknown }
  | { ok: false; status?: number; message: string };

function extractName(payload: unknown): string | null {
  if (!payload || typeof payload !== "object") return null;
  const record = payload as Record<string, unknown>;

  const direct = [
    record.fullName,
    record.full_name,
    record.nombreCompleto,
    record.nombre_completo,
    record.razonSocial,
    record.name
  ].find((value) => typeof value === "string" && value.trim().length > 2);

  if (typeof direct === "string") return direct.trim();

  const first = [record.nombres, record.nombre, record.firstName]
    .filter((value): value is string => typeof value === "string")
    .join(" ");
  const last = [
    record.apellidoPaterno,
    record.apellido_paterno,
    record.apellidoMaterno,
    record.apellido_materno,
    record.lastName
  ]
    .filter((value): value is string => typeof value === "string")
    .join(" ");

  const combined = `${first} ${last}`.replace(/\s+/g, " ").trim();
  if (combined.length > 2) return combined;

  for (const value of Object.values(record)) {
    if (value && typeof value === "object") {
      const nested = extractName(value);
      if (nested) return nested;
    }
  }

  return null;
}

export function normalizeDniPayload(dni: string, payload: unknown): DniAdapterResult {
  const fullName = extractName(payload);
  if (!fullName) {
    return {
      ok: false,
      status: 422,
      message: "La API respondio, pero no envio un nombre reconocible."
    };
  }

  return {
    ok: true,
    dni,
    fullName,
    raw: payload
  };
}

export async function lookupDniWithProvider(dni: string): Promise<DniAdapterResult> {
  const baseUrl = process.env.NEXT_PUBLIC_DNI_API_URL?.replace(/\/+$/, "");
  const apiKey = process.env.DNI_API_KEY;

  if (!baseUrl || !apiKey) {
    if (process.env.NODE_ENV === "production") {
      return {
        ok: false,
        status: 503,
        message: "La consulta de DNI no esta configurada."
      };
    }

    return {
      ok: true,
      dni,
      fullName: `Invitado Demo ${dni.slice(-3)}`,
      raw: { demo: true, dni }
    };
  }

  const response = await fetch(`${baseUrl}/${dni}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    cache: "no-store"
  });

  if (!response.ok) {
    return {
      ok: false,
      status: response.status,
      message:
        response.status === 404
          ? "No encontramos ese DNI en la consulta externa."
          : "La consulta de DNI fallo. Intentalo otra vez."
    };
  }

  const payload = (await response.json()) as unknown;
  return normalizeDniPayload(dni, payload);
}
