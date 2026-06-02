import React from 'react';

import AppImage from '@/components/ui/AppImage';

export default function AboutHero() {
  return (
    <section className="relative pt-28 sm:pt-32 pb-16 sm:pb-20 overflow-hidden bg-background">
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" aria-hidden="true" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 pointer-events-none rounded-full" style={{ background: 'radial-gradient(circle, rgba(0,191,255,0.06) 0%, transparent 70%)' }} aria-hidden="true" />

      <div className="container max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
          <div className="lg:w-3/5 space-y-5 sm:space-y-6 w-full">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tighter text-foreground leading-tight text-center lg:text-left">
              Empowering India&apos;s<br /><span className="text-gradient-cyan">Silicon Future</span>
            </h1>
            <p className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-xl text-center lg:text-left mx-auto lg:mx-0">
              Smart Neural Solutions LLP is a semiconductor verification firm on a mission to deliver world-class chip verification services to global organizations building cutting-edge technologies and products.
            </p>
            <div className="flex items-center gap-4 pt-2 justify-center lg:justify-start">
              <div className="w-12 h-[2px] bg-primary flex-shrink-0" aria-hidden="true" />
              <span className="text-sm font-mono text-primary italic">Imagination. Innovation. Technology.</span>
            </div>
          </div>
          <div className="lg:w-2/5 flex justify-center">
            <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-2xl overflow-hidden border border-primary/30 glow-cyan">
              <AppImage
                src="/assets/images/SNS_LOGO-03-1777070345592.jpg"
                alt="Smart Neural Solutions LLP logo featuring sns monogram in cyan-blue gradient lettering on deep navy background"
                width={256}
                height={256}
                className="w-full h-full object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}