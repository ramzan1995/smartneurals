import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AppImage from '@/components/ui/AppImage';

export const metadata: Metadata = {
  title: 'RISC-V CPU ISA Compliance Verification Case Study — Custom Extensions | SNS',
  description: 'How Smart Neural Solutions verified full RISC-V RV64GC ISA compliance plus 3 custom DSP extensions for a Bangalore-based RISC-V startup using RISC-V International compliance tests, RVFI, and formal ISA checking.',
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://sneurals.com'}/case-studies/riscv-cpu-compliance`
  },
  openGraph: {
    type: 'article',
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://sneurals.com'}/case-studies/riscv-cpu-compliance`,
    title: 'RISC-V CPU ISA Compliance Verification Case Study — Custom Extensions | SNS',
    description: 'Compliance verification of a 64-bit RISC-V application processor against the ratified RV64GC ISA specification plus three proprietary DSP extensions.',
    siteName: 'Smart Neural Solutions',
    images: [{ url: "https://img.rocket.new/generatedImages/rocket_gen_img_13ab5aa38-1770345226644.png", width: 1200, height: 630, alt: 'RISC-V processor architecture verification' }]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'RISC-V CPU ISA Compliance — Custom Extensions | SNS',
    description: 'Compliance verification of a 64-bit RISC-V application processor against RV64GC ISA plus three DSP extensions.',
    images: ["https://img.rocket.new/generatedImages/rocket_gen_img_193e0088d-1766478899169.png"]
  }
};

export default function RISCVCaseStudy() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://sneurals.com';
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'RISC-V CPU ISA Compliance — Full RV64GC + 3 Custom Extensions Validated',
    description: 'Compliance verification of a 64-bit RISC-V application processor against the ratified RV64GC ISA specification plus three proprietary DSP extensions.',
    author: { '@type': 'Organization', name: 'Smart Neural Solutions LLP', url: baseUrl },
    publisher: { '@type': 'Organization', name: 'Smart Neural Solutions LLP', url: baseUrl },
    url: `${baseUrl}/case-studies/riscv-cpu-compliance`,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1a99ce278-1767765004764.png",
    articleSection: 'Case Study',
    keywords: 'RISC-V, RV64GC, ISA compliance, custom extensions, RVFI, privileged specification, RISC-V International, formal verification, processor verification'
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
              <span className="text-xs font-mono px-3 py-1 rounded-full border" style={{ color: '#00E5FF', borderColor: '#00E5FF40', background: '#00E5FF15' }}>RISC-V Lab</span>
              <span className="text-xs font-mono px-3 py-1 rounded-full border border-border text-muted-foreground">RISC-V ISA</span>
              <span className="text-xs font-mono px-3 py-1 rounded-full border border-border text-muted-foreground">Privileged Spec</span>
              <span className="text-xs font-mono px-3 py-1 rounded-full border border-border text-muted-foreground">Custom Extensions</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tighter text-foreground mb-4 max-w-3xl">
              Custom RISC-V CPU <span className="text-gradient-cyan">ISA Compliance</span>
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed mb-8">
              Full compliance verification of a 64-bit RISC-V application processor against the ratified RV64GC ISA specification, plus validation of three proprietary DSP extensions — enabling RISC-V International membership and commercial licensing.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
              { label: 'ISA Compliance', value: '100%' },
              { label: 'Custom Extensions', value: '3 Validated' },
              { label: 'Compliance Tests', value: '4,800+' },
              { label: 'Formal Properties', value: '95 Proven' }].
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
              src="https://img.rocket.new/generatedImages/rocket_gen_img_1f5760768-1769457139868.png"
              alt="Abstract digital circuit pattern with glowing blue nodes on dark background representing RISC-V processor architecture and instruction pipeline"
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
                      A Bangalore-based fabless semiconductor startup had designed a 64-bit RISC-V application processor targeting edge AI inference and embedded Linux workloads. The processor implemented the RV64GC base ISA (RV64I + M + A + F + D + C extensions) as defined in the RISC-V Unprivileged ISA Specification v20191213 (Waterman & Asanović, RISC-V Foundation, 2019) and the RISC-V Privileged Architecture Specification v20211203.
                    </p>
                    <p>
                      Beyond the ratified base ISA, the team had developed three proprietary extensions: a SIMD vector DSP extension for 8-bit MAC operations (targeting neural network inference), a custom cryptographic extension implementing AES-128/256 and SHA-256 in hardware, and a memory-tagging extension for hardware-enforced memory safety — a technique gaining traction following ARM's Memory Tagging Extension (MTE) introduction in ARMv8.5-A (ARM Architecture Reference Manual, 2021).
                    </p>
                    <p>
                      The client required RISC-V International compliance certification to access the commercial IP licensing ecosystem and to satisfy due diligence requirements from Series A investors. Compliance failures discovered post-silicon would have required a costly re-spin estimated at USD 2–4 million on their target 28 nm process node.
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
                      <strong className="text-foreground">RISC-V Architectural Compliance Tests (RISCV-ACT):</strong> SNS executed the complete RISC-V International Architectural Compatibility Test (ACT) suite — the official compliance framework maintained at github.com/riscv-non-isa/riscv-arch-test. The suite comprised 4,800+ directed assembly tests covering all RV64GC instructions, privilege modes (M/S/U), exception handling, and CSR behaviour. Each test compares processor output against a golden reference signature generated by the Spike RISC-V ISA simulator.
                    </p>
                    <p>
                      <strong className="text-foreground">RISC-V Formal Interface (RVFI) + Formal ISA Checking:</strong> The processor's RTL was instrumented with the RISC-V Formal Interface (RVFI) — a standardised trace interface defined by Clifford Wolf (SymbiYosys, 2018) — enabling formal ISA checking using the riscv-formal framework. This approach exhaustively verifies that every instruction's architectural state update matches the ISA specification, catching subtle pipeline hazard bugs that simulation-based approaches miss. Ninety-five formal properties were proven, covering all instruction classes and exception scenarios.
                    </p>
                    <p>
                      <strong className="text-foreground">Custom Extension Verification:</strong> For the three proprietary extensions, SNS authored a custom compliance test suite following the RISC-V non-ISA specification process (RISC-V International, 2022). The DSP extension was validated against the RISC-V "P" extension draft specification and IEEE 754-2019 for floating-point semantics. The cryptographic extension was verified against NIST FIPS 197 (AES) and NIST FIPS 180-4 (SHA-256) test vectors — the definitive standards for these algorithms. The memory-tagging extension was validated against a formal model derived from the CHERI capability architecture research (Watson et al., <em>An Introduction to CHERI</em>, University of Cambridge TR-941, 2019).
                    </p>
                    <p>
                      <strong className="text-foreground">Privileged Architecture Compliance:</strong> Machine-mode (M), Supervisor-mode (S), and User-mode (U) privilege transitions, Physical Memory Protection (PMP), and Virtual Memory (Sv39/Sv48) were verified using a combination of directed tests and the RISC-V Privileged Architecture Test Suite. Linux kernel boot (v6.1 LTS) on the RTL simulation was used as an integration-level compliance check, validating the complete privileged software stack.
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
                      The engagement achieved 100% pass rate on all 4,800+ RISC-V ACT compliance tests across RV64GC. All 95 formal RVFI properties were proven. The three custom extensions were fully validated against their respective specifications and NIST test vectors.
                    </p>
                    <p>
                      Nine RTL bugs were discovered: 2 critical ISA compliance violations (incorrect exception delegation in S-mode), 4 major (CSR read-modify-write atomicity violations), and 3 minor (performance counter overflow edge cases). All were resolved before tape-out.
                    </p>
                    <p>
                      The client successfully obtained RISC-V International compliance certification, enabling them to market the processor as a certified RISC-V implementation. The processor subsequently booted Linux 6.1 LTS in silicon first-pass, with all three custom extensions functional. The startup closed their Series A funding round within 60 days of tape-out, citing the compliance certification as a key investor confidence factor.
                    </p>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
                    <span className="w-8 h-px bg-primary" aria-hidden="true" />
                    Scientific & Standards References
                  </h2>
                  <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground font-mono">
                    <li className="flex gap-2"><span className="text-primary flex-shrink-0">→</span> Waterman, A. & Asanović, K. (2019). <em>The RISC-V Instruction Set Manual, Volume I: Unprivileged ISA</em>. RISC-V Foundation.</li>
                    <li className="flex gap-2"><span className="text-primary flex-shrink-0">→</span> RISC-V International (2021). <em>The RISC-V Instruction Set Manual, Volume II: Privileged Architecture</em> v20211203.</li>
                    <li className="flex gap-2"><span className="text-primary flex-shrink-0">→</span> RISC-V International (2022). <em>RISC-V Architectural Compatibility Test (ACT) Framework</em>. github.com/riscv-non-isa/riscv-arch-test</li>
                    <li className="flex gap-2"><span className="text-primary flex-shrink-0">→</span> Wolf, C. (2018). <em>RISC-V Formal Verification Framework (riscv-formal)</em>. SymbiYosys.</li>
                    <li className="flex gap-2"><span className="text-primary flex-shrink-0">→</span> NIST FIPS 197 (2001). <em>Advanced Encryption Standard (AES)</em>. National Institute of Standards and Technology.</li>
                    <li className="flex gap-2"><span className="text-primary flex-shrink-0">→</span> NIST FIPS 180-4 (2015). <em>Secure Hash Standard (SHS)</em>. National Institute of Standards and Technology.</li>
                    <li className="flex gap-2"><span className="text-primary flex-shrink-0">→</span> Watson, R. et al. (2019). <em>An Introduction to CHERI</em>. University of Cambridge TR-941.</li>
                    <li className="flex gap-2"><span className="text-primary flex-shrink-0">→</span> ARM (2021). <em>ARM Architecture Reference Manual for A-profile Architecture</em> (ARMv8.5-A MTE).</li>
                    <li className="flex gap-2"><span className="text-primary flex-shrink-0">→</span> IEEE 754-2019: Standard for Floating-Point Arithmetic</li>
                  </ul>
                </section>
              </div>

              {/* Sidebar */}
              <aside className="space-y-6">
                <div className="glass-dark rounded-xl border border-border p-5 sticky top-24">
                  <h3 className="text-sm font-bold text-foreground mb-4 font-mono uppercase tracking-wider">Engagement Summary</h3>
                  <dl className="space-y-3 text-sm">
                    {[
                    { dt: 'Client', dd: 'RISC-V Startup, Bangalore' },
                    { dt: 'Engagement Type', dd: 'RISC-V ISA Compliance Verification' },
                    { dt: 'Architecture', dd: 'RV64GC (64-bit Application Processor)' },
                    { dt: 'Process Node', dd: '28 nm' },
                    { dt: 'Custom Extensions', dd: 'DSP SIMD, AES/SHA Crypto, Memory Tagging' },
                    { dt: 'ACT Tests Passed', dd: '4,800+ (100%)' },
                    { dt: 'Formal Properties', dd: '95 Proven (RVFI)' },
                    { dt: 'Bugs Found', dd: '9 (2 Critical, 4 Major, 3 Minor)' },
                    { dt: 'Certification', dd: 'RISC-V International Compliant' }].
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