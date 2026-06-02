import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

export default function TrainingHero() {
  return (
    <section className="relative pt-28 sm:pt-32 pb-16 sm:pb-20 bg-background overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" aria-hidden="true" />
      <div className="absolute top-1/3 right-1/4 w-80 h-80 pointer-events-none rounded-full" style={{ background: 'radial-gradient(circle, rgba(0,229,255,0.06) 0%, transparent 70%)' }} aria-hidden="true" />

      <div className="container max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-12 items-center">
          <div className="lg:w-3/5 space-y-5 sm:space-y-6 w-full">
            <span className="text-xs font-mono uppercase tracking-widest text-accent block text-center lg:text-left">Advanced Training</span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tighter text-foreground leading-tight text-center lg:text-left">
              Not the Basics.<br /><span className="text-gradient-cyan">The Real Thing.</span>
            </h1>
            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-xl text-center lg:text-left mx-auto lg:mx-0">
              UVM Mastery, ARM System-Level Verification, and RISC-V Verification taught by engineers who do this work every day. Real projects, real tools, real outcomes.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center lg:justify-start">
              <Link
                href="#enroll"
                className="px-6 sm:px-8 py-4 bg-primary text-primary-foreground font-bold text-sm tracking-widest uppercase rounded-sm hover:bg-accent transition-all flex items-center justify-center gap-2 group min-h-[48px]"
              >
                Enroll Now <Icon name="ArrowRightIcon" size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="#curriculum"
                className="px-6 sm:px-8 py-4 border border-primary/40 text-primary font-semibold text-sm uppercase rounded-sm hover:bg-primary/10 transition-all flex items-center justify-center min-h-[48px]"
              >
                View Curriculum
              </Link>
            </div>
          </div>

          <div className="lg:w-2/5 grid grid-cols-2 gap-3 w-full max-w-sm sm:max-w-md lg:max-w-none mx-auto lg:mx-0">
            {[
              { val: '15+', label: 'Engineers Placed', icon: 'UserGroupIcon' },
              { val: '3', label: 'Programs', icon: 'AcademicCapIcon' },
              { val: '100%', label: 'Project-Based', icon: 'CodeBracketIcon' },
              { val: 'Global', label: 'Placement Network', icon: 'GlobeAltIcon' },
            ].map((s) => (
              <div key={s.label} className="glass-dark rounded-xl p-4 border border-border text-center">
                <Icon name={s.icon as 'UserGroupIcon'} size={20} className="text-primary mx-auto mb-2" />
                <span className="text-xl sm:text-2xl font-extrabold text-gradient-cyan block">{s.val}</span>
                <span className="text-xs text-muted-foreground font-mono">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}