export function ArchitectureGraphic() {
  return (
    <svg
      viewBox="0 0 560 640"
      className="h-full w-full"
      role="img"
      aria-label="Abstract graphic of layered technology architecture"
    >
      <defs>
        <linearGradient id="arch" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#123056" />
          <stop offset="100%" stopColor="#081526" />
        </linearGradient>
      </defs>
      <rect width="560" height="640" rx="36" fill="#06101f" />
      <circle cx="430" cy="90" r="90" fill="#22d3ee" opacity="0.12" />
      <circle cx="90" cy="540" r="110" fill="#38bdf8" opacity="0.1" />

      <rect
        x="64"
        y="86"
        width="432"
        height="120"
        rx="24"
        fill="url(#arch)"
        stroke="rgba(34,211,238,0.25)"
      />
      <rect x="88" y="114" width="140" height="12" rx="6" fill="#22d3ee" />
      <rect
        x="88"
        y="140"
        width="280"
        height="8"
        rx="4"
        fill="white"
        opacity="0.16"
      />
      <rect
        x="88"
        y="160"
        width="200"
        height="8"
        rx="4"
        fill="white"
        opacity="0.1"
      />

      <rect
        x="64"
        y="230"
        width="200"
        height="160"
        rx="24"
        fill="#0d223d"
        stroke="rgba(255,255,255,0.08)"
      />
      <rect
        x="296"
        y="230"
        width="200"
        height="160"
        rx="24"
        fill="#0d223d"
        stroke="rgba(34,211,238,0.2)"
      />
      <rect x="88" y="258" width="90" height="10" rx="5" fill="#67e8f9" />
      <rect
        x="88"
        y="284"
        width="150"
        height="70"
        rx="12"
        fill="white"
        opacity="0.06"
      />
      <rect x="320" y="258" width="90" height="10" rx="5" fill="#38bdf8" />
      <rect
        x="320"
        y="284"
        width="150"
        height="70"
        rx="12"
        fill="#22d3ee"
        opacity="0.12"
      />

      <rect
        x="64"
        y="416"
        width="432"
        height="150"
        rx="24"
        fill="#0a1a33"
        stroke="rgba(255,255,255,0.08)"
      />
      <circle cx="120" cy="491" r="22" fill="#22d3ee" />
      <rect
        x="160"
        y="470"
        width="250"
        height="10"
        rx="5"
        fill="white"
        opacity="0.2"
      />
      <rect
        x="160"
        y="494"
        width="180"
        height="8"
        rx="4"
        fill="white"
        opacity="0.12"
      />
    </svg>
  );
}
