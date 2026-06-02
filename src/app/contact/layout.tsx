import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us — Smart Neural Solutions | Verification Inquiries',
  description: 'Get in touch with Smart Neural Solutions for semiconductor verification services, training programs, or partnership inquiries. Contact our team today.',
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/contact`,
  },
  openGraph: {
    type: 'website',
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/contact`,
    title: 'Contact Us — Smart Neural Solutions',
    description: 'Get in touch with Smart Neural Solutions for semiconductor verification services, training programs, or partnership inquiries.',
    siteName: 'Smart Neural Solutions',
    images: [
      {
        url: '/assets/images/SNS_LOGO-03-1777070345592.jpg',
        width: 1200,
        height: 630,
        alt: 'Smart Neural Solutions contact',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Us — Smart Neural Solutions',
    description: 'Get in touch with Smart Neural Solutions for semiconductor verification services, training programs, or partnership inquiries.',
    images: ['/assets/images/SNS_LOGO-03-1777070345592.jpg'],
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
