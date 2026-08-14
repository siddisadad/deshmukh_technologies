import { afterEach, describe, expect, it } from "vitest";
import { POST } from "@/app/api/contact/route";
import { memoryList, memoryReset } from "@/lib/leads/memory";
import { resetRateLimitForTests } from "@/lib/rate-limit";

const validBody = {
  fullName: "Ada Lovelace",
  email: "ada@example.com",
  phone: "+91 98811 56655",
  company: "Analytical Engines",
  service: "Custom Software Development",
  budget: "₹5 Lakh – ₹15 Lakh",
  description:
    "We need an operations platform for approvals and reporting across two teams.",
  formStartedAt: Date.now() - 5_000,
  website: "",
  source: "website",
  landingPage: "/contact",
};

function request(body: unknown, ip = "203.0.113.10") {
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-forwarded-for": ip,
    },
    body: JSON.stringify(body),
  });
}

describe("POST /api/contact", () => {
  afterEach(() => {
    memoryReset();
    resetRateLimitForTests();
  });

  it("persists a valid lead", async () => {
    const response = await POST(request(validBody));
    expect(response.status).toBe(200);
    const leads = memoryList();
    expect(leads).toHaveLength(1);
    expect(leads[0]?.email).toBe("ada@example.com");
    expect(leads[0]?.status).toBe("NEW");
  });

  it("returns field errors for an incomplete body", async () => {
    const response = await POST(request({}));
    expect(response.status).toBe(400);
    const payload = (await response.json()) as {
      errors?: Record<string, string>;
    };
    expect(payload.errors?.fullName).toBeTruthy();
    expect(memoryList()).toHaveLength(0);
  });

  it("does not persist honeypot submissions", async () => {
    const response = await POST(
      request(
        { ...validBody, website: "https://spam.example" },
        "203.0.113.11",
      ),
    );
    expect(response.status).toBe(200);
    expect(memoryList()).toHaveLength(0);
  });

  it("rejects oversized UTF-8 bodies even without Content-Length", async () => {
    const response = await POST(
      new Request("http://localhost/api/contact", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-forwarded-for": "203.0.113.13",
        },
        body: JSON.stringify({ description: "é".repeat(40_000) }),
      }),
    );
    expect(response.status).toBe(413);
  });
});
