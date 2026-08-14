export function TeamGraphic() {
  return (
    <svg
      viewBox="0 0 640 520"
      className="h-full w-full"
      role="img"
      aria-label="Illustration of a software team collaborating around digital systems"
    >
      <defs>
        <linearGradient id="desk" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#102744" />
          <stop offset="100%" stopColor="#0a1a33" />
        </linearGradient>
        <linearGradient id="screen" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#163a5f" />
          <stop offset="100%" stopColor="#0d243f" />
        </linearGradient>
      </defs>
      <rect width="640" height="520" rx="36" fill="#071527" />
      <rect x="36" y="36" width="568" height="448" rx="28" fill="url(#desk)" />
      <rect
        x="70"
        y="78"
        width="300"
        height="190"
        rx="18"
        fill="url(#screen)"
        stroke="#22d3ee"
        strokeOpacity="0.25"
      />
      <rect x="92" y="100" width="110" height="10" rx="5" fill="#22d3ee" />
      <rect
        x="92"
        y="124"
        width="210"
        height="8"
        rx="4"
        fill="white"
        opacity="0.2"
      />
      <rect
        x="92"
        y="144"
        width="176"
        height="8"
        rx="4"
        fill="white"
        opacity="0.12"
      />
      <rect
        x="92"
        y="176"
        width="72"
        height="54"
        rx="10"
        fill="#22d3ee"
        opacity="0.2"
      />
      <rect
        x="176"
        y="176"
        width="72"
        height="54"
        rx="10"
        fill="#38bdf8"
        opacity="0.18"
      />
      <rect
        x="260"
        y="176"
        width="72"
        height="54"
        rx="10"
        fill="white"
        opacity="0.08"
      />

      <rect
        x="392"
        y="78"
        width="176"
        height="248"
        rx="22"
        fill="#0d223d"
        stroke="rgba(255,255,255,0.1)"
      />
      <circle cx="480" cy="150" r="28" fill="#22d3ee" opacity="0.85" />
      <rect
        x="418"
        y="198"
        width="124"
        height="10"
        rx="5"
        fill="white"
        opacity="0.2"
      />
      <rect
        x="430"
        y="218"
        width="100"
        height="8"
        rx="4"
        fill="white"
        opacity="0.12"
      />
      <rect
        x="418"
        y="248"
        width="124"
        height="48"
        rx="12"
        fill="#22d3ee"
        opacity="0.16"
      />

      <rect x="70" y="292" width="300" height="150" rx="18" fill="#0d223d" />
      <rect x="92" y="316" width="80" height="10" rx="5" fill="#67e8f9" />
      <rect
        x="92"
        y="342"
        width="250"
        height="8"
        rx="4"
        fill="white"
        opacity="0.14"
      />
      <rect
        x="92"
        y="362"
        width="210"
        height="8"
        rx="4"
        fill="white"
        opacity="0.1"
      />
      <rect
        x="92"
        y="390"
        width="120"
        height="28"
        rx="14"
        fill="#22d3ee"
        opacity="0.25"
      />

      <circle cx="132" cy="454" r="18" fill="#f8d2b0" />
      <circle cx="188" cy="454" r="18" fill="#e0b089" />
      <circle cx="244" cy="454" r="18" fill="#c98b63" />
      <rect x="300" y="440" width="86" height="28" rx="14" fill="#22d3ee" />
    </svg>
  );
}
