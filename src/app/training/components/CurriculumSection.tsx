'use client';
import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

const weeks = [
  { week: 'Week 1-2', title: 'UVM Architecture Deep Dive', content: 'UVM class hierarchy, factory pattern, configuration database, phasing. Build your first complete UVM testbench from scratch on a provided DUT.' },
  { week: 'Week 3-4', title: 'Advanced Sequences & Drivers', content: 'Virtual sequences, sequence libraries, bidirectional drivers, back-pressure handling. Complex stimulus generation patterns for real-world protocols (AXI, AHB, custom).' },
  { week: 'Week 5-6', title: 'Register Abstraction Layer', content: 'RAL model construction, frontdoor/backdoor access, register callbacks, memory model. Complete RAL implementation for a multi-register design.' },
  { week: 'Week 7-8', title: 'Coverage-Driven Verification', content: 'Functional coverage model design, cross coverage, coverage analysis and closure strategies. Connecting coverage to verification goals.' },
  { week: 'Week 9-10', title: 'Industry Project: Phase 1', content: 'Apply everything to a real industry-equivalent DUT. Define verification plan, build testbench architecture, implement agents and scoreboard.' },
  { week: 'Week 11-12', title: 'Industry Project: Phase 2 + Closure', content: 'Drive coverage closure, debug failures, write closure report. Simulate the complete sign-off process. Interview prep and portfolio review.' },
];

export default function CurriculumSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="curriculum" className="py-16 sm:py-20 bg-background border-t border-border">
      <div className="container max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 sm:mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-primary mb-3 block">UVM Mastery Curriculum</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tighter text-foreground">
            Week-by-Week <span className="text-gradient-cyan">Breakdown</span>
          </h2>
        </div>
        <div className="space-y-2 sm:space-y-3">
          {weeks?.map((w, i) => (
            <div key={w?.week} className={`glass-dark rounded-xl border transition-all duration-300 overflow-hidden ${open === i ? 'border-primary/40' : 'border-border hover:border-primary/20'}`}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-4 sm:p-5 text-left min-h-[56px]"
                aria-expanded={open === i}
                aria-controls={`curriculum-${i}`}
              >
                <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
                  <span className="text-xs font-mono text-primary flex-shrink-0">{w?.week}</span>
                  <span className="font-semibold text-foreground text-sm truncate">{w?.title}</span>
                </div>
                <Icon name="ChevronDownIcon" size={16} className={`text-muted-foreground transition-transform flex-shrink-0 ml-2 ${open === i ? 'rotate-180' : ''}`} />
              </button>
              {open === i && (
                <div id={`curriculum-${i}`} className="px-4 sm:px-5 pb-4 sm:pb-5 border-t border-border pt-3 sm:pt-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">{w?.content}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}