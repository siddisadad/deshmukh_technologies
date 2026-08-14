import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FaqList } from "@/components/sections/FaqList";

describe("FaqList", () => {
  it("renders questions as expandable summaries", () => {
    render(<FaqList />);
    expect(
      screen.getByText("How do engagements typically start?"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("How quickly will you respond to an enquiry?"),
    ).toBeInTheDocument();
  });
});
