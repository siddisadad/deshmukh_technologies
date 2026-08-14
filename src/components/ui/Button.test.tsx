import type { ReactNode } from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Button } from "@/components/ui/Button";

vi.mock("next/link", () => ({
  default: ({
    children,
    href,
    ...props
  }: {
    children: ReactNode;
    href: string;
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

describe("Button", () => {
  it("renders a link for internal hrefs", () => {
    render(<Button href="/contact">Start a Project</Button>);
    expect(
      screen.getByRole("link", { name: "Start a Project" }),
    ).toHaveAttribute("href", "/contact");
  });

  it("renders a native button for submit actions", () => {
    render(
      <Button type="submit" disabled>
        Send Enquiry
      </Button>,
    );
    expect(screen.getByRole("button", { name: "Send Enquiry" })).toBeDisabled();
  });
});
