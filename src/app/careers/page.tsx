import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CareersHero from '@/app/careers/components/CareersHero';
import JobListings from '@/app/careers/components/JobListings';
import CultureSection from '@/app/careers/components/CultureSection';
import PerksSection from '@/app/careers/components/PerksSection';
import HiringProcess from '@/app/careers/components/HiringProcess';

export default function CareersPage() {
  return (
    <main id="main-content" className="bg-background overflow-x-hidden">
      <Header />
      <CareersHero />
      <JobListings />
      <CultureSection />
      <PerksSection />
      <HiringProcess />
      <Footer />
    </main>
  );
}