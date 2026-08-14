import { describe, expect, it } from "vitest";
import {
  rateLimit,
  rateLimitSizeForTests,
  resetRateLimitForTests,
} from "@/lib/rate-limit";

describe("rateLimit", () => {
  it("allows a burst then blocks", () => {
    resetRateLimitForTests();
    expect(rateLimit("test-ip", 2, 60_000).ok).toBe(true);
    expect(rateLimit("test-ip", 2, 60_000).ok).toBe(true);
    const blocked = rateLimit("test-ip", 2, 60_000);
    expect(blocked.ok).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);
  });

  it("prunes buckets before the map can grow without bound", () => {
    resetRateLimitForTests();
    for (let index = 0; index < 520; index += 1) {
      rateLimit(`ip-${index}`, 5, 60_000);
    }
    expect(rateLimitSizeForTests()).toBeLessThanOrEqual(500);
  });
});
