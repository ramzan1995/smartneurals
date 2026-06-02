import { MetadataRoute } from 'next';
import { createClient } from '@supabase/supabase-js';

const STATIC_PAGES: MetadataRoute.Sitemap = [
  { url: '/', lastModified: new Date(), changeFrequency: 'weekly', priority: 1.0 },
  { url: '/about', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
  { url: '/services', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
  { url: '/training', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
  { url: '/careers', lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
  { url: '/contact', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
  { url: '/blog', lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
  { url: '/case-studies', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
  { url: '/case-studies/ai-accelerator-verification', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
  { url: '/case-studies/automotive-soc-asil-b', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
  { url: '/case-studies/riscv-cpu-compliance', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
  { url: '/case-studies/chiplet-interface-verification', lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
  { url: '/privacy-policy', lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
  { url: '/terms-of-service', lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://sneurals.com';

  const staticEntries: MetadataRoute.Sitemap = STATIC_PAGES.map((page) => ({
    ...page,
    url: `${baseUrl}${page.url}`,
  }));

  let blogEntries: MetadataRoute.Sitemap = [];

  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (supabaseUrl && supabaseKey) {
      const supabase = createClient(supabaseUrl, supabaseKey);
      const { data: posts } = await supabase
        .from('blog_posts')
        .select('slug, date, updated_at')
        .eq('status', 'published')
        .order('date', { ascending: false });

      if (posts && posts.length > 0) {
        blogEntries = posts.map((post) => ({
          url: `${baseUrl}/blog/${post.slug}`,
          lastModified: post.updated_at ? new Date(post.updated_at) : new Date(post.date),
          changeFrequency: 'monthly' as const,
          priority: 0.7,
        }));
      }
    }
  } catch {
    // Silently fall back to static-only sitemap if DB is unavailable
  }

  return [...staticEntries, ...blogEntries];
}