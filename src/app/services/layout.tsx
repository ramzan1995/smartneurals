import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Verification Services — UVM, RISC-V, Automotive | Smart Neural Solutions',
  description: 'Comprehensive semiconductor verification services: UVM testbench development, RISC-V compliance, automotive SoC validation, and advanced training programs.',
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/services`,
  },
  openGraph: {
    type: 'website',
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/services`,
    title: 'Verification Services — UVM, RISC-V, Automotive',
    description: 'Comprehensive semiconductor verification services: UVM testbench development, RISC-V compliance, automotive SoC validation, and advanced training programs.',
    siteName: 'Smart Neural Solutions',
    images: [
      {
        url: '/assets/images/SNS_LOGO-03-1777070345592.jpg',
        width: 1200,
        height: 630,
        alt: 'Smart Neural Solutions verification services',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Verification Services — UVM, RISC-V, Automotive',
    description: 'Comprehensive semiconductor verification services: UVM testbench development, RISC-V compliance, automotive SoC validation.',
    images: ['/assets/images/SNS_LOGO-03-1777070345592.jpg'],
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
