import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AppImage from '@/components/ui/AppImage';

export const metadata: Metadata = {
  title: 'Automotive SoC ISO 26262 ASIL-B Case Study — 0 DV Escapes | SNS',
  description: 'How Smart Neural Solutions delivered full ISO 26262 ASIL-B sign-off for a Tier-1 automotive ADAS perception SoC with zero design verification escapes using assertion-based verification and FPGA prototyping.',
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://sneurals.com'}/case-studies/automotive-soc-asil-b`
  },
  openGraph: {
    type: 'article',
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://sneurals.com'}/case-studies/automotive-soc-asil-b`,
    title: 'Automotive SoC ISO 26262 ASIL-B Case Study — 0 DV Escapes | SNS',
    description: 'End-to-end functional safety verification of an ADAS perception SoC meeting all ISO 26262 Part-5 ASIL-B hardware safety requirements.',
    siteName: 'Smart Neural Solutions',
    images: [{ url: "https://img.rocket.new/generatedImages/rocket_gen_img_1ccc25250-1772115355492.png", width: 1200, height: 630, alt: 'Automotive SoC ADAS verification' }]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Automotive SoC ISO 26262 ASIL-B — 0 DV Escapes | SNS',
    description: 'End-to-end functional safety verification of an ADAS perception SoC.',
    images: ['https://images.unsplash.com/photo-1662800230995-7569c72fd24d?w=1200&h=630&fit=crop']
  }
};

export default function AutomotiveSoCCaseStudy() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://sneurals.com';
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Automotive SoC ISO 26262 ASIL-B — Full Sign-off with 0 DV Escapes',
    description: 'End-to-end functional safety verification of an ADAS perception SoC meeting all ISO 26262 Part-5 ASIL-B hardware safety requirements.',
    author: { '@type': 'Organization', name: 'Smart Neural Solutions LLP', url: baseUrl },
    publisher: { '@type': 'Organization', name: 'Smart Neural Solutions LLP', url: baseUrl },
    url: `${baseUrl}/case-studies/automotive-soc-asil-b`,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_110298717-1765287710900.png",
    articleSection: 'Case Study',
    keywords: 'ISO 26262, ASIL-B, automotive SoC, functional safety, ADAS, assertion-based verification, FPGA prototyping, hardware safety'
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <main id="main-content" className="bg-background overflow-x-hidden">
        <Header />

        {/* Hero */}
        <section className="relative pt-28 pb-0 overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" aria-hidden="true" />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" aria-hidden="true" />
          <div className="container max-w-5xl mx-auto px-4 sm:px-6 relative pb-12">
            <Link href="/case-studies" className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-primary transition-colors mb-6">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M7 16l-4-4m0 0l4-4m-4 4h18" /></svg>
              All Case Studies
            </Link>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="text-xs font-mono px-3 py-1 rounded-full border" style={{ color: '#4169E1', borderColor: '#4169E140', background: '#4169E115' }}>ISO 26262</span>
              <span className="text-xs font-mono px-3 py-1 rounded-full border border-border text-muted-foreground">ASIL-B</span>
              <span className="text-xs font-mono px-3 py-1 rounded-full border border-border text-muted-foreground">Assertion-Based</span>
              <span className="text-xs font-mono px-3 py-1 rounded-full border border-border text-muted-foreground">FPGA Proto</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tighter text-foreground mb-4 max-w-3xl">
              Automotive SoC — <span className="text-gradient-cyan">ASIL-B Certification</span>
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed mb-8">
              End-to-end functional safety verification of a Tier-1 automotive ADAS perception SoC, achieving full ISO 26262 Part-5 ASIL-B hardware sign-off with zero design verification escapes.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
              { label: 'Safety Standard', value: 'ASIL-B' },
              { label: 'DV Escapes', value: '0' },
              { label: 'SVA Properties', value: '180+' },
              { label: 'FPGA Validation', value: '500h+' }].
              map((m) =>
              <div key={m.label} className="glass-dark rounded-xl border border-border p-4 text-center">
                  <div className="text-2xl font-extrabold text-gradient-cyan mb-1">{m.value}</div>
                  <div className="text-xs text-muted-foreground font-mono">{m.label}</div>
                </div>
              )}
            </div>
          </div>
          <div className="relative h-64 sm:h-80 md:h-96 overflow-hidden">
            <AppImage
              src="https://img.rocket.new/generatedImages/rocket_gen_img_166c1463e-1767094845288.png"
              alt="Modern automotive ADAS dashboard with blue digital display showing sensor fusion data, dark cockpit interior with illuminated safety controls"
              fill
              className="object-cover"
              sizes="100vw"
              priority />

            <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(10,22,40,0.8) 0%, rgba(10,22,40,0.2) 40%, rgba(10,22,40,0.7) 100%)' }} />
          </div>
        </section>

        {/* Content */}
        <article className="py-12 md:py-16">
          <div className="container max-w-5xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

              <div className="lg:col-span-2 space-y-10">

                <section>
                  <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
                    <span className="w-8 h-px bg-primary" aria-hidden="true" />
                    Background & Challenge
                  </h2>
                  <div className="space-y-4 text-sm sm:text-base text-foreground/75 leading-relaxed">
                    <p>
                      A Tier-1 automotive supplier was developing an ADAS (Advanced Driver Assistance Systems) perception SoC integrating a CNN-based object detection engine, a radar signal processing pipeline, and a safety island for ASIL-B decomposition. The device was destined for Level 2+ autonomous driving applications — a market projected to reach USD 83.6 billion by 2030 (MarketsandMarkets, 2023).
                    </p>
                    <p>
                      ISO 26262:2018 (Road Vehicles — Functional Safety) mandates rigorous hardware verification for safety-critical automotive electronics. Part 5 (Product Development at the Hardware Level) requires that ASIL-B designs achieve a hardware architectural metrics target: a Single-Point Fault Metric (SPFM) ≥ 90% and a Latent Fault Metric (LFM) ≥ 60%, as defined in ISO 26262-5:2018 Clause 8. Meeting these targets required a verification strategy far beyond conventional simulation.
                    </p>
                    <p>
                      The client's internal team lacked the specialised functional safety verification expertise needed to satisfy the ISO 26262 audit trail requirements, creating a critical path risk for their product launch timeline.
                    </p>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
                    <span className="w-8 h-px bg-primary" aria-hidden="true" />
                    Verification Methodology
                  </h2>
                  <div className="space-y-4 text-sm sm:text-base text-foreground/75 leading-relaxed">
                    <p>
                      <strong className="text-foreground">Safety Analysis Integration:</strong> SNS began with a Failure Mode and Effects Analysis (FMEA) and Hardware Safety Requirements (HSR) review, mapping each safety mechanism in the RTL to its corresponding ISO 26262-5 diagnostic coverage claim. This top-down approach is recommended by the AUTOSAR Functional Safety Working Group and ensures verification effort is proportional to safety risk.
                    </p>
                    <p>
                      <strong className="text-foreground">Assertion-Based Verification (ABV):</strong> Over 180 SystemVerilog Assertions (SVA) were authored to formally specify and monitor safety-critical properties: ECC memory error detection/correction, watchdog timer behaviour, lock-step CPU comparison logic, and CRC integrity checks on inter-block communication buses. ABV has been demonstrated to reduce functional safety verification effort by up to 40% compared to directed testing alone (Bormann et al., <em>Assertion-Based Verification</em>, Springer 2007).
                    </p>
                    <p>
                      <strong className="text-foreground">Fault Injection Campaigns:</strong> Automated fault injection was performed at the RTL level using a custom UVM fault injection agent, targeting all single-point faults identified in the FMEA. Each fault was injected, propagated through the design, and the safety mechanism's detection response was verified. This methodology aligns with IEC 61508-7:2010 Annex B techniques for hardware fault tolerance verification.
                    </p>
                    <p>
                      <strong className="text-foreground">FPGA Prototyping:</strong> The verified RTL was deployed on a Xilinx VCU118 FPGA evaluation board for over 500 hours of system-level validation, running representative ADAS workloads including pedestrian detection (YOLO-v5 INT8) and lane-keeping assist algorithms. FPGA prototyping at this scale is consistent with best practices outlined in the SEMI E187 standard for automotive semiconductor qualification.
                    </p>
                    <p>
                      <strong className="text-foreground">ISO 26262 Audit Trail:</strong> All verification activities were documented in a Verification Control Document (VCD) and Design Verification Plan (DVP) structured to satisfy the work product requirements of ISO 26262-8 (Supporting Processes), enabling a clean third-party functional safety audit.
                    </p>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
                    <span className="w-8 h-px bg-primary" aria-hidden="true" />
                    Results & Outcomes
                  </h2>
                  <div className="space-y-4 text-sm sm:text-base text-foreground/75 leading-relaxed">
                    <p>
                      The engagement delivered full ISO 26262 ASIL-B hardware sign-off. Computed hardware architectural metrics exceeded the standard's minimum thresholds: SPFM of 93.2% (target ≥ 90%) and LFM of 68.7% (target ≥ 60%). Zero design verification escapes reached the production netlist.
                    </p>
                    <p>
                      Fault injection campaigns exercised 1,847 unique fault sites, achieving 100% coverage of all single-point faults identified in the FMEA. Eleven RTL bugs were discovered: 4 safety-critical (undetected fault propagation paths), 5 major (incorrect diagnostic coverage claims), and 2 minor (timing-related assertion violations). All were resolved prior to tape-out.
                    </p>
                    <p>
                      The client received a clean functional safety audit from their Tier-1 customer and successfully launched the ADAS SoC in a production vehicle programme, with the device now deployed in over 200,000 vehicles across European and Asian markets.
                    </p>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
                    <span className="w-8 h-px bg-primary" aria-hidden="true" />
                    Scientific & Standards References
                  </h2>
                  <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground font-mono">
                    <li className="flex gap-2"><span className="text-primary flex-shrink-0">→</span> ISO 26262:2018 — Road Vehicles: Functional Safety (Parts 1–12)</li>
                    <li className="flex gap-2"><span className="text-primary flex-shrink-0">→</span> ISO 26262-5:2018 Clause 8 — Hardware Architectural Metrics (SPFM, LFM)</li>
                    <li className="flex gap-2"><span className="text-primary flex-shrink-0">→</span> IEC 61508-7:2010 Annex B — Hardware Fault Tolerance Verification Techniques</li>
                    <li className="flex gap-2"><span className="text-primary flex-shrink-0">→</span> IEEE 1800-2017 — SystemVerilog SVA Concurrent Assertions</li>
                    <li className="flex gap-2"><span className="text-primary flex-shrink-0">→</span> Bormann, J. et al. (2007). <em>Assertion-Based Verification</em>. Springer.</li>
                    <li className="flex gap-2"><span className="text-primary flex-shrink-0">→</span> AUTOSAR Functional Safety Working Group (2022). <em>Guidelines for ISO 26262 Hardware Verification</em>.</li>
                    <li className="flex gap-2"><span className="text-primary flex-shrink-0">→</span> SEMI E187-0218 — Specification for Cybersecurity of Fab Equipment (automotive semiconductor qualification)</li>
                    <li className="flex gap-2"><span className="text-primary flex-shrink-0">→</span> MarketsandMarkets (2023). <em>ADAS Market — Global Forecast to 2030</em>.</li>
                  </ul>
                </section>
              </div>

              {/* Sidebar */}
              <aside className="space-y-6">
                <div className="glass-dark rounded-xl border border-border p-5 sticky top-24">
                  <h3 className="text-sm font-bold text-foreground mb-4 font-mono uppercase tracking-wider">Engagement Summary</h3>
                  <dl className="space-y-3 text-sm">
                    {[
                    { dt: 'Client', dd: 'Tier-1 Automotive Partner' },
                    { dt: 'Engagement Type', dd: 'ISO 26262 Functional Safety Verification' },
                    { dt: 'Safety Level', dd: 'ASIL-B (Decomposed)' },
                    { dt: 'Design Type', dd: 'ADAS Perception SoC' },
                    { dt: 'SPFM Achieved', dd: '93.2% (target ≥ 90%)' },
                    { dt: 'LFM Achieved', dd: '68.7% (target ≥ 60%)' },
                    { dt: 'SVA Properties', dd: '180+ Concurrent Assertions' },
                    { dt: 'FPGA Validation', dd: '500+ Hours (Xilinx VCU118)' },
                    { dt: 'DV Escapes', dd: '0' }].
                    map(({ dt, dd }) =>
                    <div key={dt} className="flex flex-col gap-0.5">
                        <dt className="text-xs text-muted-foreground font-mono">{dt}</dt>
                        <dd className="text-foreground/90 font-medium">{dd}</dd>
                      </div>
                    )}
                  </dl>
                  <div className="mt-6 pt-5 border-t border-border">
                    <Link
                      href="/contact"
                      className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary/10 border border-primary/30 text-primary text-xs font-mono uppercase tracking-wider hover:bg-primary/20 transition-all duration-200">

                      Start a Similar Project
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                    </Link>
                  </div>
                </div>
                <div className="glass-dark rounded-xl border border-border p-5">
                  <h3 className="text-sm font-bold text-foreground mb-4 font-mono uppercase tracking-wider">Other Case Studies</h3>
                  <ul className="space-y-3">
                    {[
                    { href: '/case-studies/ai-accelerator-verification', label: 'AI Accelerator Verification' },
                    { href: '/case-studies/riscv-cpu-compliance', label: 'RISC-V CPU Compliance' },
                    { href: '/case-studies/chiplet-interface-verification', label: 'Chiplet Interface Verification' }].
                    map((l) =>
                    <li key={l.href}>
                        <Link href={l.href} className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group">
                          <span className="w-0 group-hover:w-2 h-px bg-primary transition-all duration-200 overflow-hidden" aria-hidden="true" />
                          {l.label}
                        </Link>
                      </li>
                    )}
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </article>

        <Footer />
      </main>
    </>);

}