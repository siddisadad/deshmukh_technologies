import { describe, expect, it } from "vitest";
import { cn, formatPhoneE164, formatPhoneHref } from "@/lib/utils";

describe("cn", () => {
  it("joins truthy class names", () => {
    expect(cn("a", false, "b", undefined)).toBe("a b");
  });
});

describe("phone helpers", () => {
  it("builds a tel href", () => {
    expect(formatPhoneHref("+91 98811 56655")).toBe("tel:+919881156655");
  });

  it("normalizes a 10-digit Indian number to E.164", () => {
    expect(formatPhoneE164("9881156655")).toBe("+919881156655");
  });
});
