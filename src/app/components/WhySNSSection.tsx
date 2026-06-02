'use client';
import React, { useEffect, useRef, useState } from 'react';
import Icon from '@/components/ui/AppIcon';

const stats = [
  { val: 10, suffix: '+', label: 'Verification Projects Delivered', icon: 'CheckBadgeIcon' },
  { val: 3, suffix: '', label: 'Specialized Service Verticals', icon: 'CubeTransparentIcon' },
  { val: 100, suffix: '%', label: 'Coverage Closure Achieved', icon: 'ChartBarIcon' },
  { val: 15, suffix: '+', label: 'Engineers Placed Globally', icon: 'UserGroupIcon' },
];

const reasons = [
  {
    title: 'Domain-Specific Expertise',
    desc: 'We focus exclusively on verification — not a side service, but our entire identity. Deep expertise in UVM, SystemVerilog, and RISC-V compliance.',
    icon: 'CpuChipIcon',
    accent: 'from-cyan-500/20 to-blue-500/10',
  },
  {
    title: 'ISO 26262 Ready',
    desc: 'Automotive SoC verification with full functional safety compliance per ISO 26262:2018 (2nd edition). We understand ASIL decomposition, ASIL-B through ASIL-D requirements, and build testbenches that satisfy them.',
    icon: 'ShieldCheckIcon',
    accent: 'from-emerald-500/20 to-cyan-500/10',
  },
  {
    title: "India\'s RISC-V Pioneer",
    desc: "Engaged with India's growing RISC-V ecosystem including IIT Madras's SHAKTI processor project (India's first indigenous RISC-V processor) and government-backed initiatives under the India Semiconductor Mission (ISM).",
    icon: 'CommandLineIcon',
    accent: 'from-violet-500/20 to-blue-500/10',
  },
  {
    title: 'Training & Placement',
    desc: 'We train the next generation of verification engineers with hands-on UVM and RISC-V projects, and place them in leading semiconductor companies globally.',
    icon: 'AcademicCapIcon',
    accent: 'from-amber-500/20 to-orange-500/10',
  },
];

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let start = 0;
          const duration = 1500;
          const step = (target / duration) * 16;
          const timer = setInterval(() => {
            start += step;
            if (start >= target) { setCount(target); clearInterval(timer); }
            else setCount(Math.floor(start));
          }, 16);
        }
      },
      { threshold: 0.5 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function WhySNSSection() {
  return (
    <section className="py-20 sm:py-28 relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #0A1628 0%, #0D1F3C 50%, #0A1628 100%)' }}>
      {/* Background decorations */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" aria-hidden="true" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(0,191,255,0.06) 0%, transparent 70%)' }} aria-hidden="true" />

      <div className="container max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section header */}
        <div className="text-center mb-14 sm:mb-20">
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-primary mb-4">
            <span className="w-6 h-px bg-primary/60 inline-block" />
            Why Choose SNS
            <span className="w-6 h-px bg-primary/60 inline-block" />
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tighter text-foreground leading-tight">
            Built for <span className="text-gradient-cyan">Silicon Precision</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Trusted by semiconductor teams for rigorous, domain-focused verification that meets the highest industry standards.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5 mb-14 sm:mb-20">
          {stats.map((s) => (
            <div
              key={s.label}
              className="relative rounded-2xl p-5 sm:p-7 text-center group overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10"
              style={{ background: 'rgba(13,31,60,0.7)', border: '1px solid rgba(0,191,255,0.12)' }}
            >
              {/* Hover glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl" style={{ background: 'radial-gradient(circle at 50% 0%, rgba(0,191,255,0.08) 0%, transparent 70%)' }} />
              <div className="relative z-10">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300" style={{ background: 'rgba(0,191,255,0.1)', border: '1px solid rgba(0,191,255,0.2)' }}>
                  <Icon name={s.icon as 'CheckBadgeIcon'} size={20} className="text-primary" />
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold text-gradient-cyan mb-1 tabular-nums">
                  <CountUp target={s.val} suffix={s.suffix} />
                </div>
                <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider leading-snug mt-1">{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Reasons grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {reasons.map((r, i) => (
            <div
              key={r.title}
              className="relative rounded-2xl p-6 sm:p-8 group overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10"
              style={{ background: 'rgba(13,31,60,0.7)', border: '1px solid rgba(0,191,255,0.12)' }}
            >
              {/* Accent gradient bg */}
              <div className={`absolute inset-0 bg-gradient-to-br ${r.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl`} />
              {/* Top border highlight */}
              <div className="absolute top-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: 'linear-gradient(90deg, transparent, rgba(0,191,255,0.4), transparent)' }} />

              <div className="relative z-10 flex gap-5">
                <div
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300"
                  style={{ background: 'rgba(0,191,255,0.1)', border: '1px solid rgba(0,191,255,0.25)' }}
                >
                  <Icon name={r.icon as 'CpuChipIcon'} size={22} className="text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-mono text-primary/50 tabular-nums">0{i + 1}</span>
                    <h3 className="text-base sm:text-lg font-bold text-foreground">{r.title}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{r.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}