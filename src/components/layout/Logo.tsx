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
          inverted ? "bg-white/10 ring-1 ring-cyan/30" : "bg-navy",
        )}
        aria-hidden="true"
      >
        <svg viewBox="0 0 40 40" className="h-7 w-7">
          <path
            d="M11 10h10.5c5.2 0 8.5 3.1 8.5 7.6 0 2.8-1.4 5.1-3.7 6.4L32 30h-5.4l-5.3-5.8H16V30h-5V10zm5 4.2v6.4h5.2c2.6 0 4.1-1.4 4.1-3.2s-1.5-3.2-4.1-3.2H16z"
            fill={inverted ? "#22d3ee" : "#22d3ee"}
          />
        </svg>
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
