'use client';
import React, { useEffect, useRef, useState } from 'react';
import Icon from '@/components/ui/AppIcon';

const steps = [
  {
    num: '01',
    title: 'Requirements Analysis',
    desc: 'We begin with a deep-dive into your design spec, architecture documents, and verification goals. Understanding your DUT\'s corner cases is step zero.',
    detail: 'Deliverable: Verification Plan (VP), Coverage model definition, Testbench architecture proposal.',
    icon: 'DocumentMagnifyingGlassIcon',
    color: '#00BFFF',
    tag: 'Discovery',
  },
  {
    num: '02',
    title: 'Testbench Development',
    desc: 'SystemVerilog/UVM testbench construction with reusable agents, scoreboards, and reference models. Built to scale, not just to pass.',
    detail: 'Deliverable: Fully functional UVM testbench, Assertion library, Constrained-random test suite.',
    icon: 'CodeBracketIcon',
    color: '#4169E1',
    tag: 'Build',
  },
  {
    num: '03',
    title: 'Coverage Closure',
    desc: 'Systematic closure of functional, code, and assertion coverage. We don\'t stop at 90% — we drive to 100% of the defined coverage model.',
    detail: 'Deliverable: Coverage reports, Regression suite, Waiver documentation.',
    icon: 'ChartBarIcon',
    color: '#00E5FF',
    tag: 'Verify',
  },
  {
    num: '04',
    title: 'Sign-off & Handover',
    desc: 'Post-silicon validation planning, emulation/FPGA prototyping support, and complete documentation handover for your team.',
    detail: 'Deliverable: Verification closure report, Post-silicon plan, Full testbench source with documentation.',
    icon: 'CheckBadgeIcon',
    color: '#00BFFF',
    tag: 'Deliver',
  },
];

export default function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers = stepRefs.current.map((el, i) => {
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveStep(i); },
        { rootMargin: '-30% 0px -30% 0px' }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, []);

  return (
    <section className="bg-card border-y border-border relative overflow-hidden" id="process">
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />

      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="pt-16 pb-10 lg:pb-0 text-center lg:text-left">
          <span className="text-xs font-mono uppercase tracking-widest text-primary mb-3 block">Our Process</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tighter text-shimmer">
            How The Work<br className="hidden sm:block" />{' '}
            <span className="text-muted-foreground">Gets Done</span>
          </h2>
        </div>

        {/* Mobile / Tablet: Step Progress Bar */}
        <div className="flex items-center justify-center gap-2 py-6 lg:hidden">
          {steps.map((s, i) => (
            <button
              key={s.num}
              onClick={() => stepRefs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
              className="flex flex-col items-center gap-1 group"
            >
              <div
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center border-2 transition-all duration-300 text-xs font-mono font-bold"
                style={{
                  borderColor: activeStep === i ? s.color : 'rgba(122,156,192,0.3)',
                  background: activeStep === i ? `${s.color}20` : 'transparent',
                  color: activeStep === i ? s.color : '#7A9CC0',
                }}
              >
                {s.num}
              </div>
              <span
                className="text-[9px] sm:text-[10px] font-mono uppercase tracking-wider hidden sm:block transition-colors duration-300"
                style={{ color: activeStep === i ? s.color : '#7A9CC0' }}
              >
                {s.tag}
              </span>
            </button>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row">

          {/* Sticky left panel — desktop only */}
          <div className="hidden lg:flex lg:w-5/12 xl:w-1/2 lg:sticky lg:top-0 lg:h-screen flex-col justify-center py-0 pr-12 xl:pr-16 border-r border-border">

            {/* Step nav */}
            <div className="border-l border-border/40 pl-6 space-y-4 relative mb-8">
              <div
                className="absolute top-0 left-[-1px] w-[2px] h-3 bg-primary animate-pulse"
                style={{ boxShadow: '0 0 8px #00BFFF' }}
              />
              {steps.map((s, i) => (
                <button
                  key={s.num}
                  onClick={() => stepRefs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
                  className={`block text-left transition-all duration-500 w-full ${activeStep === i ? 'opacity-100' : 'opacity-35 hover:opacity-65'}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono w-6 shrink-0" style={{ color: activeStep === i ? s.color : '#7A9CC0' }}>{s.num}</span>
                    <span className={`text-sm font-semibold uppercase tracking-wider ${activeStep === i ? 'text-foreground' : 'text-muted-foreground'}`}>{s.title}</span>
                    <span
                      className="text-xs px-2 py-0.5 rounded-full font-mono ml-auto shrink-0 transition-all duration-300"
                      style={{
                        background: activeStep === i ? `${s.color}20` : 'transparent',
                        color: activeStep === i ? s.color : 'transparent',
                        border: `1px solid ${activeStep === i ? s.color + '40' : 'transparent'}`,
                      }}
                    >
                      {s.tag}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* Visual panel */}
            <div className="w-full aspect-video glass-dark border border-border rounded-xl relative overflow-hidden flex items-center justify-center">
              <div
                className="absolute inset-0 pointer-events-none transition-all duration-700"
                style={{ background: `radial-gradient(circle at center, ${steps[activeStep].color}18 0%, transparent 70%)` }}
              />
              <div className="text-center relative z-10 px-6">
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4 border transition-all duration-500"
                  style={{ background: `${steps[activeStep].color}15`, borderColor: `${steps[activeStep].color}40` }}
                >
                  <Icon name={steps[activeStep].icon as 'DocumentMagnifyingGlassIcon'} size={28} style={{ color: steps[activeStep].color }} />
                </div>
                <span className="text-xs font-mono uppercase tracking-widest" style={{ color: steps[activeStep].color }}>
                  {steps[activeStep].tag}
                </span>
                <p className="text-sm text-muted-foreground mt-3 max-w-xs mx-auto font-mono leading-relaxed">
                  {steps[activeStep].detail}
                </p>
              </div>
            </div>
          </div>

          {/* Scrolling right — all breakpoints */}
          <div className="lg:w-7/12 xl:w-1/2">
            <div className="h-[8vh] hidden lg:block" />

            {steps.map((s, i) => (
              <div
                key={s.num}
                ref={(el) => { stepRefs.current[i] = el; }}
                className="min-h-[55vh] sm:min-h-[50vh] lg:min-h-[60vh] flex flex-col justify-center py-10 sm:py-12 lg:px-14 xl:px-16 border-b border-border relative"
                data-step={i}
              >
                {/* Large background number */}
                <span
                  className="text-7xl sm:text-8xl font-black opacity-[0.04] absolute -left-1 -top-3 select-none font-mono pointer-events-none"
                  style={{ color: s.color }}
                >
                  {s.num}
                </span>

                <div className="relative z-10">
                  {/* Step header */}
                  <div className="flex items-center gap-2 sm:gap-3 mb-5 flex-wrap">
                    <div
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center shrink-0 border"
                      style={{ background: `${s.color}15`, borderColor: `${s.color}40` }}
                    >
                      <Icon name={s.icon as 'DocumentMagnifyingGlassIcon'} size={18} style={{ color: s.color }} />
                    </div>
                    <span className="text-xs font-mono uppercase tracking-widest" style={{ color: s.color }}>
                      {s.num}
                    </span>
                    <span
                      className="text-xs px-2.5 py-0.5 rounded-full font-mono border"
                      style={{ color: s.color, borderColor: `${s.color}40`, background: `${s.color}10` }}
                    >
                      {s.tag}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4 tracking-tight leading-snug">
                    {s.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground leading-relaxed mb-6 text-sm sm:text-base max-w-lg">
                    {s.desc}
                  </p>

                  {/* Deliverable card */}
                  <div
                    className="glass-dark rounded-xl p-4 sm:p-5 border-l-2 border border-border/40"
                    style={{ borderLeftColor: s.color }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className="text-[10px] font-mono uppercase tracking-widest"
                        style={{ color: s.color }}
                      >
                        ✦ Deliverable
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground font-mono leading-relaxed">
                      {s.detail}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            <div className="h-[8vh] hidden lg:block" />
          </div>
        </div>
      </div>
    </section>
  );
}