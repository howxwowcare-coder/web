import { siteConfig } from "@/data/siteConfig";
import { useEffect, useRef, useState } from "react";

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} viewBox="0 0 12 12" className="w-3.5 h-3.5 fill-[#ffd93d]">
          <polygon points="6 1 7.5 4.5 11 4.5 8.5 7 9.5 11 6 9 2.5 11 3.5 7 1 4.5 4.5 4.5" />
        </svg>
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const total = siteConfig.testimonials.length;

  const startAuto = () => {
    intervalRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % total);
    }, 5000);
  };

  useEffect(() => {
    startAuto();
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, []);

  const goTo = (i: number) => {
    setActive(i);
    if (intervalRef.current) clearInterval(intervalRef.current);
    startAuto();
  };

  const t = siteConfig.testimonials[active];

  return (
    <section className="relative py-32 overflow-hidden" style={{
      background: "linear-gradient(180deg, #050508 0%, #07070f 100%)"
    }}>
      {/* Bg glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(0,212,255,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#ffd93d]/20 text-[#ffd93d] text-xs font-bold tracking-widest uppercase mb-5">
            <span className="w-1 h-1 rounded-full bg-[#ffd93d]" />
            Client Love
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Brands That
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffd93d] to-[#ff9f43]">
              Grew With Us
            </span>
          </h2>
        </div>

        {/* Active testimonial */}
        <div className="relative">
          <div
            key={active}
            className="relative rounded-3xl border border-white/[0.07] bg-white/[0.03] backdrop-blur-sm p-10 md:p-14 text-center overflow-hidden"
            style={{ animation: "testimonialFadeIn 0.5s ease" }}
          >
            {/* Glow */}
            <div
              className="absolute inset-0 pointer-events-none rounded-3xl"
              style={{
                background: "radial-gradient(circle at 50% 0%, rgba(0,212,255,0.04) 0%, transparent 60%)",
              }}
            />

            {/* Quote mark */}
            <div
              className="text-8xl font-black leading-none mb-4 select-none"
              style={{
                color: "transparent",
                WebkitTextStroke: "1px rgba(0,212,255,0.15)",
                lineHeight: 0.8,
              }}
            >
              "
            </div>

            <StarRating count={t.rating} />

            <blockquote className="mt-6 mb-8 text-xl md:text-2xl text-white/80 font-medium leading-relaxed max-w-2xl mx-auto">
              "{t.text}"
            </blockquote>

            {/* Author */}
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00d4ff] to-[#7b2fff] flex items-center justify-center text-white font-black text-sm">
                {t.avatar}
              </div>
              <div className="text-left">
                <div className="text-white font-bold text-sm">{t.name}</div>
                <div className="text-white/40 text-xs">{t.role}</div>
              </div>
            </div>
          </div>

          {/* Dots */}
          <div className="flex items-center justify-center gap-2.5 mt-8">
            {siteConfig.testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === active
                    ? "w-8 bg-[#00d4ff]"
                    : "w-1.5 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>

          {/* Prev/next */}
          <div className="flex justify-center gap-3 mt-6">
            <button
              onClick={() => goTo((active - 1 + total) % total)}
              className="w-10 h-10 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all duration-200 flex items-center justify-center text-white/60 hover:text-white"
            >
              <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                <path d="M10 4L6 8l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>
            <button
              onClick={() => goTo((active + 1) % total)}
              className="w-10 h-10 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all duration-200 flex items-center justify-center text-white/60 hover:text-white"
            >
              <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
