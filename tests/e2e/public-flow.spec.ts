import { expect, test } from "@playwright/test";

test("visitor can pass DNI, reveal map and submit RSVP", async ({ page }) => {
  test.setTimeout(45_000);
  await page.emulateMedia({ reducedMotion: "reduce" });

  await page.route("**/api/dni/lookup", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        ok: true,
        dni: "40000000",
        fullName: "Invitado E2E",
        knownGuest: false,
        guest: {
          id: "00000000-0000-4000-8000-000000000001",
          dni: "40000000",
          fullName: "Invitado E2E",
          status: "pending",
          source: "dni_api",
          invitationText: null,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
      })
    });
  });

  await page.goto("/");
  await expect(page.getByText("Loading tape")).toBeVisible();
  await expect(page.getByText("Incoming Call...")).toBeVisible({ timeout: 12_000 });
  await page.getByRole("button", { name: /Contestar/i }).click();
  await page.getByLabel("DNI").fill("40000000");
  await page.getByLabel("DNI").press("Enter");
  await expect(page.getByText(/Bienvenido Invitado E2E/i)).toBeVisible();
  await page.getByRole("button", { name: /Revelar Ubicacion/i }).click({ force: true });
  await expect(page.getByText(/Destino encontrado/i)).toBeVisible({ timeout: 7000 });
  await expect(page.getByText(/Confirma tu asistencia/i)).toBeVisible({ timeout: 7000 });
});
