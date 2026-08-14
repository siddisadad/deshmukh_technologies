import { afterEach, describe, expect, it } from "vitest";
import { postgresSsl } from "@/lib/leads/postgres";

describe("postgresSsl", () => {
  afterEach(() => {
    delete process.env.DATABASE_SSL;
  });

  it("disables SSL for localhost by default", () => {
    expect(postgresSsl("postgres://u:p@localhost:5432/db")).toBe(false);
  });

  it("verifies certificates for remote hosts by default", () => {
    expect(postgresSsl("postgres://u:p@db.example.com:5432/db")).toEqual({
      rejectUnauthorized: true,
    });
  });

  it("allows noverify when a provider requires it", () => {
    process.env.DATABASE_SSL = "noverify";
    expect(postgresSsl("postgres://u:p@db.example.com:5432/db")).toEqual({
      rejectUnauthorized: false,
    });
  });
});
