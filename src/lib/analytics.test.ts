import { describe, expect, it } from "vitest";
import { compactUtm, readUtmFromSearch } from "@/lib/analytics";

describe("UTM helpers", () => {
  it("reads campaign parameters from a query string", () => {
    expect(readUtmFromSearch("?utm_source=linkedin&utm_medium=social")).toEqual(
      {
        utmSource: "linkedin",
        utmMedium: "social",
      },
    );
  });

  it("drops empty values", () => {
    expect(compactUtm({ utmSource: "  ", utmCampaign: "spring" })).toEqual({
      utmCampaign: "spring",
    });
  });
});
