import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";

export function Section({
  id,
  children,
  className,
  tone = "white",
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
  tone?: "white" | "ice" | "navy";
}) {
  const tones = {
    white: "bg-white",
    ice: "bg-ice",
    navy: "bg-navy text-white",
  };

  return (
    <section
      id={id}
      className={cn("relative overflow-x-clip py-20 sm:py-24 lg:py-28", tones[tone], className)}
    >
      <Container>{children}</Container>
    </section>
  );
}
