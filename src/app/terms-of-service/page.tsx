import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Service | Smart Neural Solutions LLP',
  description:
    'Terms of Service for Smart Neural Solutions LLP — the rules and conditions governing use of our website and services.',
};

const sections = [
  {
    id: 'acceptance',
    title: '1. Acceptance of Terms',
    content: (
      <p>
        By accessing or using the website at{' '}
        <a href="https://sneurals.com" className="text-cyan-400 hover:text-cyan-300 underline underline-offset-2">
          sneurals.com
        </a>{' '}
        (&quot;Site&quot;) or any services offered by Smart Neural Solutions LLP (&quot;SNS&quot;, &quot;we&quot;, &quot;our&quot;, or
        &quot;us&quot;), you agree to be bound by these Terms of Service (&quot;Terms&quot;). If you do not agree to these
        Terms, please do not use our Site or services. These Terms apply to all visitors, clients, training
        enrollees, job applicants, and any other users of our Site.
      </p>
    ),
  },
  {
    id: 'services',
    title: '2. Description of Services',
    content: (
      <>
        <p className="mb-3">Smart Neural Solutions LLP provides the following services:</p>
        <ul className="space-y-2">
          {[
            'Semiconductor Verification Services: Functional verification, UVM-based testbench development, formal verification, and coverage closure for ASIC and FPGA designs.',
            'RISC-V IP Cores: Design, licensing, and integration support for custom RISC-V processor IP cores targeting automotive, IoT, and edge AI applications.',
            'Verification as a Service (VaaS): Flexible, subscription-based or project-based verification engagements for global semiconductor companies.',
            'Embedded Systems & AI Solutions: Neural inference engine development, automotive-grade embedded firmware, and AI-accelerated hardware design.',
            'Training Programmes: Instructor-led and self-paced courses in VLSI design, RISC-V architecture, UVM methodology, and embedded systems for engineering professionals and students.',
            'Consulting & Advisory: Technical consulting for chip design teams on verification strategy, tool selection, and methodology.',
          ].map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400/70 flex-shrink-0" aria-hidden="true" />
              <span className="text-muted-foreground">{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-muted-foreground">
          We reserve the right to modify, suspend, or discontinue any service at any time with reasonable
          notice.
        </p>
      </>
    ),
  },
  {
    id: 'use-of-site',
    title: '3. Permitted Use of the Site',
    content: (
      <>
        <p className="mb-3">You agree to use the Site only for lawful purposes. You must not:</p>
        <ul className="space-y-2">
          {[
            'Use the Site in any way that violates applicable Indian or international laws or regulations.',
            'Transmit unsolicited commercial communications (spam) or engage in phishing.',
            'Attempt to gain unauthorised access to any part of the Site, our servers, or any connected systems.',
            'Scrape, crawl, or systematically extract data from the Site without our prior written consent.',
            'Upload or transmit malicious code, viruses, or any software intended to damage or disrupt the Site.',
            'Impersonate SNS, its employees, or any other person or entity.',
            'Use the Site to infringe the intellectual property rights of SNS or any third party.',
          ].map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400/70 flex-shrink-0" aria-hidden="true" />
              <span className="text-muted-foreground">{item}</span>
            </li>
          ))}
        </ul>
      </>
    ),
  },
  {
    id: 'training',
    title: '4. Training Enrolment & Payments',
    content: (
      <>
        <p className="mb-3">
          When you enrol in an SNS training programme, the following terms apply:
        </p>
        <ul className="space-y-2">
          {[
            'Enrolment Confirmation: Your enrolment is confirmed only upon receipt of full payment (or an approved instalment plan) and a written confirmation from SNS.',
            'Fees: Training fees are as published on the Site at the time of enrolment. SNS reserves the right to revise fees for future cohorts.',
            'Cancellation by Participant: Cancellations made more than 7 days before the course start date are eligible for a full refund. Cancellations within 7 days of the start date are non-refundable but may be transferred to a future cohort.',
            'Cancellation by SNS: If SNS cancels a course, enrolled participants will receive a full refund or the option to transfer to an equivalent future cohort.',
            'Certificates: Certificates of completion are issued only upon satisfactory completion of all course requirements, including assessments.',
            'Intellectual Property: All course materials, recordings, and content provided during training remain the intellectual property of SNS and may not be reproduced or redistributed without written permission.',
          ].map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400/70 flex-shrink-0" aria-hidden="true" />
              <span className="text-muted-foreground">{item}</span>
            </li>
          ))}
        </ul>
      </>
    ),
  },
  {
    id: 'client-services',
    title: '5. Professional Services Engagements',
    content: (
      <p>
        Semiconductor verification, RISC-V IP licensing, VaaS, and consulting engagements are governed by
        separate Master Service Agreements (MSAs) or Statements of Work (SOWs) executed between SNS and the
        client. In the event of any conflict between these Terms and a signed MSA/SOW, the MSA/SOW shall
        prevail. These Terms apply to the extent not superseded by such agreements.
      </p>
    ),
  },
  {
    id: 'ip',
    title: '6. Intellectual Property',
    content: (
      <>
        <p className="mb-3">
          All content on the Site — including but not limited to text, graphics, logos, icons, images,
          audio clips, code, and software — is the property of Smart Neural Solutions LLP or its content
          suppliers and is protected by Indian and international copyright, trademark, and intellectual
          property laws.
        </p>
        <ul className="space-y-2">
          {[
            'You may view and print pages from the Site for personal, non-commercial use only.',
            'You must not reproduce, distribute, modify, create derivative works of, or commercially exploit any content without our prior written consent.',
            'The SNS name, logo, and tagline "Imagination. Innovation. Technology." are trademarks of Smart Neural Solutions LLP. Unauthorised use is prohibited.',
            'Any RISC-V IP cores, verification IP, or software tools developed by SNS are proprietary and subject to separate licensing agreements.',
          ].map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400/70 flex-shrink-0" aria-hidden="true" />
              <span className="text-muted-foreground">{item}</span>
            </li>
          ))}
        </ul>
      </>
    ),
  },
  {
    id: 'confidentiality',
    title: '7. Confidentiality',
    content: (
      <p>
        Any technical information, design files, specifications, or business information shared by clients
        with SNS in the course of a service engagement is treated as confidential. SNS will not disclose
        such information to third parties without the client&apos;s prior written consent, except as required
        by law. Clients are similarly expected to treat SNS&apos;s proprietary methodologies, tools, and
        processes as confidential.
      </p>
    ),
  },
  {
    id: 'disclaimers',
    title: '8. Disclaimers & Warranties',
    content: (
      <>
        <p className="mb-3">
          The Site and its content are provided on an &quot;as is&quot; and &quot;as available&quot; basis without any
          warranties of any kind, express or implied, including but not limited to:
        </p>
        <ul className="space-y-2">
          {[
            'Warranties of merchantability, fitness for a particular purpose, or non-infringement.',
            'Guarantees that the Site will be uninterrupted, error-free, or free of viruses.',
            'Accuracy, completeness, or timeliness of any information on the Site.',
          ].map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400/70 flex-shrink-0" aria-hidden="true" />
              <span className="text-muted-foreground">{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-muted-foreground">
          Information on the Site regarding services, training, and job openings is for general informational
          purposes only and does not constitute a binding offer or guarantee of availability.
        </p>
      </>
    ),
  },
  {
    id: 'liability',
    title: '9. Limitation of Liability',
    content: (
      <p>
        To the fullest extent permitted by applicable law, Smart Neural Solutions LLP, its directors,
        employees, and affiliates shall not be liable for any indirect, incidental, special, consequential,
        or punitive damages arising from your use of the Site or services, including but not limited to loss
        of data, loss of profits, or business interruption, even if SNS has been advised of the possibility
        of such damages. Our total aggregate liability for any claim arising from these Terms or your use of
        the Site shall not exceed the amount paid by you to SNS in the three months preceding the claim.
      </p>
    ),
  },
  {
    id: 'indemnification',
    title: '10. Indemnification',
    content: (
      <p>
        You agree to indemnify, defend, and hold harmless Smart Neural Solutions LLP and its officers,
        directors, employees, and agents from and against any claims, liabilities, damages, losses, and
        expenses (including reasonable legal fees) arising out of or in connection with your use of the
        Site, your violation of these Terms, or your infringement of any third-party rights.
      </p>
    ),
  },
  {
    id: 'third-party',
    title: '11. Third-Party Links & Services',
    content: (
      <p>
        The Site may contain links to third-party websites or services. These links are provided for
        convenience only. SNS does not endorse, control, or assume responsibility for the content, privacy
        policies, or practices of any third-party sites. Your interactions with third-party sites are
        governed by their respective terms and policies.
      </p>
    ),
  },
  {
    id: 'governing-law',
    title: '12. Governing Law & Dispute Resolution',
    content: (
      <p>
        These Terms are governed by and construed in accordance with the laws of India. Any disputes arising
        out of or relating to these Terms or your use of the Site shall first be attempted to be resolved
        through good-faith negotiation. If unresolved within 30 days, disputes shall be subject to the
        exclusive jurisdiction of the courts located in India. For professional service engagements, dispute
        resolution mechanisms specified in the applicable MSA/SOW shall take precedence.
      </p>
    ),
  },
  {
    id: 'changes',
    title: '13. Changes to These Terms',
    content: (
      <p>
        SNS reserves the right to update or modify these Terms at any time. Changes will be effective
        immediately upon posting to the Site with an updated &quot;Last Updated&quot; date. Your continued use of
        the Site after changes are posted constitutes your acceptance of the revised Terms. We encourage
        you to review these Terms periodically.
      </p>
    ),
  },
  {
    id: 'contact',
    title: '14. Contact Us',
    content: (
      <>
        <p className="mb-3">
          For questions about these Terms of Service, please contact us:
        </p>
        <div className="bg-white/5 border border-border rounded-xl p-5 space-y-2 font-mono text-sm">
          <p className="text-foreground font-semibold">Smart Neural Solutions LLP</p>
          <p className="text-muted-foreground">India</p>
          <p>
            <span className="text-muted-foreground">Email: </span>
            <a href="mailto:legal@sneurals.com" className="text-cyan-400 hover:text-cyan-300 underline underline-offset-2">
              legal@sneurals.com
            </a>
          </p>
          <p>
            <span className="text-muted-foreground">Website: </span>
            <a href="https://sneurals.com" className="text-cyan-400 hover:text-cyan-300 underline underline-offset-2">
              sneurals.com
            </a>
          </p>
        </div>
      </>
    ),
  },
];

export default function TermsOfServicePage() {
  return (
    <main className="relative min-h-screen bg-background overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" aria-hidden="true" />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(0,191,255,0.06) 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="relative container max-w-4xl mx-auto px-4 sm:px-6 pt-28 sm:pt-32 pb-20 sm:pb-28">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs font-mono text-muted-foreground mb-8" aria-label="Breadcrumb">
          <Link href="/homepage" className="hover:text-cyan-400 transition-colors">Home</Link>
          <span aria-hidden="true">/</span>
          <span className="text-foreground">Terms of Service</span>
        </nav>

        {/* Header */}
        <div className="mb-10 sm:mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/5 text-xs font-mono text-cyan-400 tracking-wider uppercase">
            Legal Document
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tighter text-foreground leading-tight">
            Terms of <span className="text-gradient-cyan">Service</span>
          </h1>
          <p className="text-muted-foreground text-sm font-mono">
            Last Updated: <span className="text-foreground">April 25, 2025</span>
          </p>
          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-2xl">
            Please read these Terms carefully before using our website or engaging our services. They govern
            your relationship with Smart Neural Solutions LLP.
          </p>
        </div>

        {/* Table of Contents */}
        <div className="mb-10 bg-white/5 border border-border rounded-2xl p-5 sm:p-6">
          <p className="text-xs font-mono text-cyan-400/80 uppercase tracking-[0.15em] mb-4">Table of Contents</p>
          <ol className="grid sm:grid-cols-2 gap-x-8 gap-y-1.5">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="text-sm text-muted-foreground hover:text-cyan-400 transition-colors duration-200 hover:underline underline-offset-2"
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </div>

        {/* Sections */}
        <div className="space-y-10 sm:space-y-12">
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-24">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-1 h-6 rounded-full bg-gradient-to-b from-cyan-400 to-cyan-400/20 flex-shrink-0" aria-hidden="true" />
                <h2 className="text-lg sm:text-xl font-bold text-foreground">{s.title}</h2>
              </div>
              <div className="pl-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
                {s.content}
              </div>
            </section>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 sm:mt-16 pt-8 border-t border-border/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            Questions about these terms?{' '}
            <a href="mailto:legal@sneurals.com" className="text-cyan-400 hover:text-cyan-300 underline underline-offset-2">
              Contact our legal team
            </a>
          </p>
          <Link
            href="/terms-of-service#acceptance"
            className="text-xs font-mono text-muted-foreground hover:text-cyan-400 transition-colors flex items-center gap-1.5"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5L12 3m0 0l7.5 7.5M12 3v18" />
            </svg>
            Back to top
          </Link>
        </div>
      </div>
    </main>
  );
}
