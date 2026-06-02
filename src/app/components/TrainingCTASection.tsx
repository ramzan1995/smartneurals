'use client';
import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const programs = [
  { name: 'UVM Mastery', level: 'Advanced', duration: '12 Weeks', icon: 'CodeBracketIcon' },
  { name: 'ARM System Verification', level: 'Advanced', duration: '8 Weeks', icon: 'CpuChipIcon' },
  { name: 'RISC-V Verification', level: 'Specialized', duration: '10 Weeks', icon: 'CommandLineIcon' },
];

export default function TrainingCTASection() {
  return (
    <section className="py-20 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0A1628 0%, #0D1E38 50%, #0A1628 100%)' }}>
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(0,191,255,0.06) 0%, transparent 70%)' }} />

      <div className="container max-w-7xl mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">

          {/* Left — text */}
          <div className="lg:w-1/2 space-y-6">
            <span className="text-xs font-mono uppercase tracking-widest text-primary block">Training Programs</span>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-foreground leading-tight">
              Master Verification.<br /><span className="text-gradient-cyan">Get Placed Globally.</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed text-base">
              Not the basics you can find on YouTube. Real project-based learning with industry mentors.
              Our graduates are working at semiconductor startups across the US, Europe, and India.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link href="/training" className="group px-6 py-3 bg-primary text-primary-foreground font-bold text-sm tracking-wider uppercase rounded-sm hover:shadow-[0_0_30px_rgba(0,191,255,0.4)] transition-all flex items-center gap-2">
                View Programs <Icon name="ArrowRightIcon" size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/contact" className="px-6 py-3 border border-primary/40 text-primary font-semibold text-sm tracking-wider uppercase rounded-sm hover:bg-primary/10 transition-all">
                Inquire About Training
              </Link>
            </div>
          </div>

          {/* Right — program cards */}
          <div className="lg:w-1/2 space-y-4 w-full">
            {programs.map((p, i) => (
              <div
                key={p.name}
                className="glass-dark rounded-xl p-5 border border-border hover:border-primary/40 transition-all duration-300 flex items-center gap-5 group"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 border border-primary/30" style={{ background: 'rgba(0,191,255,0.08)' }}>
                  <Icon name={p.icon as 'CodeBracketIcon'} size={22} className="text-primary group-hover:scale-110 transition-transform" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-foreground">{p.name}</h3>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs font-mono text-muted-foreground">{p.level}</span>
                    <span className="w-1 h-1 rounded-full bg-border" />
                    <span className="text-xs font-mono text-muted-foreground">{p.duration}</span>
                  </div>
                </div>
                <Icon name="ArrowRightIcon" size={16} className="text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </div>
            ))}

            <div className="glass-dark rounded-xl p-5 border border-primary/20 mt-2">
              <div className="flex items-center gap-3">
                <Icon name="UserGroupIcon" size={20} className="text-primary" />
                <div>
                  <span className="font-bold text-foreground text-sm">15+ Engineers Placed</span>
                  <p className="text-xs text-muted-foreground font-mono">In global semiconductor startups across US, UK, and India</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}