import { describe, expect, it } from "vitest";
import { rateLimit, resetRateLimitForTests } from "@/lib/rate-limit";

describe("rateLimit", () => {
  it("allows a burst then blocks", () => {
    resetRateLimitForTests();
    expect(rateLimit("test-ip", 2, 60_000).ok).toBe(true);
    expect(rateLimit("test-ip", 2, 60_000).ok).toBe(true);
    const blocked = rateLimit("test-ip", 2, 60_000);
    expect(blocked.ok).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);
  });
});
