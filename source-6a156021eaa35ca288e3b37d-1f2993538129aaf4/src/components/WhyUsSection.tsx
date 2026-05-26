import { siteConfig } from "@/data/siteConfig";
import { useEffect, useRef, useState } from "react";

export function WhyUsSection() {
  const [visible, setVisible] = useState<boolean[]>(
    new Array(siteConfig.whyUs.length).fill(false)
  );

  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers = refs.current.map((ref, i) => {
      if (!ref) return null;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisible((prev) => {
              const next = [...prev];
              next[i] = true;
              return next;
            });
          }
        },
        { threshold: 0.2 }
      );
      observer.observe(ref);
      return observer;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, []);

  return (
    <section id="why" className="relative py-32 bg-[#050508] overflow-hidden">
      {/* Decorative bg */}
      <div
        className="absolute top-0 right-0 w-1/2 h-full pointer-events-none opacity-30"
        style={{
          background:
            "radial-gradient(ellipse 60% 80% at 100% 50%, rgba(123,47,255,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: sticky header */}
          <div className="lg:sticky lg:top-32">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#7b2fff]/30 text-[#b06aff] text-xs font-bold tracking-widest uppercase mb-5">
              <span className="w-1 h-1 rounded-full bg-[#b06aff]" />
              Why JUSTDOWOW
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-6">
              We Think Like
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#b06aff] to-[#00d4ff]">
                Partners,
              </span>
              <br />
              Not Vendors.
            </h2>
            <p className="text-white/50 text-base leading-relaxed mb-8">
              Most agencies take the brief and disappear. We stay in the trenches
              with you — strategizing, executing, and iterating until your numbers
              move.
            </p>

            {/* Visual accent */}
            <div className="relative w-full max-w-sm rounded-2xl overflow-hidden border border-white/5 bg-white/[0.02] p-6">
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle at 50% 50%, rgba(123,47,255,0.08) 0%, transparent 70%)",
                }}
              />
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#7b2fff]/20 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#b06aff" strokeWidth="1.5" className="w-5 h-5">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  </svg>
                </div>
                <div>
                  <div className="text-white font-bold text-sm">Result Guarantee</div>
                  <div className="text-white/40 text-xs">We work until it works.</div>
                </div>
              </div>
              <div className="flex gap-2">
                {["Strategy", "Content", "Ads", "SEO", "Analytics"].map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-full text-xs text-white/60 border border-white/10 bg-white/5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: feature list */}
          <div className="space-y-5">
            {siteConfig.whyUs.map((item, i) => (
              <div
                key={item.number}
                ref={(el) => { refs.current[i] = el; }}
                className="group relative p-6 rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:border-[#7b2fff]/30 hover:bg-[#7b2fff]/[0.04] transition-all duration-500 cursor-default"
                style={{
                  opacity: visible[i] ? 1 : 0,
                  transform: visible[i] ? "translateX(0)" : "translateX(30px)",
                  transition: `opacity 0.6s ease ${i * 0.08}s, transform 0.6s ease ${i * 0.08}s, border-color 0.3s ease, background 0.3s ease`,
                }}
              >
                <div className="flex items-start gap-5">
                  <span
                    className="text-4xl font-black leading-none select-none shrink-0"
                    style={{
                      WebkitTextStroke: "1px rgba(123,47,255,0.3)",
                      color: "transparent",
                    }}
                  >
                    {item.number}
                  </span>
                  <div>
                    <h3 className="text-white font-bold text-base mb-1.5 group-hover:text-[#b06aff] transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-white/50 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
