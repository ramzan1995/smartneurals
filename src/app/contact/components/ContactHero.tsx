import React from 'react';

export default function ContactHero() {
  return (
    <section className="relative pt-32 pb-12 bg-background overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
      <div className="container max-w-7xl mx-auto px-4 relative z-10 text-center">
        <span className="text-xs font-mono uppercase tracking-widest text-primary mb-4 block">Get in Touch</span>
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tighter text-foreground mb-4">
          Start Your <span className="text-gradient-cyan">Verification</span><br />Project
        </h1>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto leading-relaxed">
          Tell us about your chip. We&apos;ll respond within 24 hours with a preliminary assessment and engagement proposal.
        </p>
      </div>
    </section>
  );
}