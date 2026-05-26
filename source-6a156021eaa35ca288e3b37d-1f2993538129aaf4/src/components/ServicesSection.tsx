import { siteConfig } from "@/data/siteConfig";
import { useEffect, useRef, useState } from "react";

// Icon components for each service
const ServiceIcons: Record<string, React.ReactNode> = {
  social: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
      <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
    </svg>
  ),
  ads: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>
    </svg>
  ),
  web: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
      <rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/>
      <line x1="9" y1="21" x2="9" y2="9"/>
    </svg>
  ),
  brand: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
    </svg>
  ),
  video: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
      <polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/>
    </svg>
  ),
  seo: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
      <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
      <line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>
    </svg>
  ),
};

const cardGlows: Record<string, string> = {
  social: "#00d4ff",
  ads: "#00ff88",
  web: "#7b2fff",
  brand: "#ff6b6b",
  video: "#ff9f43",
  seo: "#ffd93d",
};

function ServiceCard({ service, index }: { service: typeof siteConfig.services[0]; index: number }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const glow = cardGlows[service.icon] || "#00d4ff";

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="group relative p-px rounded-2xl cursor-default transition-all duration-700"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(30px)",
        transitionDelay: `${index * 0.08}s`,
        background: `linear-gradient(135deg, ${glow}22, transparent)`,
      }}
    >
      {/* Glass card */}
      <div
        className="relative h-full rounded-2xl bg-white/[0.03] backdrop-blur-sm border border-white/[0.06] p-7 overflow-hidden transition-all duration-500 group-hover:border-opacity-30 group-hover:bg-white/[0.06]"
        style={{
          borderColor: `${glow}22`,
        }}
      >
        {/* Glow on hover */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"
          style={{
            background: `radial-gradient(circle at 50% 0%, ${glow}15 0%, transparent 70%)`,
          }}
        />

        {/* Icon */}
        <div
          className="relative w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110"
          style={{
            background: `${glow}15`,
            color: glow,
            boxShadow: `0 0 20px ${glow}20`,
          }}
        >
          {ServiceIcons[service.icon]}
        </div>

        <h3 className="text-white font-bold text-lg mb-3 tracking-tight">
          {service.title}
        </h3>
        <p className="text-white/50 text-sm leading-relaxed">
          {service.description}
        </p>

        {/* Bottom accent */}
        <div
          className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-all duration-500"
          style={{ background: `linear-gradient(90deg, transparent, ${glow}, transparent)` }}
        />
      </div>
    </div>
  );
}

export function ServicesSection() {
  return (
    <section id="services" className="relative py-32 bg-[#050508] overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute w-px h-full opacity-5"
          style={{
            left: "25%",
            background: "linear-gradient(to bottom, transparent, #00d4ff, transparent)",
          }}
        />
        <div
          className="absolute w-px h-full opacity-5"
          style={{
            right: "25%",
            background: "linear-gradient(to bottom, transparent, #7b2fff, transparent)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="max-w-2xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#00d4ff]/20 text-[#00d4ff] text-xs font-bold tracking-widest uppercase mb-5">
            <span className="w-1 h-1 rounded-full bg-[#00d4ff]" />
            What We Do
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-4">
            Full-Stack Growth
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00d4ff] to-[#7b2fff]">
              Services
            </span>
          </h2>
          <p className="text-white/50 text-base leading-relaxed">
            Every channel. Every touchpoint. One team obsessed with your growth.
          </p>
        </div>

        {/* Service grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {siteConfig.services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
