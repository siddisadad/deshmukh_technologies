import { expect, test } from "@playwright/test";

test.describe("Contact form", () => {
  test("shows validation errors when submitted empty", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: "Send Enquiry" }).click();
    await expect(page.getByText("Please enter your full name.")).toBeVisible();
    await expect(
      page.getByText("Please enter a valid business email address."),
    ).toBeVisible();
  });

  test("submits a valid enquiry", async ({ page }) => {
    await page.route("**/api/contact", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          message:
            "Thank you. Your enquiry has been received. We typically reply within one business day.",
        }),
      });
    });

    await page.goto("/contact");
    await page.getByLabel("Full Name").fill("Ada Lovelace");
    await page.getByLabel("Business Email").fill("ada@example.com");
    await page.getByLabel("Phone Number").fill("+91 98811 56655");
    await page.getByLabel("Company Name").fill("Analytical Engines");
    await page
      .getByLabel("Service Required")
      .selectOption("Custom Software Development");
    await page.getByLabel("Project Budget").selectOption("₹5 Lakh – ₹15 Lakh");
    await page
      .getByLabel("Project Description")
      .fill(
        "We need an operations platform for approvals and reporting across two teams.",
      );
    await page.getByRole("button", { name: "Send Enquiry" }).click();
    await expect(
      page.getByText("Thank you. Your enquiry has been received"),
    ).toBeVisible();
  });
});
