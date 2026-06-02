import React from 'react';
import Link from 'next/link';


export default function ServicesHero() {
  return (
    <section className="relative pt-28 sm:pt-32 pb-14 sm:pb-16 bg-background overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" aria-hidden="true" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(0,191,255,0.05) 0%, transparent 70%)' }} aria-hidden="true" />

      <div className="container max-w-7xl mx-auto px-4 sm:px-6 relative z-10 text-center">
        <span className="text-xs font-mono uppercase tracking-widest text-primary mb-4 block">Services</span>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tighter text-foreground mb-5 sm:mb-6">
          Verification <span className="text-gradient-cyan">Expertise</span><br />Across the Stack
        </h1>
        <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-7 sm:mb-8">
          From AI accelerator testbenches to RISC-V ISA compliance — we cover every layer of the verification challenge.
        </p>
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
          <Link href="#vaas" className="px-5 sm:px-6 py-3 border border-primary/40 text-primary text-sm font-semibold rounded-sm hover:bg-primary/10 transition-all min-h-[48px] flex items-center">
            Verification-as-a-Service
          </Link>
          <Link href="#riscv" className="px-5 sm:px-6 py-3 border border-secondary/40 text-secondary text-sm font-semibold rounded-sm hover:bg-secondary/10 transition-all min-h-[48px] flex items-center">
            RISC-V Lab
          </Link>
          <Link href="/training" className="px-5 sm:px-6 py-3 border border-accent/40 text-accent text-sm font-semibold rounded-sm hover:bg-accent/10 transition-all min-h-[48px] flex items-center">
            Training
          </Link>
        </div>
      </div>
    </section>
  );
}