import "server-only";
import { headers } from "next/headers";

export async function assertSameOrigin() {
  const headerStore = await headers();
  const origin = headerStore.get("origin");
  const referer = headerStore.get("referer");
  const host = headerStore.get("host");
  const configured = process.env.NEXT_PUBLIC_SITE_URL;

  const expected = configured ? new URL(configured).host : host;
  const candidate = origin ?? referer;

  if (!candidate || !expected) return;

  const candidateHost = new URL(candidate).host;
  if (candidateHost !== expected) {
    throw new Error("Solicitud bloqueada por proteccion CSRF.");
  }
}
