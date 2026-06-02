import React from 'react';
import Icon from '@/components/ui/AppIcon';

export default function CareersHero() {
  return (
    <section className="relative pt-28 sm:pt-32 pb-14 sm:pb-16 bg-background overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" aria-hidden="true" />
      <div className="absolute top-1/3 left-1/3 w-80 h-80 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(0,191,255,0.06) 0%, transparent 70%)' }} aria-hidden="true" />

      <div className="container max-w-7xl mx-auto px-4 sm:px-6 relative z-10 text-center">
        <span className="text-xs font-mono uppercase tracking-widest text-primary mb-4 block">Join the Team</span>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tighter text-foreground mb-5 sm:mb-6">
          Build the <span className="text-gradient-cyan">Future of Silicon</span>
        </h1>
        <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-7 sm:mb-8">
          We&apos;re a small, focused team of verification specialists working on some of the most complex chips being designed today.
          If you care deeply about verification quality, this is the place.
        </p>
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
          {[
            { icon: 'MapPinIcon', label: 'Kochi, India + Remote' },
            { icon: 'BriefcaseIcon', label: '5 Open Positions' },
            { icon: 'CurrencyRupeeIcon', label: 'Competitive Compensation' },
          ].map((b) => (
            <div key={b.label} className="flex items-center gap-2 text-sm text-muted-foreground">
              <Icon name={b.icon as 'MapPinIcon'} size={16} className="text-primary flex-shrink-0" />
              {b.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}