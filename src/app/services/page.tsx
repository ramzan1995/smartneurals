import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ServicesHero from '@/app/services/components/ServicesHero';
import VaaSSection from '@/app/services/components/VaaSSection';
import RISCVSection from '@/app/services/components/RISCVSection';
import EngagementSection from '@/app/services/components/EngagementSection';

export default function ServicesPage() {
  return (
    <main id="main-content" className="bg-background overflow-x-hidden">
      <Header />
      <ServicesHero />
      <VaaSSection />
      <RISCVSection />
      <EngagementSection />
      <Footer />
    </main>
  );
}