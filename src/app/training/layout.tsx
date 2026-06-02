import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Advanced Verification Training — UVM, RISC-V, Automotive | Smart Neural Solutions',
  description: 'Master semiconductor verification with our comprehensive training programs. Learn UVM, RISC-V compliance, automotive safety, and advanced methodologies with industry experts.',
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/training`,
  },
  openGraph: {
    type: 'website',
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/training`,
    title: 'Advanced Verification Training — UVM, RISC-V, Automotive',
    description: 'Master semiconductor verification with our comprehensive training programs. Learn UVM, RISC-V compliance, automotive safety, and advanced methodologies.',
    siteName: 'Smart Neural Solutions',
    images: [
      {
        url: '/assets/images/SNS_LOGO-03-1777070345592.jpg',
        width: 1200,
        height: 630,
        alt: 'Smart Neural Solutions training programs',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Advanced Verification Training — UVM, RISC-V, Automotive',
    description: 'Master semiconductor verification with our comprehensive training programs. Learn UVM, RISC-V compliance, automotive safety, and advanced methodologies.',
    images: ['/assets/images/SNS_LOGO-03-1777070345592.jpg'],
  },
};

export default function TrainingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
