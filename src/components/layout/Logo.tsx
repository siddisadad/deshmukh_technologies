import { cn } from "@/lib/utils";

function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M9.5 6.5h14.2C31.6 6.5 38 13.2 38 21.2S31.6 36 23.7 36H9.5V6.5Zm8.2 7.2v14.6h5.7c4.7 0 8.2-3.2 8.2-7.3s-3.5-7.3-8.2-7.3h-5.7Z"
      />
    </svg>
  );
}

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
          inverted ? "bg-white/10 text-cyan ring-1 ring-cyan/35" : "bg-navy text-cyan",
        )}
        aria-hidden="true"
      >
        <Mark className="h-[22px] w-[22px]" />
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
