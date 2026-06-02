import { Metadata } from 'next';


interface Props {
  params: Promise<{ slug: string }>;
}

// Note: Dynamic metadata for blog posts requires server-side data fetching
// This layout provides a fallback; individual post metadata is set via client-side rendering
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const postUrl = `${baseUrl}/blog/${slug}`;

  // Return fallback metadata; actual post data is fetched client-side
  return {
    title: 'Blog Post | Smart Neural Solutions',
    description: 'Read our latest insights on semiconductor verification, UVM, RISC-V, and automotive safety.',
    alternates: {
      canonical: postUrl,
    },
    openGraph: {
      type: 'article',
      url: postUrl,
      title: 'Blog Post | Smart Neural Solutions',
      description: 'Read our latest insights on semiconductor verification, UVM, RISC-V, and automotive safety.',
      siteName: 'Smart Neural Solutions',
      images: [
        {
          url: '/assets/images/SNS_LOGO-03-1777070345592.jpg',
          width: 1200,
          height: 630,
          alt: 'Smart Neural Solutions blog post',
          type: 'image/jpeg',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Blog Post | Smart Neural Solutions',
      description: 'Read our latest insights on semiconductor verification, UVM, RISC-V, and automotive safety.',
      images: ['/assets/images/SNS_LOGO-03-1777070345592.jpg'],
    },
  };
}

export default function BlogPostLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
