import { expect, test } from "@playwright/test";

test.describe("Homepage", () => {
  test("shows the studio headline and primary CTA", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", {
        name: "Transforming Ideas Into Powerful Digital Solutions",
      }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Start a Project" }).first(),
    ).toBeVisible();
    await expect(page.locator("#main")).toBeVisible();
  });
});

test.describe("Navigation", () => {
  test("reaches core marketing pages", async ({ page }) => {
    await page.goto("/");
    await page
      .getByRole("navigation", { name: "Primary" })
      .getByRole("link", { name: "Services" })
      .click();
    await expect(page).toHaveURL(/\/services/);
    await expect(
      page.getByRole("heading", { name: "Our Technology Services" }),
    ).toBeVisible();
  });
});

test.describe("Services and projects", () => {
  test("opens a representative solution", async ({ page }) => {
    await page.goto("/projects");
    await expect(
      page.getByRole("heading", { name: "Representative solutions" }),
    ).toBeVisible();
    await page.getByRole("link", { name: "View solution" }).first().click();
    await expect(page).toHaveURL(/\/projects\//);
    await expect(
      page.getByText("Representative Solution").first(),
    ).toBeVisible();
  });
});

test.describe("Blog and careers", () => {
  test("opens a blog article", async ({ page }) => {
    await page.goto("/blog");
    await page
      .getByRole("link", { name: "Architecture That Grows With You" })
      .click();
    await expect(page).toHaveURL(/\/blog\/architecture-that-grows-with-you/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Architecture That Grows With You",
    );
  });

  test("opens a career role", async ({ page }) => {
    await page.goto("/careers");
    await page
      .getByRole("link", { name: "Senior Full-Stack Engineer" })
      .click();
    await expect(page).toHaveURL(/\/careers\/senior-full-stack-engineer/);
    await expect(page.getByText("How to apply")).toBeVisible();
  });
});

test.describe("404", () => {
  test("renders the not-found page", async ({ page }) => {
    const response = await page.goto("/this-page-does-not-exist");
    expect(response?.status()).toBe(404);
    await expect(
      page.getByRole("heading", { name: "This page is not on the map." }),
    ).toBeVisible();
  });
});
