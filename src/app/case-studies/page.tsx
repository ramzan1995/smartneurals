import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AppImage from '@/components/ui/AppImage';

export const metadata: Metadata = {
  title: 'Case Studies — Smart Neural Solutions | Semiconductor Verification Projects',
  description: 'Explore real-world semiconductor verification case studies from Smart Neural Solutions: AI accelerator VaaS, ISO 26262 ASIL-B automotive SoC, RISC-V ISA compliance, and UCIe chiplet interface verification.',
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://sneurals.com'}/case-studies`,
  },
  openGraph: {
    type: 'website',
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://sneurals.com'}/case-studies`,
    title: 'Case Studies — Smart Neural Solutions | Semiconductor Verification Projects',
    description: 'Explore real-world semiconductor verification case studies: AI accelerator VaaS, ISO 26262 ASIL-B automotive SoC, RISC-V ISA compliance, and UCIe chiplet interface verification.',
    siteName: 'Smart Neural Solutions',
    images: [{ url: '/assets/images/SNS_LOGO-03-1777070345592.jpg', width: 1200, height: 630, alt: 'Smart Neural Solutions LLP' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Case Studies — Smart Neural Solutions | Semiconductor Verification Projects',
    description: 'Explore real-world semiconductor verification case studies from Smart Neural Solutions.',
    images: ['/assets/images/SNS_LOGO-03-1777070345592.jpg'],
  },
};

const caseStudies = [
  {
    slug: 'ai-accelerator-verification',
    title: 'AI Accelerator Verification',
    client: 'Stealth AI Startup',
    category: 'VaaS',
    outcome: '98.7% functional coverage achieved in 12 weeks',
    tags: ['UVM', 'SystemVerilog', 'Coverage Closure'],
    img: 'https://images.unsplash.com/photo-1660479504495-dde182618c25',
    imgAlt: 'Circuit board with blue LED lights on dark background, close-up of semiconductor components',
    color: '#00BFFF',
    summary: 'Full-stack UVM verification of a custom matrix-multiply accelerator targeting LLM inference, achieving near-complete functional coverage with zero critical escapes.',
  },
  {
    slug: 'automotive-soc-asil-b',
    title: 'Automotive SoC — ASIL-B Certification',
    client: 'Tier-1 Automotive Partner',
    category: 'ISO 26262',
    outcome: 'Full ISO 26262 ASIL-B sign-off, 0 DV escapes',
    tags: ['ISO 26262', 'Assertion-Based', 'FPGA Proto'],
    img: 'https://images.unsplash.com/photo-1662800230995-7569c72fd24d',
    imgAlt: 'Modern automotive dashboard with blue digital display, dark cockpit interior with illuminated controls',
    color: '#4169E1',
    summary: 'End-to-end functional safety verification of an ADAS perception SoC, meeting all ISO 26262 Part-5 hardware safety requirements for ASIL-B decomposition.',
  },
  {
    slug: 'riscv-cpu-compliance',
    title: 'Custom RISC-V CPU Compliance',
    client: 'RISC-V Startup, Bangalore',
    category: 'RISC-V Lab',
    outcome: 'Full ISA compliance + 3 custom extensions validated',
    tags: ['RISC-V ISA', 'Privileged Spec', 'Custom Extensions'],
    img: 'https://img.rocket.new/generatedImages/rocket_gen_img_1f5760768-1769457139868.png',
    imgAlt: 'Abstract digital circuit pattern with glowing blue nodes on dark background representing processor architecture',
    color: '#00E5FF',
    summary: 'Compliance verification of a 64-bit RISC-V application processor against the ratified RV64GC ISA specification plus three proprietary DSP extensions.',
  },
  {
    slug: 'chiplet-interface-verification',
    title: 'Chiplet Interface Verification',
    client: 'Fabless Design House',
    category: 'VaaS',
    outcome: 'UCIe protocol verification, 4-chiplet system validated',
    tags: ['Chiplet', 'UCIe', 'Multi-Die'],
    img: 'https://img.rocket.new/generatedImages/rocket_gen_img_10f78de69-1772462070548.png',
    imgAlt: 'Macro photograph of semiconductor chip with metallic interconnects on dark substrate, blue tinted lighting',
    color: '#00BFFF',
    summary: 'Protocol-level verification of a UCIe-based multi-chiplet system integrating compute, memory, and I/O dies, validating all UCIe 1.1 standard compliance layers.',
  },
];

export default function CaseStudiesPage() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://sneurals.com';
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Case Studies — Smart Neural Solutions',
    description: 'Semiconductor verification case studies by Smart Neural Solutions LLP',
    url: `${baseUrl}/case-studies`,
    publisher: {
      '@type': 'Organization',
      name: 'Smart Neural Solutions LLP',
      url: baseUrl,
    },
    hasPart: caseStudies.map((cs) => ({
      '@type': 'Article',
      name: cs.title,
      url: `${baseUrl}/case-studies/${cs.slug}`,
      description: cs.summary,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <main id="main-content" className="bg-background overflow-x-hidden">
        <Header />

        {/* Hero */}
        <section className="relative pt-28 pb-16 md:pt-36 md:pb-20 overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" aria-hidden="true" />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" aria-hidden="true" />
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
          <div className="container max-w-7xl mx-auto px-4 sm:px-6 relative">
            <span className="text-xs font-mono uppercase tracking-widest text-primary mb-3 block">Case Studies</span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tighter text-foreground mb-4 max-w-3xl">
              Verification Projects That <span className="text-gradient-cyan">Shipped</span>
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
              Real-world semiconductor verification engagements — from AI accelerator tape-outs to ISO 26262 automotive sign-offs and RISC-V ISA compliance. Every result is backed by industry-standard methodologies and published verification science.
            </p>
          </div>
        </section>

        {/* Case Study Cards Grid */}
        <section className="py-12 md:py-16">
          <div className="container max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {caseStudies.map((cs) => (
                <Link
                  key={cs.slug}
                  href={`/case-studies/${cs.slug}`}
                  className="glass-dark rounded-xl border border-border hover:border-primary/40 transition-all duration-500 overflow-hidden group flex flex-col"
                  aria-label={`Read case study: ${cs.title}`}
                >
                  <div className="relative h-52 overflow-hidden">
                    <AppImage
                      src={cs.img}
                      alt={cs.imgAlt}
                      fill
                      className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(10,22,40,0.95) 0%, rgba(10,22,40,0.5) 60%, transparent 100%)' }} />
                    <span
                      className="absolute top-4 left-4 text-xs font-mono px-3 py-1 rounded-full border"
                      style={{ color: cs.color, borderColor: `${cs.color}40`, background: `${cs.color}15` }}
                    >
                      {cs.category}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h2 className="text-lg font-bold text-foreground mb-1 group-hover:text-primary transition-colors duration-300">{cs.title}</h2>
                    <p className="text-xs text-muted-foreground font-mono mb-3">{cs.client}</p>
                    <p className="text-sm text-foreground/70 leading-relaxed mb-4 flex-1">{cs.summary}</p>
                    <div
                      className="flex items-start gap-2 mb-4 p-3 rounded-lg"
                      style={{ background: `${cs.color}10`, border: `1px solid ${cs.color}20` }}
                    >
                      <svg className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20" style={{ color: cs.color }} aria-hidden="true">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-xs text-foreground/80 font-mono leading-relaxed">{cs.outcome}</span>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {cs.tags.map((t) => (
                        <span key={t} className="text-xs px-2 py-0.5 rounded font-mono border border-border text-muted-foreground">{t}</span>
                      ))}
                    </div>
                    <span className="text-xs font-mono text-primary uppercase tracking-wider flex items-center gap-1.5 group-hover:gap-2.5 transition-all duration-300">
                      Read Full Case Study
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}
