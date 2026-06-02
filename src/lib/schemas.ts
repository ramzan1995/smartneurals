export const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Smart Neural Solutions LLP',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    logo: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/assets/images/SNS_LOGO-03-1777070345592.jpg`,
    description: 'India\'s specialized verification partner for AI accelerator startups, Automotive SoCs, and RISC-V designs.',
    sameAs: [
      'https://linkedin.com',
      'https://twitter.com',
      'https://github.com',
    ],
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'IN',
    },
    foundingDate: '2021',
  };
  
  export const webPageSchema = (title: string, description: string, url: string) => ({
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description: description,
    url: url,
    isPartOf: {
      '@type': 'WebSite',
      name: 'Smart Neural Solutions',
      url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    },
  });
  
  export const articleSchema = (title: string, description: string, url: string, author: string, datePublished: string, dateModified?: string) => ({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description: description,
    url: url,
    author: {
      '@type': 'Person',
      name: author,
    },
    datePublished: datePublished,
    dateModified: dateModified || datePublished,
    publisher: {
      '@type': 'Organization',
      name: 'Smart Neural Solutions',
      logo: {
        '@type': 'ImageObject',
        url: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/assets/images/SNS_LOGO-03-1777070345592.jpg`,
      },
    },
  });
  