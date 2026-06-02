import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Confirmation — Smart Neural Solutions',
  robots: { index: false, follow: true },
};

export default function ConfirmationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
