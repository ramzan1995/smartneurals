'use client';
import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    // Reduce particle count on mobile for better INP/LCP
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 25 : 60;

    const particles: {x: number;y: number;vx: number;vy: number;size: number;alpha: number;}[] = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 2 + 0.5,
        alpha: Math.random() * 0.5 + 0.1
      });
    }

    let animId: number;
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
        ctx.fillStyle = `rgba(0, 191, 255, ${p.alpha})`;
        ctx.fill();
      });

      // Skip line drawing on mobile for performance
      if (!isMobile) {
        particles.forEach((p1, i) => {
          particles.slice(i + 1).forEach((p2) => {
            const dx = p1.x - p2.x;
            const dy = p1.y - p2.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 120) {
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.strokeStyle = `rgba(0, 191, 255, ${0.08 * (1 - dist / 120)})`;
              ctx.lineWidth = 0.5;
              ctx.stroke();
            }
          });
        });
      }

      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [mounted]);

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-background">
      {/* Canvas particle network — deferred until mounted to avoid CLS */}
      {mounted && (
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true" />
      )}

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none" aria-hidden="true" />

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(0,191,255,0.08) 0%, transparent 70%)' }} aria-hidden="true" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(65,105,225,0.08) 0%, transparent 70%)' }} aria-hidden="true" />

      {/* Noise texture */}
      <div className="absolute inset-0 noise-overlay pointer-events-none opacity-40" aria-hidden="true" />

      <div className="relative z-10 container max-w-7xl mx-auto px-4 sm:px-6 pt-28 sm:pt-32 pb-16 sm:pb-20">
        <div className="flex flex-col items-center text-center space-y-6 sm:space-y-8">

          {/* Badge */}
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-primary/30 glass-dark animate-fade-up"
            style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}>
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse flex-shrink-0" aria-hidden="true" />
            <span className="text-xs uppercase tracking-widest text-primary font-semibold font-mono">
              IMAGINATION. INNOVATION. TECHNOLOGY
            </span>
          </div>

          {/* Main headline — LCP element, no opacity:0 initial state */}
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter leading-none">
            <span className="text-gradient-cyan glow-text-cyan block">Verification.</span>
            <span className="text-foreground block">Validation.</span>
            <span className="text-shimmer block">Victory.</span>
          </h1>

          {/* Tagline */}
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground font-light max-w-2xl leading-relaxed animate-fade-up"
            style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
            India&apos;s specialized verification partner for{' '}
            <span className="text-primary font-medium">AI accelerators</span>,{' '}
            <span className="text-secondary font-medium">Automotive SoCs</span>, and{' '}
            <span className="text-primary font-medium">RISC-V designs</span>.
          </p>

          {/* CTAs — min 44px touch targets */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto animate-fade-up"
            style={{ animationDelay: '0.3s', animationFillMode: 'forwards' }}>
            <Link
              href="/contact"
              className="group relative px-6 sm:px-8 py-4 bg-primary text-primary-foreground font-bold text-sm tracking-widest uppercase overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,191,255,0.5)] rounded-sm min-h-[48px] flex items-center justify-center"
              style={{ willChange: 'transform' }}
            >
              <span className="relative z-10 flex items-center gap-2">
                Start Verification Project
                <Icon name="ArrowRightIcon" size={16} className="group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform origin-left" aria-hidden="true" />
            </Link>
            <Link
              href="/services"
              className="px-6 sm:px-8 py-4 border border-primary/40 text-primary font-semibold text-sm tracking-widest uppercase hover:border-primary hover:bg-primary/10 transition-all duration-300 rounded-sm min-h-[48px] flex items-center justify-center"
            >
              Explore Services
            </Link>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-12 pt-6 sm:pt-8 w-full animate-fade-up"
            style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}>
            {[
              { val: '10+', label: 'Verification Projects' },
              { val: '3', label: 'Core Service Verticals' },
              { val: '100%', label: 'Coverage Closure Rate' },
              { val: 'ISO 26262', label: 'Automotive Ready' },
            ].map((s) => (
              <div key={s.label} className="text-center group cursor-default">
                <span className="block text-2xl sm:text-3xl font-extrabold text-gradient-cyan group-hover:glow-text-cyan transition-all">
                  {s.val}
                </span>
                <span className="block text-xs text-muted-foreground uppercase tracking-wider mt-1 font-mono leading-tight">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none" style={{ background: 'linear-gradient(to top, #0A1628, transparent)' }} aria-hidden="true" />

      {/* SVG circuit decoration */}
      <svg className="absolute bottom-0 left-0 w-full h-24 pointer-events-none opacity-20" viewBox="0 0 1440 96" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,48 L120,48 L140,28 L300,28 L320,48 L480,48 L500,68 L700,68 L720,48 L900,48 L920,28 L1100,28 L1120,48 L1440,48" fill="none" stroke="#00BFFF" strokeWidth="1" />
        <circle cx="140" cy="28" r="3" fill="#00BFFF" />
        <circle cx="320" cy="48" r="3" fill="#00BFFF" />
        <circle cx="500" cy="68" r="3" fill="#00BFFF" />
        <circle cx="720" cy="48" r="3" fill="#00BFFF" />
        <circle cx="920" cy="28" r="3" fill="#00BFFF" />
        <circle cx="1120" cy="48" r="3" fill="#00BFFF" />
      </svg>
    </section>
  );
}
