import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AppImage from '@/components/ui/AppImage';

export const metadata: Metadata = {
  title: 'UCIe Chiplet Interface Verification Case Study — 4-Chiplet System | SNS',
  description: 'How Smart Neural Solutions verified UCIe 1.1 protocol compliance for a 4-chiplet multi-die system at a fabless design house, validating all physical, die-to-die adapter, and protocol layers with zero interoperability escapes.',
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://sneurals.com'}/case-studies/chiplet-interface-verification`
  },
  openGraph: {
    type: 'article',
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://sneurals.com'}/case-studies/chiplet-interface-verification`,
    title: 'UCIe Chiplet Interface Verification Case Study — 4-Chiplet System | SNS',
    description: 'Protocol-level verification of a UCIe-based multi-chiplet system integrating compute, memory, and I/O dies, validating all UCIe 1.1 standard compliance layers.',
    siteName: 'Smart Neural Solutions',
    images: [{ url: "https://img.rocket.new/generatedImages/rocket_gen_img_193120824-1777089385942.png", width: 1200, height: 630, alt: 'Chiplet multi-die semiconductor verification' }]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'UCIe Chiplet Interface Verification — 4-Chiplet System | SNS',
    description: 'Protocol-level verification of a UCIe-based multi-chiplet system integrating compute, memory, and I/O dies.',
    images: ["https://img.rocket.new/generatedImages/rocket_gen_img_111130195-1767194804715.png"]
  }
};

export default function ChipletCaseStudy() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://sneurals.com';
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'UCIe Chiplet Interface Verification — 4-Chiplet Multi-Die System Validated',
    description: 'Protocol-level verification of a UCIe-based multi-chiplet system integrating compute, memory, and I/O dies, validating all UCIe 1.1 standard compliance layers.',
    author: { '@type': 'Organization', name: 'Smart Neural Solutions LLP', url: baseUrl },
    publisher: { '@type': 'Organization', name: 'Smart Neural Solutions LLP', url: baseUrl },
    url: `${baseUrl}/case-studies/chiplet-interface-verification`,
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_10f78de69-1772462070548.png',
    articleSection: 'Case Study',
    keywords: 'UCIe, chiplet, multi-die, die-to-die interface, 2.5D integration, advanced packaging, protocol verification, UVM, CXL, PCIe'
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
              <span className="text-xs font-mono px-3 py-1 rounded-full border" style={{ color: '#00BFFF', borderColor: '#00BFFF40', background: '#00BFFF15' }}>VaaS</span>
              <span className="text-xs font-mono px-3 py-1 rounded-full border border-border text-muted-foreground">Chiplet</span>
              <span className="text-xs font-mono px-3 py-1 rounded-full border border-border text-muted-foreground">UCIe</span>
              <span className="text-xs font-mono px-3 py-1 rounded-full border border-border text-muted-foreground">Multi-Die</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tighter text-foreground mb-4 max-w-3xl">
              Chiplet Interface <span className="text-gradient-cyan">Verification</span>
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed mb-8">
              Protocol-level UCIe 1.1 verification of a 4-chiplet multi-die system — compute, memory, I/O, and security dies integrated on a silicon interposer — validating all standard compliance layers with zero interoperability escapes.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
              { label: 'Chiplets Verified', value: '4-Die System' },
              { label: 'UCIe Standard', value: 'v1.1 Full' },
              { label: 'Protocol Tests', value: '3,200+' },
              { label: 'Interop Escapes', value: '0' }].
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
              src="https://img.rocket.new/generatedImages/rocket_gen_img_10f78de69-1772462070548.png"
              alt="Macro photograph of multi-chiplet semiconductor package with metallic interconnects and silicon interposer on dark substrate, blue tinted lighting showing die-to-die connections"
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
                      The chiplet paradigm — disaggregating a monolithic SoC into multiple smaller dies integrated in a single package — has emerged as the dominant scaling strategy as Moore's Law slows. Intel's Ponte Vecchio GPU (2022) integrates 47 active tiles; AMD's EPYC Genoa (2022) uses 13 chiplets. The global chiplet market is projected to reach USD 58.2 billion by 2030 (Allied Market Research, 2023), driven by heterogeneous integration of compute, memory, and I/O dies.
                    </p>
                    <p>
                      The client — a fabless design house — was building a data centre accelerator using 2.5D integration: a compute die (custom RISC-V + ML accelerator), an HBM2E memory die, a PCIe 5.0 / CXL 2.0 I/O die, and a security/root-of-trust die, all interconnected via the Universal Chiplet Interconnect Express (UCIe) standard on a silicon interposer.
                    </p>
                    <p>
                      UCIe 1.0 was published by the UCIe Consortium in March 2022 (founding members: Intel, AMD, ARM, TSMC, Samsung, ASML, and others), with UCIe 1.1 released in April 2023 adding enhanced FDI (Flit-aware Die-to-Die Interface) capabilities. The standard defines three layers: Physical Layer, Die-to-Die Adapter (D2D), and Protocol Layer (supporting PCIe and CXL protocols). Verifying all three layers across four chiplets with correct inter-die credit management, link training, and error recovery presented a verification challenge of unprecedented complexity for the client's team.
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
                      <strong className="text-foreground">UCIe Protocol VIP Development:</strong> SNS developed a custom UCIe 1.1 Verification IP (VIP) in SystemVerilog UVM, implementing all three protocol layers as defined in the UCIe 1.1 specification. The VIP included a full UCIe Physical Layer model (supporting both Advanced and Standard package options), a D2D Adapter model with credit-based flow control, and Protocol Layer models for both PCIe 5.0 and CXL 2.0 flit formats. This approach follows the methodology described by Salewski & Timmermann in <em>Protocol Verification of On-Chip Interconnects</em> (IEEE SOCC 2019).
                    </p>
                    <p>
                      <strong className="text-foreground">Multi-Die System Simulation:</strong> All four chiplet RTLs were co-simulated in a single UVM testbench environment — a technically demanding setup requiring careful management of simulation performance. SNS employed hierarchical simulation partitioning and incremental compilation to maintain simulation throughput above 10 MHz effective clock rate, enabling execution of 3,200+ protocol-level test cases within the project timeline.
                    </p>
                    <p>
                      <strong className="text-foreground">Link Training & Initialization Verification:</strong> UCIe link training involves a multi-phase initialization sequence (Reset → Detect → Polling → Configuration → Active) with complex handshake protocols between dies. SNS authored 340 directed tests specifically targeting link training corner cases: asymmetric lane widths, clock domain crossing (CDC) violations, and error recovery from link training failures. CDC analysis was performed using formal CDC checking tools, identifying 7 potential metastability paths that were resolved before sign-off.
                    </p>
                    <p>
                      <strong className="text-foreground">CXL 2.0 Protocol Compliance:</strong> The I/O die's CXL 2.0 implementation was verified against the CXL Consortium specification v2.0 (2020), covering CXL.io (PCIe-based), CXL.cache (host-device cache coherency), and CXL.mem (host-managed device memory) sub-protocols. Compliance testing followed the CXL Consortium's Compliance Test Specification, with all mandatory test cases executed and passed.
                    </p>
                    <p>
                      <strong className="text-foreground">Power-Aware Verification:</strong> UCIe defines power management states (L0, L0p, L1, L2) with specific latency and bandwidth requirements. SNS verified all power state transitions and wake-up sequences, ensuring compliance with the UCIe 1.1 power management requirements — a critical requirement for data centre applications where power efficiency directly impacts total cost of ownership.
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
                      The engagement achieved full UCIe 1.1 compliance across all three protocol layers for all four chiplets. All 3,200+ protocol test cases passed. Zero interoperability escapes were found post-silicon — the 4-chiplet system achieved first-pass inter-die communication at bring-up.
                    </p>
                    <p>
                      Seventeen RTL bugs were discovered: 5 critical (credit counter overflow causing deadlock under sustained traffic), 8 major (incorrect CXL.cache snoop response ordering), and 4 minor (power state transition timing violations). The 5 critical deadlock bugs would have been extremely difficult to reproduce post-silicon and could have required a full re-spin.
                    </p>
                    <p>
                      The client's accelerator achieved UCIe Consortium interoperability certification, enabling them to market the device as UCIe-compliant and participate in the growing chiplet ecosystem. Measured inter-die bandwidth at bring-up was 512 GB/s (matching the RTL performance model), with link latency of 8 ns — within 5% of the specification target.
                    </p>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
                    <span className="w-8 h-px bg-primary" aria-hidden="true" />
                    Scientific & Standards References
                  </h2>
                  <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground font-mono">
                    <li className="flex gap-2"><span className="text-primary flex-shrink-0">→</span> UCIe Consortium (2023). <em>Universal Chiplet Interconnect Express (UCIe) Specification v1.1</em>.</li>
                    <li className="flex gap-2"><span className="text-primary flex-shrink-0">→</span> CXL Consortium (2020). <em>Compute Express Link Specification v2.0</em>.</li>
                    <li className="flex gap-2"><span className="text-primary flex-shrink-0">→</span> PCI-SIG (2019). <em>PCI Express Base Specification v5.0</em>.</li>
                    <li className="flex gap-2"><span className="text-primary flex-shrink-0">→</span> IEEE 1800.2-2020: Universal Verification Methodology (UVM) Standard</li>
                    <li className="flex gap-2"><span className="text-primary flex-shrink-0">→</span> Salewski, F. & Timmermann, D. (2019). Protocol Verification of On-Chip Interconnects. <em>IEEE SOCC 2019</em>.</li>
                    <li className="flex gap-2"><span className="text-primary flex-shrink-0">→</span> JEDEC (2020). <em>High Bandwidth Memory (HBM2E) DRAM Standard JESD235C</em>.</li>
                    <li className="flex gap-2"><span className="text-primary flex-shrink-0">→</span> Allied Market Research (2023). <em>Chiplet Market — Global Opportunity Analysis and Industry Forecast to 2030</em>.</li>
                    <li className="flex gap-2"><span className="text-primary flex-shrink-0">→</span> IEEE 1149.1-2013: Standard for Test Access Port and Boundary-Scan Architecture (JTAG for multi-die debug)</li>
                  </ul>
                </section>
              </div>

              {/* Sidebar */}
              <aside className="space-y-6">
                <div className="glass-dark rounded-xl border border-border p-5 sticky top-24">
                  <h3 className="text-sm font-bold text-foreground mb-4 font-mono uppercase tracking-wider">Engagement Summary</h3>
                  <dl className="space-y-3 text-sm">
                    {[
                    { dt: 'Client', dd: 'Fabless Design House' },
                    { dt: 'Engagement Type', dd: 'Verification as a Service (VaaS)' },
                    { dt: 'Integration Type', dd: '2.5D Silicon Interposer' },
                    { dt: 'Chiplets', dd: 'Compute + HBM2E + PCIe/CXL I/O + Security' },
                    { dt: 'UCIe Standard', dd: 'v1.1 (Full Compliance)' },
                    { dt: 'Protocol Tests', dd: '3,200+ Passed' },
                    { dt: 'Inter-Die Bandwidth', dd: '512 GB/s (first-pass)' },
                    { dt: 'Bugs Found', dd: '17 (5 Critical, 8 Major, 4 Minor)' },
                    { dt: 'Interop Escapes', dd: '0' }].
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
                    { href: '/case-studies/automotive-soc-asil-b', label: 'Automotive SoC — ASIL-B' },
                    { href: '/case-studies/riscv-cpu-compliance', label: 'RISC-V CPU Compliance' }].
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