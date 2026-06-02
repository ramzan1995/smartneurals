import React, { Suspense } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ConfirmationContent from './components/ConfirmationContent';

export default function ConfirmationPage() {
  return (
    <main className="bg-background overflow-x-hidden min-h-screen flex flex-col">
      <Header />
      <div className="flex-1">
        <Suspense fallback={
          <div className="flex items-center justify-center min-h-[60vh]">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        }>
          <ConfirmationContent />
        </Suspense>
      </div>
      <Footer />
    </main>
  );
}
