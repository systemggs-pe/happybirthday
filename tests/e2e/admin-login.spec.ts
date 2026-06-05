import { expect, test } from "@playwright/test";

test("admin login accepts development fallback password", async ({ page }) => {
  await page.goto("/admin/login");
  await expect(page.getByRole("heading", { name: /Admin Room/i })).toBeVisible();
  const password = page.getByLabel("Clave admin");
  await password.fill("admin12345");
  await password.press("Enter");
  await expect(page).toHaveURL(/\/admin$/, { timeout: 15_000 });
  await expect(page.getByText(/Scary Birthday Admin/i)).toBeVisible();
});
