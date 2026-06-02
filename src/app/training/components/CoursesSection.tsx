import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const courses = [
  {
    title: 'UVM Mastery',
    level: 'Advanced',
    duration: '12 Weeks',
    format: 'Online + Live Sessions',
    desc: 'Deep-dive into Universal Verification Methodology (IEEE 1800.2-2020). Not the intro course you\'ve already taken — this covers advanced sequences, virtual sequences, RAL model, coverage-driven verification, and real project work on an actual DUT.',
    topics: ['Advanced Sequences & Virtual Seqs', 'Register Abstraction Layer (RAL)', 'Coverage-Driven Verification', 'Testbench Architecture Patterns', 'Real Industry Project'],
    badge: 'Most Popular',
    color: '#00BFFF',
  },
  {
    title: 'ARM System-Level Verification',
    level: 'Advanced',
    duration: '8 Weeks',
    format: 'Online + Live Sessions',
    desc: 'System-level verification for ARM-based SoCs. Covers AMBA protocol verification (AXI, AHB, APB), ARM TrustZone security model, and SoC-level testbench architecture using ARM Fast Models.',
    topics: ['AMBA Protocol Suite (AXI/AHB/APB)', 'ARM TrustZone Verification', 'SoC-Level Testbench', 'Power Management Verification', 'ARM Fast Models & SystemC'],
    badge: 'New',
    color: '#4169E1',
  },
  {
    title: 'RISC-V Verification',
    level: 'Specialized',
    duration: '10 Weeks',
    format: 'Online + Live Sessions',
    desc: 'End-to-end RISC-V processor verification. From ISA compliance testing to custom extension validation. Includes hands-on work with open-source RISC-V cores (RV32I/RV64I + ratified extensions).',
    topics: ['RISC-V ISA Compliance Testing', 'Custom Extension Validation', 'Privilege Mode Testing (M/S/U)', 'Security & Side-Channel Analysis', 'Open-Source Core Project'],
    badge: 'Specialized',
    color: '#00E5FF',
  },
];

export default function CoursesSection() {
  return (
    <section className="py-16 sm:py-20 bg-card border-t border-border">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 sm:mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-primary mb-3 block">Programs</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tighter text-foreground">
            Choose Your <span className="text-gradient-cyan">Path</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {courses?.map((c) => (
            <div key={c?.title} className="glass-dark rounded-xl border border-border hover:border-primary/40 transition-all duration-500 overflow-hidden flex flex-col" style={{ borderColor: `${c?.color}20` }}>
              <div className="p-5 sm:p-6 border-b border-border flex-1">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1 min-w-0 pr-2">
                    <span className="text-xs font-mono uppercase tracking-widest block mb-1" style={{ color: c?.color }}>{c?.level} · {c?.duration}</span>
                    <h3 className="text-lg sm:text-xl font-bold text-foreground">{c?.title}</h3>
                  </div>
                  <span className="text-xs px-2 py-1 rounded-full font-mono font-bold flex-shrink-0 whitespace-nowrap" style={{ background: `${c?.color}15`, color: c?.color, border: `1px solid ${c?.color}30` }}>{c?.badge}</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{c?.desc}</p>
                <div className="space-y-1.5">
                  {c?.topics?.map((t) => (
                    <div key={t} className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
                      <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: c?.color }} aria-hidden="true" />
                      {t}
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-4 sm:p-5 flex items-center justify-between">
                <span className="text-xs text-muted-foreground font-mono">{c?.format}</span>
                <Link
                  href="#enroll"
                  className="text-xs font-bold uppercase tracking-wider flex items-center gap-1 hover:gap-2 transition-all min-h-[44px] px-2 py-2"
                  style={{ color: c?.color }}
                >
                  Enroll <Icon name="ArrowRightIcon" size={12} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}