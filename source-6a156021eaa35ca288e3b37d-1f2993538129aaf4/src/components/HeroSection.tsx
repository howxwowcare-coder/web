import { siteConfig } from "@/data/siteConfig";
import { useEffect, useRef } from "react";

// Particle canvas background
function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const particles: Array<{
      x: number; y: number; vx: number; vy: number;
      size: number; opacity: number; color: string;
    }> = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const colors = ["#00d4ff", "#7b2fff", "#00ff88", "#ff6b6b"];
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.6 + 0.1,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.fill();
      });

      // Draw lines between close particles
      ctx.globalAlpha = 1;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.strokeStyle = "#00d4ff";
            ctx.globalAlpha = (1 - dist / 100) * 0.08;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ opacity: 0.7 }}
    />
  );
}

export function HeroSection() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050508]">
      {/* Cinematic background image */}
      <div className="absolute inset-0">
        <img
          src={siteConfig.hero.backgroundImage}
          alt="Digital marketing team"
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050508]/60 via-[#050508]/50 to-[#050508]" />
      </div>

      {/* Animated gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute w-[600px] h-[600px] rounded-full opacity-20"
          style={{
            background: "radial-gradient(circle, #00d4ff 0%, transparent 70%)",
            top: "-150px",
            left: "-100px",
            animation: "floatOrb1 8s ease-in-out infinite",
          }}
        />
        <div
          className="absolute w-[500px] h-[500px] rounded-full opacity-15"
          style={{
            background: "radial-gradient(circle, #7b2fff 0%, transparent 70%)",
            bottom: "-100px",
            right: "-100px",
            animation: "floatOrb2 10s ease-in-out infinite",
          }}
        />
        <div
          className="absolute w-[400px] h-[400px] rounded-full opacity-10"
          style={{
            background: "radial-gradient(circle, #00ff88 0%, transparent 70%)",
            top: "40%",
            right: "20%",
            animation: "floatOrb3 12s ease-in-out infinite",
          }}
        />
      </div>

      {/* Particle canvas */}
      <div className="absolute inset-0">
        <ParticleCanvas />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#00d4ff]/30 bg-[#00d4ff]/5 text-[#00d4ff] text-xs font-bold tracking-widest uppercase mb-8 animate-fadeInUp">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00d4ff] animate-pulse" />
          Premium Digital Marketing Agency
        </div>

        {/* Headline */}
        <h1
          className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.95] tracking-tight mb-6 animate-fadeInUp"
          style={{ animationDelay: "0.1s" }}
        >
          {siteConfig.hero.headline.split(" ").map((word, i) => (
            <span
              key={i}
              className={`inline-block mr-4 ${
                word === "More" || word === "Marketing."
                  ? "text-transparent bg-clip-text bg-gradient-to-r from-[#00d4ff] to-[#7b2fff]"
                  : ""
              }`}
            >
              {word}
            </span>
          ))}
        </h1>

        {/* Subheadline */}
        <p
          className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto leading-relaxed mb-12 animate-fadeInUp"
          style={{ animationDelay: "0.2s" }}
        >
          {siteConfig.hero.subheadline}
        </p>

        {/* CTAs */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fadeInUp"
          style={{ animationDelay: "0.3s" }}
        >
          <button
            onClick={() => handleScroll(siteConfig.hero.cta1.href)}
            className="group relative px-8 py-4 rounded-full bg-gradient-to-r from-[#00d4ff] to-[#7b2fff] text-white font-bold text-base tracking-wide overflow-hidden hover:shadow-[0_0_40px_rgba(0,212,255,0.6)] transition-all duration-300 hover:scale-105"
          >
            <span className="relative z-10">{siteConfig.hero.cta1.label}</span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#7b2fff] to-[#00d4ff] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
          <button
            onClick={() => handleScroll(siteConfig.hero.cta2.href)}
            className="group px-8 py-4 rounded-full border border-white/20 text-white font-bold text-base tracking-wide hover:border-[#00d4ff]/60 hover:bg-[#00d4ff]/10 transition-all duration-300 backdrop-blur-sm"
          >
            <span className="group-hover:text-[#00d4ff] transition-colors duration-300">
              {siteConfig.hero.cta2.label}
            </span>
          </button>
        </div>

        {/* Stats row */}
        <div
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 animate-fadeInUp"
          style={{ animationDelay: "0.4s" }}
        >
          {siteConfig.stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-black text-white mb-1">
                {stat.value}
              </div>
              <div className="text-xs text-white/40 uppercase tracking-widest">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 animate-bounce">
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <svg width="16" height="24" viewBox="0 0 16 24" fill="none">
          <rect x="1" y="1" width="14" height="22" rx="7" stroke="currentColor" strokeWidth="1.5"/>
          <circle cx="8" cy="8" r="2" fill="currentColor">
            <animateMotion dur="1.5s" repeatCount="indefinite" path="M0,0 V8" />
          </circle>
        </svg>
      </div>
    </section>
  );
}
