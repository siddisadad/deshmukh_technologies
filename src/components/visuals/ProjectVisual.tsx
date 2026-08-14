const palettes = {
  cyan: ["#22d3ee", "#0d223d"],
  blue: ["#38bdf8", "#102744"],
  teal: ["#2dd4bf", "#0d243f"],
  indigo: ["#818cf8", "#141b3a"],
  violet: ["#a78bfa", "#1a1438"],
} as const;

export function ProjectVisual({
  accent = "cyan",
  title,
}: {
  accent?: keyof typeof palettes;
  title: string;
}) {
  const [glow, panel] = palettes[accent];

  return (
    <svg
      viewBox="0 0 800 520"
      className="h-full w-full"
      role="img"
      aria-label={`${title} product visual`}
    >
      <rect width="800" height="520" fill="#071322" />
      <circle cx="680" cy="70" r="140" fill={glow} opacity="0.16" />
      <circle cx="80" cy="460" r="120" fill={glow} opacity="0.1" />
      <rect x="56" y="54" width="688" height="412" rx="28" fill={panel} />
      <rect x="84" y="84" width="160" height="14" rx="7" fill={glow} />
      <rect x="84" y="116" width="280" height="10" rx="5" fill="white" opacity="0.18" />
      <rect x="84" y="168" width="210" height="120" rx="18" fill={glow} opacity="0.16" />
      <rect x="310" y="168" width="210" height="120" rx="18" fill="white" opacity="0.07" />
      <rect x="536" y="168" width="176" height="120" rx="18" fill="white" opacity="0.05" />
      <rect x="84" y="312" width="628" height="118" rx="18" fill="black" opacity="0.18" />
      <rect x="108" y="340" width="180" height="10" rx="5" fill={glow} opacity="0.8" />
      <rect x="108" y="366" width="420" height="8" rx="4" fill="white" opacity="0.14" />
      <rect x="108" y="388" width="300" height="8" rx="4" fill="white" opacity="0.1" />
    </svg>
  );
}
