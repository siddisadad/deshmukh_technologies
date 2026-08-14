import { describe, expect, it, vi } from "vitest";
import { persistUtm } from "@/lib/analytics";
import { utf8ByteLength } from "@/lib/http";

describe("utf8ByteLength", () => {
  it("counts UTF-8 bytes rather than string length", () => {
    expect(utf8ByteLength("é")).toBe(2);
    expect(utf8ByteLength("a")).toBe(1);
  });
});

describe("persistUtm", () => {
  it("does not throw when sessionStorage is unavailable", () => {
    const spy = vi
      .spyOn(Storage.prototype, "setItem")
      .mockImplementation(() => {
        throw new Error("quota");
      });
    expect(() => persistUtm({ utmSource: "linkedin" })).not.toThrow();
    spy.mockRestore();
  });
});
