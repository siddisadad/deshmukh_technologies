import { cn } from "@/lib/utils";

export function Logo({
  className,
  inverted = false,
}: {
  className?: string;
  inverted?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span
        className={cn(
          "relative grid h-10 w-10 place-items-center overflow-hidden rounded-xl",
          inverted ? "bg-white/10 ring-1 ring-cyan/35" : "bg-navy",
        )}
        aria-hidden="true"
      >
        <span className="font-display text-[1.35rem] font-bold leading-none text-cyan">
          D
        </span>
      </span>
      <span className="leading-none">
        <span
          className={cn(
            "block font-display text-[15px] font-bold tracking-[0.18em]",
            inverted ? "text-white" : "text-navy",
          )}
        >
          DESHMUKH
        </span>
        <span
          className={cn(
            "mt-1 block text-[10px] font-semibold tracking-[0.32em]",
            inverted ? "text-cyan" : "text-navy-600",
          )}
        >
          TECHNOLOGIES
        </span>
      </span>
    </span>
  );
}
