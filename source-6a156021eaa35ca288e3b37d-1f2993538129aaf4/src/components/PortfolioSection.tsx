import { siteConfig } from "@/data/siteConfig";
import { useState } from "react";

export function PortfolioSection() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="portfolio" className="relative py-32 bg-[#050508] overflow-hidden">
      {/* Subtle top glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px pointer-events-none"
        style={{
          background: "linear-gradient(90deg, transparent, #00d4ff40, #7b2fff40, transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#ffd93d]/20 text-[#ffd93d] text-xs font-bold tracking-widest uppercase mb-5">
              <span className="w-1 h-1 rounded-full bg-[#ffd93d]" />
              Portfolio
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
              Work That
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffd93d] to-[#ff9f43]">
                Speaks Loud
              </span>
            </h2>
          </div>
          <p className="text-white/40 text-sm max-w-xs leading-relaxed">
            A selection of campaigns, creatives, and brand transformations.
          </p>
        </div>

        {/* Portfolio grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {siteConfig.portfolio.map((project) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-2xl cursor-pointer"
              onMouseEnter={() => setHovered(project.id)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Dark overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-[#050508]/40 to-transparent" />

                {/* Color accent overlay */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                  style={{ background: project.color }}
                />

                {/* Hover glow border */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ boxShadow: `inset 0 0 0 1.5px ${project.color}60` }}
                />

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div
                    className="text-xs font-bold tracking-widest uppercase mb-2 transition-all duration-300"
                    style={{ color: project.color }}
                  >
                    {project.category}
                  </div>
                  <h3 className="text-white font-black text-xl mb-2">
                    {project.title}
                  </h3>

                  {/* Result badge */}
                  <div
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0"
                    style={{
                      background: `${project.color}20`,
                      color: project.color,
                      border: `1px solid ${project.color}40`,
                    }}
                  >
                    <svg viewBox="0 0 12 12" fill="none" className="w-3 h-3">
                      <path d="M1 9L5 5L7 7L11 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                    {project.result}
                  </div>
                </div>

                {/* View more icon */}
                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-y-2 group-hover:translate-y-0">
                  <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                    <path d="M4 12L12 4M12 4H7M12 4V9" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button
            onClick={() => {
              const el = document.querySelector("#contact");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full border border-white/10 text-white/70 hover:text-white hover:border-[#ffd93d]/40 hover:bg-[#ffd93d]/5 transition-all duration-300 text-sm font-medium"
          >
            Want results like these?
            <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
