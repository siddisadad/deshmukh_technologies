export function HeroGraphic() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[560px]">
      <div className="absolute inset-[6%] rounded-full bg-cyan/15 blur-3xl" />
      <div className="animate-orbit absolute inset-[4%] rounded-full border border-dashed border-cyan/25" />
      <div className="absolute inset-[16%] rounded-full border border-white/10" />
      <div className="absolute inset-[28%] rounded-full border border-cyan/10" />

      <div className="absolute inset-0 [perspective:1200px]">
        <div className="animate-float-a absolute left-[8%] top-[16%] w-[68%] rounded-[1.6rem] border border-white/15 bg-[#0c223d]/90 p-5 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.55)] backdrop-blur-xl [transform:rotateX(14deg)_rotateY(-18deg)]">
          <div className="mb-4 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-red-400/80" />
            <span className="h-2 w-2 rounded-full bg-amber-300/80" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
            <span className="ml-2 text-[10px] tracking-[0.2em] text-white/40">
              OPERATIONS OS
            </span>
          </div>
          <div className="h-1.5 w-24 rounded-full bg-cyan" />
          <div className="mt-3 h-2 w-40 rounded-full bg-white/15" />
          <div className="mt-5 grid grid-cols-3 gap-3">
            {["Live", "92%", "4.8x"].map((value) => (
              <div
                key={value}
                className="rounded-2xl border border-white/10 bg-white/5 px-3 py-3"
              >
                <p className="text-[10px] text-white/40">Signal</p>
                <p className="mt-1 font-display text-lg text-cyan">{value}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 flex h-16 items-end gap-1.5">
            {[32, 48, 28, 64, 44, 72, 38, 58, 46, 80, 52, 68].map((h, i) => (
              <span
                key={i}
                className="flex-1 rounded-t-md bg-gradient-to-t from-cyan/20 to-cyan"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>

        <div className="animate-float-b absolute right-[6%] top-[28%] w-[38%] rounded-[1.8rem] border border-cyan/30 bg-[#08182c]/95 p-4 shadow-[0_24px_50px_-18px_rgba(0,0,0,0.6)] backdrop-blur-xl [transform:rotateX(10deg)_rotateY(16deg)]">
          <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-white/20" />
          <div className="rounded-2xl bg-cyan/15 p-3">
            <div className="h-2 w-16 rounded-full bg-cyan" />
            <div className="mt-3 h-16 rounded-xl bg-white/10" />
            <div className="mt-3 h-2 w-full rounded-full bg-white/15" />
            <div className="mt-2 h-2 w-2/3 rounded-full bg-white/10" />
          </div>
        </div>

        <div className="animate-float-a absolute bottom-[12%] left-[10%] w-[46%] rounded-2xl border border-white/10 bg-[#0b1e36]/90 px-4 py-3 backdrop-blur-md [animation-delay:1s]">
          <p className="text-[10px] uppercase tracking-[0.18em] text-cyan/80">
            Deploy pipeline
          </p>
          <p className="mt-1 text-sm text-white/80">build · test · release</p>
        </div>
      </div>

      <span className="absolute left-[18%] top-[8%] h-2 w-2 rounded-full bg-cyan shadow-[0_0_18px_#22d3ee]" />
      <span className="absolute right-[20%] bottom-[8%] h-2 w-2 rounded-full bg-electric shadow-[0_0_18px_#38bdf8]" />
      <span className="animate-float-b absolute right-[8%] top-[12%] h-12 w-12 rounded-2xl border border-cyan/30 bg-white/5" />
    </div>
  );
}
