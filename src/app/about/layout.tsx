import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Smart Neural Solutions — Semiconductor Verification Experts',
  description: 'Learn about Smart Neural Solutions: our mission to advance semiconductor verification, our team of experts, and our commitment to innovation in RISC-V and automotive SoCs.',
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/about`,
  },
  openGraph: {
    type: 'website',
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/about`,
    title: 'About Smart Neural Solutions — Semiconductor Verification Experts',
    description: 'Learn about Smart Neural Solutions: our mission to advance semiconductor verification, our team of experts, and our commitment to innovation.',
    siteName: 'Smart Neural Solutions',
    images: [
      {
        url: '/assets/images/SNS_LOGO-03-1777070345592.jpg',
        width: 1200,
        height: 630,
        alt: 'Smart Neural Solutions about',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Smart Neural Solutions — Semiconductor Verification Experts',
    description: 'Learn about Smart Neural Solutions: our mission to advance semiconductor verification, our team of experts, and our commitment to innovation.',
    images: ['/assets/images/SNS_LOGO-03-1777070345592.jpg'],
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
