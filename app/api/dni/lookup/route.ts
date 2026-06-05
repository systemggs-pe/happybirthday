import { NextResponse, type NextRequest } from "next/server";
import { lookupDniWithProvider } from "@/lib/dni/adapter";
import { findGuestByDni, upsertGuestFromDni } from "@/lib/repositories/guests";
import { checkRateLimit } from "@/lib/repositories/rate-limit";
import { dniSchema } from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function clientKey(request: NextRequest) {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "local"
  );
}

export async function POST(request: NextRequest) {
  try {
    const rate = await checkRateLimit("dni_lookup", clientKey(request), 12, 60);
    if (!rate.allowed) {
      return NextResponse.json(
        { ok: false, message: "Demasiados intentos. Espera un minuto y vuelve a probar." },
        { status: 429, headers: { "Retry-After": "60" } }
      );
    }

    const body = (await request.json()) as unknown;
    const parsed = dniSchema.safeParse((body as { dni?: unknown })?.dni);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, message: parsed.error.issues[0]?.message ?? "DNI no valido." },
        { status: 400 }
      );
    }

    const dni = parsed.data;
    const existing = await findGuestByDni(dni);
    if (existing) {
      return NextResponse.json({
        ok: true,
        dni,
        fullName: existing.fullName,
        guest: existing,
        knownGuest: true
      });
    }

    const lookup = await lookupDniWithProvider(dni);
    if (!lookup.ok) {
      return NextResponse.json(lookup, { status: lookup.status ?? 502 });
    }

    const guest = await upsertGuestFromDni({
      dni,
      fullName: lookup.fullName,
      raw: lookup.raw
    });

    return NextResponse.json({
      ok: true,
      dni,
      fullName: lookup.fullName,
      guest,
      knownGuest: false
    });
  } catch (error) {
    console.error("DNI lookup failed", error);
    return NextResponse.json(
      { ok: false, message: "No pudimos validar el DNI. Intentalo otra vez." },
      { status: 500 }
    );
  }
}
