import { describe, expect, it } from "vitest";
import {
  emptyContactForm,
  normalizeContactForm,
  validateContactForm,
  contactRequestSchema,
} from "@/lib/validations";

const valid = {
  fullName: "Ada Lovelace",
  email: "ada@example.com",
  phone: "+91 98811 56655",
  company: "Analytical Engines",
  service: "Custom Software Development",
  budget: "₹5 Lakh – ₹15 Lakh",
  description:
    "We need an operations platform for approvals and reporting across two teams.",
};

describe("validateContactForm", () => {
  it("accepts a complete enquiry", () => {
    expect(validateContactForm(valid)).toEqual({});
  });

  it("rejects missing fields", () => {
    const errors = validateContactForm(emptyContactForm);
    expect(errors.fullName).toBeTruthy();
    expect(errors.email).toBeTruthy();
    expect(errors.phone).toBeTruthy();
    expect(errors.company).toBeTruthy();
    expect(errors.service).toBeTruthy();
    expect(errors.budget).toBeTruthy();
    expect(errors.description).toBeTruthy();
  });

  it("rejects an invalid email", () => {
    expect(validateContactForm({ ...valid, email: "not-an-email" }).email).toBe(
      "Please enter a valid business email address.",
    );
  });

  it("enforces description length", () => {
    expect(
      validateContactForm({ ...valid, description: "Too short" }).description,
    ).toBeTruthy();
  });
});

describe("normalizeContactForm", () => {
  it("does not throw on empty or non-object bodies", () => {
    expect(normalizeContactForm(undefined).fullName).toBe("");
    expect(normalizeContactForm(null).email).toBe("");
  });
});

describe("contactRequestSchema", () => {
  it("accepts metadata fields", () => {
    const result = contactRequestSchema.safeParse({
      ...valid,
      source: "website",
      landingPage: "/contact?utm_source=linkedin",
      utmSource: "linkedin",
    });
    expect(result.success).toBe(true);
  });
});
