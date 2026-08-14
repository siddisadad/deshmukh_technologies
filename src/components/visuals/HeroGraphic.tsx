export function HeroGraphic() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[540px]">
      <div className="absolute inset-[8%] rounded-[2.2rem] bg-gradient-to-br from-cyan/20 via-transparent to-electric/10 blur-2xl" />

      <div className="animate-orbit absolute inset-[6%] rounded-full border border-dashed border-cyan/20" />
      <div className="absolute inset-[18%] rounded-full border border-white/10" />

      <svg
        viewBox="0 0 520 520"
        className="relative z-10 h-full w-full"
        role="img"
        aria-label="Abstract technology illustration of connected software systems"
      >
        <defs>
          <linearGradient id="panel" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#123056" />
            <stop offset="100%" stopColor="#0b1d36" />
          </linearGradient>
          <linearGradient id="glow" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
          <filter id="soft">
            <feDropShadow dx="0" dy="18" stdDeviation="16" floodColor="#04101f" floodOpacity="0.45" />
          </filter>
        </defs>

        <circle cx="260" cy="260" r="8" fill="#22d3ee" />
        <circle cx="260" cy="260" r="22" fill="none" stroke="#22d3ee" strokeOpacity="0.25" />

        <g filter="url(#soft)">
          <rect x="86" y="118" width="250" height="168" rx="22" fill="url(#panel)" stroke="rgba(255,255,255,0.12)" />
          <rect x="106" y="140" width="88" height="10" rx="5" fill="#22d3ee" opacity="0.85" />
          <rect x="106" y="162" width="160" height="8" rx="4" fill="white" opacity="0.18" />
          <rect x="106" y="180" width="120" height="8" rx="4" fill="white" opacity="0.12" />
          <rect x="106" y="214" width="64" height="42" rx="10" fill="#22d3ee" opacity="0.18" />
          <rect x="180" y="214" width="64" height="42" rx="10" fill="#38bdf8" opacity="0.16" />
          <rect x="254" y="214" width="58" height="42" rx="10" fill="white" opacity="0.08" />
        </g>

        <g className="origin-center" filter="url(#soft)">
          <rect x="286" y="214" width="148" height="210" rx="26" fill="url(#panel)" stroke="rgba(34,211,238,0.28)" />
          <rect x="308" y="236" width="104" height="12" rx="6" fill="#67e8f9" opacity="0.8" />
          <rect x="308" y="262" width="104" height="78" rx="14" fill="white" opacity="0.08" />
          <circle cx="360" cy="300" r="18" fill="url(#glow)" opacity="0.9" />
          <rect x="308" y="356" width="104" height="8" rx="4" fill="white" opacity="0.16" />
          <rect x="308" y="374" width="72" height="8" rx="4" fill="white" opacity="0.1" />
        </g>

        <g filter="url(#soft)">
          <rect x="70" y="318" width="176" height="92" rx="18" fill="#0d223d" stroke="rgba(255,255,255,0.1)" />
          <rect x="90" y="340" width="46" height="8" rx="4" fill="#22d3ee" />
          <rect x="90" y="358" width="132" height="6" rx="3" fill="white" opacity="0.16" />
          <rect x="90" y="374" width="98" height="6" rx="3" fill="white" opacity="0.1" />
        </g>

        <path
          d="M260 260 L360 300"
          stroke="#22d3ee"
          strokeOpacity="0.35"
          strokeDasharray="4 6"
        />
        <path
          d="M260 260 L158 240"
          stroke="#38bdf8"
          strokeOpacity="0.28"
          strokeDasharray="4 6"
        />
      </svg>

      <span className="animate-float-a absolute left-[8%] top-[12%] h-14 w-14 rounded-2xl border border-cyan/30 bg-white/5 backdrop-blur-md" />
      <span className="animate-float-b absolute right-[6%] top-[22%] h-10 w-10 rounded-full border border-electric/40 bg-cyan/20" />
      <span className="animate-float-a absolute bottom-[14%] right-[18%] h-8 w-16 rounded-full bg-gradient-to-r from-cyan/40 to-electric/20 blur-[1px]" />
      <span className="absolute left-[18%] top-[8%] h-2 w-2 rounded-full bg-cyan shadow-[0_0_16px_#22d3ee]" />
      <span className="absolute right-[24%] bottom-[10%] h-2 w-2 rounded-full bg-electric shadow-[0_0_16px_#38bdf8]" />
    </div>
  );
}
