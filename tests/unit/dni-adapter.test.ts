import { describe, expect, it } from "vitest";
import { normalizeDniPayload } from "@/lib/dni/adapter";

describe("DNI adapter", () => {
  it("normalizes direct full name payloads", () => {
    const result = normalizeDniPayload("40000000", { nombreCompleto: "ANA TEST USER" });

    expect(result.ok).toBe(true);
    if (result.ok) expect(result.fullName).toBe("ANA TEST USER");
  });

  it("normalizes split name payloads", () => {
    const result = normalizeDniPayload("40000000", {
      nombres: "Ana Maria",
      apellidoPaterno: "Prueba",
      apellidoMaterno: "Final"
    });

    expect(result.ok).toBe(true);
    if (result.ok) expect(result.fullName).toBe("Ana Maria Prueba Final");
  });

  it("returns a useful error for unknown payload shapes", () => {
    const result = normalizeDniPayload("40000000", { ok: true });

    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.status).toBe(422);
  });
});
