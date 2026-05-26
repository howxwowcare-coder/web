import { siteConfig } from "@/data/siteConfig";
import { useEffect, useRef, useState } from "react";

function AnimatedCounter({ target, suffix = "" }: { target: string; suffix?: string }) {
  const [display, setDisplay] = useState("0");
  const ref = useRef<HTMLSpanElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    // Extract numeric part
    const numeric = parseFloat(target.replace(/[^0-9.]/g, ""));
    const prefix = target.match(/^[^0-9.]*/)?.[0] || "";
    const sfx = target.match(/[^0-9.]+$/)?.[0] || "";
    let start = 0;
    const duration = 2000;
    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * numeric;
      const formatted = Number.isInteger(numeric)
        ? Math.floor(current).toLocaleString()
        : current.toFixed(1);
      setDisplay(prefix + formatted + sfx);
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [started, target]);

  return <span ref={ref}>{display}</span>;
}

const colorMap: Record<string, { text: string; glow: string; border: string; bg: string }> = {
  cyan: {
    text: "#00d4ff",
    glow: "rgba(0,212,255,0.3)",
    border: "rgba(0,212,255,0.2)",
    bg: "rgba(0,212,255,0.05)",
  },
  lime: {
    text: "#00ff88",
    glow: "rgba(0,255,136,0.3)",
    border: "rgba(0,255,136,0.2)",
    bg: "rgba(0,255,136,0.05)",
  },
  violet: {
    text: "#b06aff",
    glow: "rgba(176,106,255,0.3)",
    border: "rgba(176,106,255,0.2)",
    bg: "rgba(176,106,255,0.05)",
  },
  amber: {
    text: "#ffd93d",
    glow: "rgba(255,217,61,0.3)",
    border: "rgba(255,217,61,0.2)",
    bg: "rgba(255,217,61,0.05)",
  },
};

export function GrowthSection() {
  return (
    <section id="growth" className="relative py-32 overflow-hidden" style={{
      background: "linear-gradient(180deg, #050508 0%, #07070f 50%, #050508 100%)"
    }}>
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 80% 50% at 50% 50%, rgba(0,212,255,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#00ff88]/20 text-[#00ff88] text-xs font-bold tracking-widest uppercase mb-5">
            <span className="w-1 h-1 rounded-full bg-[#00ff88]" />
            Growth Showcase
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Numbers That
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ff88] to-[#00d4ff]">
              Don't Lie
            </span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Across 340+ campaigns, these are the averages. Your brand's results will vary — but they will grow.
          </p>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
          {siteConfig.growthStats.map((stat, i) => {
            const c = colorMap[stat.color] || colorMap.cyan;
            return (
              <div
                key={i}
                className="relative rounded-2xl p-7 border text-center group hover:scale-105 transition-all duration-500"
                style={{
                  background: c.bg,
                  borderColor: c.border,
                  boxShadow: `0 0 0 0 ${c.glow}`,
                }}
              >
                <div
                  className="text-5xl font-black mb-2 tabular-nums"
                  style={{ color: c.text, textShadow: `0 0 30px ${c.glow}` }}
                >
                  <AnimatedCounter target={stat.value} />
                </div>
                <div className="text-white font-bold text-sm mb-1">{stat.metric}</div>
                <div className="text-white/40 text-xs">{stat.period}</div>

                {/* Glow bg on hover */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ boxShadow: `0 0 40px ${c.glow} inset` }}
                />
              </div>
            );
          })}
        </div>

        {/* Before/After analytics visual */}
        <div className="relative rounded-3xl overflow-hidden border border-white/5 bg-white/[0.02] p-8 md:p-12">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: "radial-gradient(circle at 70% 50%, rgba(0,212,255,0.04) 0%, transparent 60%)",
            }}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-[#00d4ff] text-xs font-bold tracking-widest uppercase mb-4">
                Before JUSTDOWOW
              </div>
              <div className="space-y-4">
                {[
                  { label: "Monthly Reach", value: 12, max: 100, color: "#666" },
                  { label: "Engagement Rate", value: 8, max: 100, color: "#666" },
                  { label: "Lead Volume", value: 15, max: 100, color: "#666" },
                  { label: "ROAS", value: 20, max: 100, color: "#666" },
                ].map((bar) => (
                  <div key={bar.label}>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="text-white/50">{bar.label}</span>
                      <span className="text-white/30">{bar.value}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/5">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${bar.value}%`, background: bar.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Divider */}
            <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2 z-10">
              <div className="w-px h-16 bg-gradient-to-b from-transparent via-[#00d4ff] to-transparent" />
              <div className="w-8 h-8 rounded-full border border-[#00d4ff]/40 bg-[#050508] flex items-center justify-center">
                <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="#00d4ff" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>
              <div className="w-px h-16 bg-gradient-to-b from-[#00d4ff] via-[#00d4ff] to-transparent" />
            </div>

            <div>
              <div className="text-[#00ff88] text-xs font-bold tracking-widest uppercase mb-4">
                After JUSTDOWOW
              </div>
              <div className="space-y-4">
                {[
                  { label: "Monthly Reach", value: 87, color: "#00d4ff" },
                  { label: "Engagement Rate", value: 74, color: "#00ff88" },
                  { label: "Lead Volume", value: 91, color: "#7b2fff" },
                  { label: "ROAS", value: 83, color: "#ffd93d" },
                ].map((bar) => (
                  <div key={bar.label}>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="text-white/70">{bar.label}</span>
                      <span className="font-bold" style={{ color: bar.color }}>{bar.value}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-1000"
                        style={{
                          width: `${bar.value}%`,
                          background: `linear-gradient(90deg, ${bar.color}aa, ${bar.color})`,
                          boxShadow: `0 0 10px ${bar.color}60`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
