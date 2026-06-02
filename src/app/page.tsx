import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/app/components/HeroSection';
import ServicesBento from '@/app/components/ServicesBento';
import WhySNSSection from '@/app/components/WhySNSSection';
import ProcessSection from '@/app/components/ProcessSection';
import CaseStudiesSection from '@/app/components/CaseStudiesSection';
import TrainingCTASection from '@/app/components/TrainingCTASection';
import NewsletterSection from '@/app/components/NewsletterSection';
import { webPageSchema } from '@/lib/schemas';

export const metadata: Metadata = {
  title: 'Smart Neural Solutions — Semiconductor Verification & RISC-V Lab',
  description: 'India\'s specialized verification partner for AI accelerator startups, Automotive SoCs, and RISC-V designs. UVM testbench creation, RISC-V compliance, and advanced training.',
  alternates: {
    canonical: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  },
  openGraph: {
    type: 'website',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    title: 'Smart Neural Solutions — Semiconductor Verification & RISC-V Lab',
    description: 'India\'s specialized verification partner for AI accelerator startups, Automotive SoCs, and RISC-V designs.',
    siteName: 'Smart Neural Solutions',
    images: [
      {
        url: '/assets/images/SNS_LOGO-03-1777070345592.jpg',
        width: 1200,
        height: 630,
        alt: 'Smart Neural Solutions LLP logo',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Smart Neural Solutions — Semiconductor Verification & RISC-V Lab',
    description: 'India\'s specialized verification partner for AI accelerator startups, Automotive SoCs, and RISC-V designs.',
    images: ['/assets/images/SNS_LOGO-03-1777070345592.jpg'],
  },
};

export default function HomePage() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const schema = webPageSchema(
    'Smart Neural Solutions — Semiconductor Verification & RISC-V Lab',
    'India\'s specialized verification partner for AI accelerator startups, Automotive SoCs, and RISC-V designs.',
    baseUrl
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema),
        }}
      />
      <main id="main-content" className="bg-background overflow-x-hidden">
        <Header />
        <HeroSection />
        <ServicesBento />
        <WhySNSSection />
        <ProcessSection />
        <CaseStudiesSection />
        <TrainingCTASection />
        <NewsletterSection />
        <Footer />
      </main>
    </>
  );
}