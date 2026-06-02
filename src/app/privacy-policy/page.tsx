import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy | Smart Neural Solutions LLP',
  description:
    'Privacy Policy for Smart Neural Solutions LLP — how we collect, use, and protect your personal information.',
};

const sections = [
  {
    id: 'introduction',
    title: '1. Introduction',
    content: (
      <>
        <p>
          Smart Neural Solutions LLP (&quot;SNS&quot;, &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) is a semiconductor
          verification and embedded systems company registered in India. We are committed to protecting the
          privacy of visitors to our website (<a href="https://sneurals.com" className="text-cyan-400 hover:text-cyan-300 underline underline-offset-2">sneurals.com</a>),
          prospective clients, training enrollees, job applicants, and newsletter subscribers.
        </p>
        <p className="mt-3">
          This Privacy Policy explains what personal data we collect, why we collect it, how we use it, and
          your rights regarding that data. By using our website or services, you agree to the practices
          described in this policy.
        </p>
      </>
    ),
  },
  {
    id: 'data-collected',
    title: '2. Information We Collect',
    content: (
      <>
        <p className="mb-3">We collect information in the following categories:</p>
        <ul className="space-y-3">
          {[
            {
              label: 'Contact & Inquiry Data',
              detail:
                'Name, email address, phone number, company name, and message content submitted through our Contact form or direct email.',
            },
            {
              label: 'Training Enrollment Data',
              detail:
                'Full name, email, phone number, educational background, and course preferences provided when enrolling in our VLSI, RISC-V, or embedded systems training programmes.',
            },
            {
              label: 'Job Application Data',
              detail:
                'Resume/CV, cover letter, work experience, educational qualifications, and contact details submitted via our Careers page.',
            },
            {
              label: 'Newsletter Subscription Data',
              detail:
                'Email address collected when you subscribe to our newsletter for updates on semiconductor trends, SNS news, and training announcements.',
            },
            {
              label: 'Usage & Analytics Data',
              detail:
                'Pages visited, time on site, referring URLs, browser type, and device information collected automatically via cookies and analytics tools (e.g., Google Analytics) to improve our website.',
            },
            {
              label: 'Blog Interaction Data',
              detail:
                'Name, email, and comment content when you submit a comment on our blog posts.',
            },
          ].map((item) => (
            <li key={item.label} className="flex gap-3">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" aria-hidden="true" />
              <span>
                <span className="font-semibold text-foreground">{item.label}:</span>{' '}
                <span className="text-muted-foreground">{item.detail}</span>
              </span>
            </li>
          ))}
        </ul>
      </>
    ),
  },
  {
    id: 'how-we-use',
    title: '3. How We Use Your Information',
    content: (
      <>
        <p className="mb-3">We use the collected data for the following purposes:</p>
        <ul className="space-y-2">
          {[
            'Responding to service inquiries and providing requested information about our semiconductor verification, RISC-V IP, or VaaS offerings.',
            'Processing and managing training enrolments, issuing confirmations, and communicating course schedules.',
            'Evaluating job applications and contacting shortlisted candidates.',
            'Sending newsletters and updates to subscribers who have opted in (you may unsubscribe at any time).',
            'Improving website performance, user experience, and content relevance through aggregated analytics.',
            'Complying with applicable Indian laws and regulations, including the Information Technology Act, 2000.',
            'Preventing fraud, abuse, or unauthorised access to our systems.',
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
    id: 'data-sharing',
    title: '4. Data Sharing & Disclosure',
    content: (
      <>
        <p className="mb-3">
          We do <span className="font-semibold text-foreground">not</span> sell, rent, or trade your personal
          information to third parties. We may share data only in the following limited circumstances:
        </p>
        <ul className="space-y-2">
          {[
            'Service Providers: Trusted third-party vendors (e.g., Supabase for database hosting, email delivery services) who process data on our behalf under strict confidentiality obligations.',
            'Legal Compliance: When required by law, court order, or government authority under Indian jurisdiction.',
            'Business Transfers: In the event of a merger, acquisition, or asset sale, your data may be transferred as part of that transaction, subject to equivalent privacy protections.',
            'Consent: With your explicit consent for any purpose not listed here.',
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
    id: 'data-retention',
    title: '5. Data Retention',
    content: (
      <p>
        We retain personal data only as long as necessary for the purpose it was collected or as required by
        applicable law. Contact inquiry data is retained for up to 2 years. Training enrolment records are
        retained for up to 5 years for certification and audit purposes. Job application data is retained for
        12 months after the position is filled. Newsletter subscriber data is retained until you unsubscribe.
        Analytics data is retained in aggregated, anonymised form indefinitely.
      </p>
    ),
  },
  {
    id: 'cookies',
    title: '6. Cookies & Tracking Technologies',
    content: (
      <>
        <p className="mb-3">
          Our website uses cookies and similar technologies to enhance your browsing experience and collect
          analytics data. We use:
        </p>
        <ul className="space-y-2">
          {[
            'Essential Cookies: Required for basic website functionality (e.g., session management).',
            'Analytics Cookies: Google Analytics to understand how visitors interact with our site. This data is anonymised and aggregated.',
            'Preference Cookies: To remember your settings and preferences across visits.',
          ].map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400/70 flex-shrink-0" aria-hidden="true" />
              <span className="text-muted-foreground">{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-muted-foreground">
          You can control cookie settings through your browser. Disabling cookies may affect certain website
          features.
        </p>
      </>
    ),
  },
  {
    id: 'security',
    title: '7. Data Security',
    content: (
      <p>
        We implement industry-standard technical and organisational measures to protect your personal data
        against unauthorised access, alteration, disclosure, or destruction. Our database infrastructure is
        hosted on Supabase with row-level security policies. However, no method of transmission over the
        internet is 100% secure, and we cannot guarantee absolute security.
      </p>
    ),
  },
  {
    id: 'your-rights',
    title: '8. Your Rights',
    content: (
      <>
        <p className="mb-3">
          Subject to applicable law, you have the following rights regarding your personal data:
        </p>
        <ul className="space-y-2">
          {[
            'Access: Request a copy of the personal data we hold about you.',
            'Correction: Request correction of inaccurate or incomplete data.',
            'Deletion: Request deletion of your personal data, subject to legal retention obligations.',
            'Withdrawal of Consent: Withdraw consent for newsletter subscriptions or other consent-based processing at any time.',
            'Objection: Object to processing of your data for direct marketing purposes.',
          ].map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400/70 flex-shrink-0" aria-hidden="true" />
              <span className="text-muted-foreground">{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-muted-foreground">
          To exercise any of these rights, contact us at{' '}
          <a href="mailto:privacy@sneurals.com" className="text-cyan-400 hover:text-cyan-300 underline underline-offset-2">
            privacy@sneurals.com
          </a>
          . We will respond within 30 days.
        </p>
      </>
    ),
  },
  {
    id: 'third-party',
    title: '9. Third-Party Links',
    content: (
      <p>
        Our website may contain links to third-party websites (e.g., LinkedIn, GitHub, partner organisations).
        We are not responsible for the privacy practices of those sites. We encourage you to review their
        privacy policies before providing any personal information.
      </p>
    ),
  },
  {
    id: 'children',
    title: '10. Children\'s Privacy',
    content: (
      <p>
        Our services are not directed at individuals under the age of 18. We do not knowingly collect personal
        data from minors. If you believe a minor has submitted personal data to us, please contact us
        immediately and we will delete it.
      </p>
    ),
  },
  {
    id: 'changes',
    title: '11. Changes to This Policy',
    content: (
      <p>
        We may update this Privacy Policy from time to time to reflect changes in our practices or applicable
        law. The &quot;Last Updated&quot; date at the top of this page will reflect the most recent revision. Continued
        use of our website after changes constitutes acceptance of the updated policy.
      </p>
    ),
  },
  {
    id: 'contact',
    title: '12. Contact Us',
    content: (
      <>
        <p className="mb-3">
          For any questions, concerns, or requests regarding this Privacy Policy or your personal data,
          please reach out to us:
        </p>
        <div className="bg-white/5 border border-border rounded-xl p-5 space-y-2 font-mono text-sm">
          <p className="text-foreground font-semibold">Smart Neural Solutions LLP</p>
          <p className="text-muted-foreground">India</p>
          <p>
            <span className="text-muted-foreground">Email: </span>
            <a href="mailto:privacy@sneurals.com" className="text-cyan-400 hover:text-cyan-300 underline underline-offset-2">
              privacy@sneurals.com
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

export default function PrivacyPolicyPage() {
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
          <span className="text-foreground">Privacy Policy</span>
        </nav>

        {/* Header */}
        <div className="mb-10 sm:mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/5 text-xs font-mono text-cyan-400 tracking-wider uppercase">
            Legal Document
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tighter text-foreground leading-tight">
            Privacy <span className="text-gradient-cyan">Policy</span>
          </h1>
          <p className="text-muted-foreground text-sm font-mono">
            Last Updated: <span className="text-foreground">April 25, 2025</span>
          </p>
          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-2xl">
            Your privacy matters to us. This policy outlines how Smart Neural Solutions LLP collects,
            uses, and safeguards your personal information.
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
            Have questions about your data?{' '}
            <a href="mailto:privacy@sneurals.com" className="text-cyan-400 hover:text-cyan-300 underline underline-offset-2">
              Contact our privacy team
            </a>
          </p>
          <Link
            href="/privacy-policy#introduction"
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
