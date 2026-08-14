const palettes = ["#22d3ee", "#38bdf8", "#67e8f9", "#818cf8"];

export function Avatar({
  initials,
  className = "h-12 w-12",
}: {
  initials: string;
  className?: string;
}) {
  const hue = initials.charCodeAt(0) % palettes.length;

  return (
    <span
      className={`grid place-items-center rounded-full bg-navy text-sm font-semibold text-white ${className}`}
      style={{ boxShadow: `0 0 0 2px ${palettes[hue]}33` }}
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}
