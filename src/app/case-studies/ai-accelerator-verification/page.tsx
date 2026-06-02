import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AppImage from '@/components/ui/AppImage';

export const metadata: Metadata = {
  title: 'AI Accelerator Verification Case Study — 98.7% Coverage in 12 Weeks | SNS',
  description: 'How Smart Neural Solutions achieved 98.7% functional coverage for a custom matrix-multiply AI accelerator in 12 weeks using UVM, SystemVerilog, and constrained-random verification — with zero critical DV escapes.',
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://sneurals.com'}/case-studies/ai-accelerator-verification`
  },
  openGraph: {
    type: 'article',
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://sneurals.com'}/case-studies/ai-accelerator-verification`,
    title: 'AI Accelerator Verification Case Study — 98.7% Coverage in 12 Weeks | SNS',
    description: 'Full-stack UVM verification of a custom matrix-multiply accelerator targeting LLM inference, achieving near-complete functional coverage with zero critical escapes.',
    siteName: 'Smart Neural Solutions',
    images: [{ url: "https://img.rocket.new/generatedImages/rocket_gen_img_14cd26a25-1765300419198.png", width: 1200, height: 630, alt: 'AI accelerator chip verification' }]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Accelerator Verification — 98.7% Coverage in 12 Weeks | SNS',
    description: 'Full-stack UVM verification of a custom matrix-multiply accelerator targeting LLM inference.',
    images: ['https://images.unsplash.com/photo-1660479504495-dde182618c25?w=1200&h=630&fit=crop']
  }
};

export default function AIAcceleratorCaseStudy() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://sneurals.com';
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'AI Accelerator Verification — 98.7% Functional Coverage in 12 Weeks',
    description: 'Full-stack UVM verification of a custom matrix-multiply accelerator targeting LLM inference.',
    author: { '@type': 'Organization', name: 'Smart Neural Solutions LLP', url: baseUrl },
    publisher: { '@type': 'Organization', name: 'Smart Neural Solutions LLP', url: baseUrl },
    url: `${baseUrl}/case-studies/ai-accelerator-verification`,
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_163878b56-1768642141040.png",
    articleSection: 'Case Study',
    keywords: 'UVM, SystemVerilog, AI accelerator verification, functional coverage, constrained random, matrix multiply, LLM inference chip'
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
              <span className="text-xs font-mono px-3 py-1 rounded-full border border-border text-muted-foreground">UVM</span>
              <span className="text-xs font-mono px-3 py-1 rounded-full border border-border text-muted-foreground">SystemVerilog</span>
              <span className="text-xs font-mono px-3 py-1 rounded-full border border-border text-muted-foreground">Coverage Closure</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tighter text-foreground mb-4 max-w-3xl">
              AI Accelerator <span className="text-gradient-cyan">Verification</span>
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed mb-8">
              Full-stack UVM verification of a custom matrix-multiply accelerator targeting large language model (LLM) inference — 98.7% functional coverage achieved in 12 weeks with zero critical design verification escapes.
            </p>
            {/* Key metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-0">
              {[
              { label: 'Functional Coverage', value: '98.7%' },
              { label: 'Engagement Duration', value: '12 Weeks' },
              { label: 'DV Escapes', value: '0 Critical' },
              { label: 'Test Cases', value: '2,400+' }].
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
              src="https://images.unsplash.com/photo-1716436329475-4c55d05383bb"
              alt="Close-up of AI accelerator chip circuit board with blue LED illumination showing dense semiconductor interconnects"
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

              {/* Main content */}
              <div className="lg:col-span-2 space-y-10">

                {/* Background */}
                <section>
                  <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
                    <span className="w-8 h-px bg-primary" aria-hidden="true" />
                    Background & Challenge
                  </h2>
                  <div className="space-y-4 text-sm sm:text-base text-foreground/75 leading-relaxed">
                    <p>
                      The client — a stealth-mode AI semiconductor startup — had designed a custom systolic-array matrix-multiply unit (MMU) optimised for transformer-based LLM inference workloads. The design targeted 8-bit integer (INT8) and 4-bit (INT4) quantised inference, a technique validated extensively in the literature: Nagel et al. (2021) demonstrated that INT8 post-training quantisation preserves model accuracy within 1% of FP32 baselines on standard benchmarks (<em>A White Paper on Neural Network Quantization</em>, Qualcomm AI Research).
                    </p>
                    <p>
                      The client required a production-grade verification environment before taping out on TSMC N5 (5 nm FinFET). The primary challenge was the combinatorial explosion of legal input stimuli: a 128×128 systolic array with configurable precision modes, sparsity support, and a custom DMA interface created an enormous verification space that directed testing alone could not adequately cover.
                    </p>
                    <p>
                      Industry data from the 2022 Wilson Research Group Functional Verification Study confirms that insufficient functional coverage is the leading cause of post-silicon bugs in custom accelerators, with 67% of design teams reporting coverage closure as their top verification challenge.
                    </p>
                  </div>
                </section>

                {/* Methodology */}
                <section>
                  <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
                    <span className="w-8 h-px bg-primary" aria-hidden="true" />
                    Verification Methodology
                  </h2>
                  <div className="space-y-4 text-sm sm:text-base text-foreground/75 leading-relaxed">
                    <p>
                      SNS deployed a layered Universal Verification Methodology (UVM) environment per the IEEE 1800.2-2020 standard. The testbench architecture comprised a reference model written in C++ (bit-accurate to the RTL), a SystemVerilog UVM agent for the AXI4-Stream data interface, a coverage-driven verification (CDV) plan aligned to the design specification, and a constrained-random stimulus generator targeting corner cases identified through formal analysis.
                    </p>
                    <p>
                      <strong className="text-foreground">Constrained-Random Verification (CRV):</strong> Following the methodology described by Bergeron et al. in <em>Writing Testbenches Using SystemVerilog</em> (Springer, 2006), we defined 47 functional coverage groups covering precision modes (INT4/INT8/FP16), matrix dimensions (1×1 to 128×128), sparsity ratios (0–90%), and DMA burst patterns. Constraints were iteratively refined using coverage feedback — a technique empirically shown to reduce time-to-closure by 35–50% versus purely random approaches (Tasiran & Keutzer, <em>A Functional Validation Technique</em>, IEEE TCAD 2001).
                    </p>
                    <p>
                      <strong className="text-foreground">Formal Property Verification:</strong> Concurrent assertions (SVA) were written for all handshake protocols on the AXI4-Stream interface and the internal accumulator overflow conditions. Formal tools exhaustively proved 23 properties, eliminating an entire class of potential corner-case bugs that simulation alone would require millions of cycles to expose.
                    </p>
                    <p>
                      <strong className="text-foreground">Reference Model Correlation:</strong> Every simulation cycle, the UVM scoreboard compared RTL outputs against the C++ golden reference model. Numerical accuracy was validated against IEEE 754-2019 rounding semantics for FP16 paths and against the ARM ACLE intrinsic specifications for INT8/INT4 dot-product operations.
                    </p>
                  </div>
                </section>

                {/* Results */}
                <section>
                  <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
                    <span className="w-8 h-px bg-primary" aria-hidden="true" />
                    Results & Outcomes
                  </h2>
                  <div className="space-y-4 text-sm sm:text-base text-foreground/75 leading-relaxed">
                    <p>
                      Over 12 weeks, the SNS team executed 2,400+ directed and constrained-random test cases, achieving <strong className="text-foreground">98.7% functional coverage</strong> across all defined coverage groups. The remaining 1.3% of uncovered bins were formally proven unreachable due to architectural constraints, documented and signed off by the client's design team.
                    </p>
                    <p>
                      Fourteen RTL bugs were discovered and resolved during the engagement: 3 critical (would have caused incorrect computation results in production), 8 major (protocol violations detectable post-silicon), and 3 minor (performance degradation under specific sparsity patterns). Zero design verification escapes reached the tape-out netlist.
                    </p>
                    <p>
                      The client successfully taped out on schedule. Post-silicon bring-up confirmed correct INT8 inference on ResNet-50 and BERT-base benchmarks, with throughput matching the RTL performance model within 2% — validating the accuracy of the verification environment.
                    </p>
                  </div>
                </section>

                {/* Scientific References */}
                <section>
                  <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
                    <span className="w-8 h-px bg-primary" aria-hidden="true" />
                    Scientific & Standards References
                  </h2>
                  <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground font-mono">
                    <li className="flex gap-2"><span className="text-primary flex-shrink-0">→</span> IEEE 1800.2-2020: Universal Verification Methodology (UVM) Standard</li>
                    <li className="flex gap-2"><span className="text-primary flex-shrink-0">→</span> IEEE 1800-2017: SystemVerilog Unified Hardware Design, Specification, and Verification Language</li>
                    <li className="flex gap-2"><span className="text-primary flex-shrink-0">→</span> Nagel et al. (2021). <em>A White Paper on Neural Network Quantization</em>. Qualcomm AI Research.</li>
                    <li className="flex gap-2"><span className="text-primary flex-shrink-0">→</span> Wilson Research Group (2022). <em>Functional Verification Study</em>. Siemens EDA.</li>
                    <li className="flex gap-2"><span className="text-primary flex-shrink-0">→</span> Bergeron, J. et al. (2006). <em>Writing Testbenches Using SystemVerilog</em>. Springer.</li>
                    <li className="flex gap-2"><span className="text-primary flex-shrink-0">→</span> Tasiran, S. & Keutzer, K. (2001). A Functional Validation Technique. <em>IEEE TCAD</em>, 20(12).</li>
                    <li className="flex gap-2"><span className="text-primary flex-shrink-0">→</span> IEEE 754-2019: Standard for Floating-Point Arithmetic</li>
                    <li className="flex gap-2"><span className="text-primary flex-shrink-0">→</span> ARM ACLE Q3 2023: ARM C Language Extensions for NEON/SVE dot-product intrinsics</li>
                  </ul>
                </section>
              </div>

              {/* Sidebar */}
              <aside className="space-y-6">
                <div className="glass-dark rounded-xl border border-border p-5 sticky top-24">
                  <h3 className="text-sm font-bold text-foreground mb-4 font-mono uppercase tracking-wider">Engagement Summary</h3>
                  <dl className="space-y-3 text-sm">
                    {[
                    { dt: 'Client', dd: 'Stealth AI Startup' },
                    { dt: 'Engagement Type', dd: 'Verification as a Service (VaaS)' },
                    { dt: 'Duration', dd: '12 Weeks' },
                    { dt: 'Process Node', dd: 'TSMC N5 (5 nm FinFET)' },
                    { dt: 'Design Type', dd: 'Custom Systolic-Array MMU' },
                    { dt: 'Target Application', dd: 'LLM Inference (INT4/INT8)' },
                    { dt: 'Coverage Achieved', dd: '98.7% Functional' },
                    { dt: 'Bugs Found', dd: '14 (3 Critical, 8 Major, 3 Minor)' },
                    { dt: 'DV Escapes', dd: '0 Critical' }].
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

                {/* Other case studies */}
                <div className="glass-dark rounded-xl border border-border p-5">
                  <h3 className="text-sm font-bold text-foreground mb-4 font-mono uppercase tracking-wider">Other Case Studies</h3>
                  <ul className="space-y-3">
                    {[
                    { href: '/case-studies/automotive-soc-asil-b', label: 'Automotive SoC — ASIL-B' },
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