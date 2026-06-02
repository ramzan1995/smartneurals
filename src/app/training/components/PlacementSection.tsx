import React from 'react';
import Icon from '@/components/ui/AppIcon';

export default function PlacementSection() {
  return (
    <section className="py-20 bg-card border-t border-border">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-primary mb-3 block">Outcomes</span>
          <h2 className="text-4xl font-extrabold tracking-tighter text-foreground">
            Where Our <span className="text-gradient-cyan">Engineers Go</span>
          </h2>
        </div>

        {/* Bento: Row1 [cs-2][cs-1][cs-1] Row2 [cs-2][cs-2] */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:h-[360px]">

          {/* Big stat cs-2 rs-1 */}
          <div className="md:col-span-2 glass-dark rounded-xl p-8 border border-primary/30 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(circle at 80% 20%, rgba(0,191,255,0.08) 0%, transparent 60%)' }} />
            <div className="relative z-10">
              <span className="text-xs font-mono uppercase tracking-widest text-primary block mb-2">Placement Rate</span>
              <span className="text-7xl font-black text-gradient-cyan">93%</span>
            </div>
            <p className="text-sm text-muted-foreground font-mono relative z-10">of graduates placed within 3 months of program completion</p>
          </div>

          {/* Stat 2 cs-1 */}
          <div className="md:col-span-1 glass-dark rounded-xl p-6 border border-border flex flex-col justify-center items-center text-center">
            <Icon name="UserGroupIcon" size={28} className="text-primary mb-3" />
            <span className="text-4xl font-black text-gradient-cyan">15+</span>
            <span className="text-xs text-muted-foreground font-mono mt-1 leading-tight">Engineers Placed Globally</span>
          </div>

          {/* Stat 3 cs-1 */}
          <div className="md:col-span-1 glass-dark rounded-xl p-6 border border-border flex flex-col justify-center items-center text-center">
            <Icon name="GlobeAltIcon" size={28} className="text-accent mb-3" />
            <span className="text-4xl font-black text-gradient-cyan">5+</span>
            <span className="text-xs text-muted-foreground font-mono mt-1 leading-tight">Countries with Placements</span>
          </div>

          {/* Stat 4 cs-2 */}
          <div className="md:col-span-2 glass-dark rounded-xl p-6 border border-border flex flex-col justify-between">
            <span className="text-xs font-mono uppercase tracking-widest text-primary block mb-3">Hiring Companies Include</span>
            <div className="flex flex-wrap gap-2">
              {['AI Chip Startups', 'Automotive SoC Firms', 'RISC-V Companies', 'EDA Vendors', 'Fabless Design Houses']?.map((c) => (
                <span key={c} className="text-xs px-3 py-1.5 rounded-lg border border-border text-foreground/80 font-mono">{c}</span>
              ))}
            </div>
          </div>

          {/* Stat 5 cs-2 */}
          <div className="md:col-span-2 rounded-xl p-6 border border-secondary/30 flex flex-col justify-between" style={{ background: 'linear-gradient(135deg, #0A1E3D, #0F2040)' }}>
            <span className="text-xs font-mono uppercase tracking-widest text-secondary block mb-3">Average Salary After Placement</span>
            <div className="flex items-end gap-3">
              <span className="text-5xl font-black" style={{ background: 'linear-gradient(135deg, #4169E1, #00BFFF)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>₹12–20L</span>
              <span className="text-sm text-muted-foreground font-mono mb-1">per annum (India)</span>
            </div>
            <p className="text-xs text-muted-foreground font-mono mt-2">International placements: $60–90K USD equivalent</p>
          </div>

        </div>
      </div>
    </section>
  );
}