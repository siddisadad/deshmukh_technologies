const palettes = {
  cyan: ["#22d3ee", "#0d223d"],
  blue: ["#38bdf8", "#102744"],
  teal: ["#2dd4bf", "#0d243f"],
  indigo: ["#818cf8", "#141b3a"],
  violet: ["#a78bfa", "#1a1438"],
} as const;

export type ProjectVisualKind =
  "dashboard" | "commerce" | "health" | "erp" | "ai";

export function ProjectVisual({
  accent = "cyan",
  title,
  visual = "dashboard",
}: {
  accent?: keyof typeof palettes;
  title: string;
  visual?: ProjectVisualKind;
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
      <circle cx="680" cy="70" r="150" fill={glow} opacity="0.16" />
      <circle cx="90" cy="460" r="130" fill={glow} opacity="0.1" />
      <rect x="40" y="40" width="720" height="440" rx="28" fill={panel} />
      <circle cx="68" cy="68" r="5" fill="#f87171" />
      <circle cx="86" cy="68" r="5" fill="#fbbf24" />
      <circle cx="104" cy="68" r="5" fill="#34d399" />
      <rect
        x="128"
        y="62"
        width="180"
        height="12"
        rx="6"
        fill={glow}
        opacity="0.8"
      />

      {visual === "dashboard" ? <Dashboard glow={glow} /> : null}
      {visual === "commerce" ? <Commerce glow={glow} /> : null}
      {visual === "health" ? <Health glow={glow} /> : null}
      {visual === "erp" ? <Erp glow={glow} /> : null}
      {visual === "ai" ? <Ai glow={glow} /> : null}
    </svg>
  );
}

function Dashboard({ glow }: { glow: string }) {
  return (
    <g>
      <rect
        x="64"
        y="108"
        width="210"
        height="120"
        rx="18"
        fill={glow}
        opacity="0.18"
      />
      <rect
        x="294"
        y="108"
        width="210"
        height="120"
        rx="18"
        fill="white"
        opacity="0.07"
      />
      <rect
        x="524"
        y="108"
        width="196"
        height="120"
        rx="18"
        fill="white"
        opacity="0.05"
      />
      <path
        d="M90 300 C160 240, 240 320, 320 250 S500 180, 700 220"
        fill="none"
        stroke={glow}
        strokeWidth="4"
      />
      <rect
        x="64"
        y="340"
        width="656"
        height="100"
        rx="18"
        fill="black"
        opacity="0.18"
      />
      <rect x="88" y="368" width="160" height="10" rx="5" fill={glow} />
      <rect
        x="88"
        y="392"
        width="420"
        height="8"
        rx="4"
        fill="white"
        opacity="0.14"
      />
    </g>
  );
}

function Commerce({ glow }: { glow: string }) {
  return (
    <g>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect
            x={64 + (i % 4) * 174}
            y="120"
            width="158"
            height="210"
            rx="18"
            fill="white"
            opacity="0.06"
          />
          <rect
            x={80 + (i % 4) * 174}
            y="138"
            width="126"
            height="96"
            rx="12"
            fill={glow}
            opacity={0.18 + i * 0.05}
          />
          <rect
            x={80 + i * 174}
            y="250"
            width="90"
            height="8"
            rx="4"
            fill="white"
            opacity="0.2"
          />
          <rect
            x={80 + i * 174}
            y="270"
            width="60"
            height="8"
            rx="4"
            fill={glow}
            opacity="0.7"
          />
        </g>
      ))}
      <rect
        x="64"
        y="360"
        width="672"
        height="80"
        rx="18"
        fill="black"
        opacity="0.2"
      />
      <rect
        x="88"
        y="388"
        width="220"
        height="24"
        rx="12"
        fill={glow}
        opacity="0.8"
      />
    </g>
  );
}

function Health({ glow }: { glow: string }) {
  return (
    <g>
      <rect
        x="64"
        y="112"
        width="280"
        height="320"
        rx="22"
        fill="white"
        opacity="0.05"
      />
      <circle cx="204" cy="210" r="46" fill={glow} opacity="0.8" />
      <rect
        x="120"
        y="280"
        width="168"
        height="10"
        rx="5"
        fill="white"
        opacity="0.2"
      />
      <rect
        x="140"
        y="304"
        width="128"
        height="8"
        rx="4"
        fill="white"
        opacity="0.12"
      />
      <rect
        x="372"
        y="112"
        width="364"
        height="90"
        rx="18"
        fill={glow}
        opacity="0.16"
      />
      <rect
        x="372"
        y="220"
        width="364"
        height="90"
        rx="18"
        fill="white"
        opacity="0.06"
      />
      <rect
        x="372"
        y="328"
        width="364"
        height="104"
        rx="18"
        fill="white"
        opacity="0.05"
      />
      <path
        d="M400 164 h40 v-18 h24 v18 h40 v24 h-40 v18 h-24 v-18 h-40 z"
        fill={glow}
      />
    </g>
  );
}

function Erp({ glow }: { glow: string }) {
  return (
    <g>
      <rect
        x="64"
        y="112"
        width="160"
        height="320"
        rx="18"
        fill="black"
        opacity="0.2"
      />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={i}
          x="84"
          y={140 + i * 48}
          width="120"
          height="28"
          rx="8"
          fill={i === 1 ? glow : "white"}
          opacity={i === 1 ? 0.85 : 0.08}
        />
      ))}
      <rect
        x="248"
        y="112"
        width="488"
        height="150"
        rx="18"
        fill="white"
        opacity="0.06"
      />
      <rect
        x="272"
        y="140"
        width="120"
        height="80"
        rx="12"
        fill={glow}
        opacity="0.2"
      />
      <rect
        x="412"
        y="140"
        width="120"
        height="80"
        rx="12"
        fill="white"
        opacity="0.08"
      />
      <rect
        x="552"
        y="140"
        width="150"
        height="80"
        rx="12"
        fill="white"
        opacity="0.05"
      />
      <rect
        x="248"
        y="284"
        width="488"
        height="148"
        rx="18"
        fill="black"
        opacity="0.16"
      />
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x="272"
          y={312 + i * 32}
          width={360 - i * 40}
          height="10"
          rx="5"
          fill="white"
          opacity="0.14"
        />
      ))}
    </g>
  );
}

function Ai({ glow }: { glow: string }) {
  return (
    <g>
      <rect
        x="64"
        y="112"
        width="430"
        height="320"
        rx="22"
        fill="white"
        opacity="0.05"
      />
      <rect
        x="88"
        y="140"
        width="240"
        height="54"
        rx="18"
        fill="white"
        opacity="0.08"
      />
      <rect
        x="200"
        y="214"
        width="260"
        height="54"
        rx="18"
        fill={glow}
        opacity="0.22"
      />
      <rect
        x="88"
        y="288"
        width="200"
        height="54"
        rx="18"
        fill="white"
        opacity="0.08"
      />
      <rect x="520" y="112" width="216" height="320" rx="22" fill="#0a1a33" />
      <circle cx="628" cy="200" r="36" fill={glow} opacity="0.85" />
      <rect
        x="552"
        y="260"
        width="152"
        height="10"
        rx="5"
        fill="white"
        opacity="0.18"
      />
      <rect
        x="572"
        y="284"
        width="112"
        height="8"
        rx="4"
        fill="white"
        opacity="0.1"
      />
      <rect
        x="552"
        y="324"
        width="152"
        height="64"
        rx="16"
        fill={glow}
        opacity="0.16"
      />
    </g>
  );
}
