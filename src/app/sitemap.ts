import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';
import { PRESET_DATA } from './presets/[slug]/data';
import { BLOG_POSTS } from './blog/data';
import { beautyUgcData } from './examples/beauty-ugc-videos/data';
import { explainerVideosData } from './examples/explainer-videos/data';
import { skincareUgcData } from './examples/skincare-ugc/data';
import { talkingHeadVideosData } from './examples/talking-head-videos/data';
import { ugcAdsData } from './examples/ugc-ads/data';
import { ugcEducationalData } from './examples/ugc-educational/data';
import { ugcProductDemosData } from './examples/ugc-product-demos/data';
import { ugcTestimonialsData } from './examples/ugc-testimonials/data';
import { ugcVideosData } from './examples/ugc-videos/data';

type Entry = MetadataRoute.Sitemap[number];

function url(path: string, priority: number, changeFrequency: Entry['changeFrequency'] = 'monthly'): Entry {
  return {
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  };
}

// Every example category folder, paired with its data record so detail-page
// slugs can be enumerated without pulling in any client component code.
const EXAMPLE_CATEGORIES: Record<string, Record<string, { slug: string }>> = {
  'beauty-ugc-videos': beautyUgcData,
  'explainer-videos': explainerVideosData,
  'skincare-ugc': skincareUgcData,
  'talking-head-videos': talkingHeadVideosData,
  'ugc-ads': ugcAdsData,
  'ugc-educational': ugcEducationalData,
  'ugc-product-demos': ugcProductDemosData,
  'ugc-testimonials': ugcTestimonialsData,
  'ugc-videos': ugcVideosData,
};

/**
 * Programmatically enumerates every indexable route on every build. Routes
 * that carry `noindex` in their own metadata (the voice-AI/TTS comparison
 * pages, /alternatives, the /industry pages copied from a competitor, and
 * the current generic blog posts — see AI-Search-Report.md) are deliberately
 * excluded here: Google's own guidance is that noindexed URLs should not
 * appear in the sitemap, since that sends a contradictory signal.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: Entry[] = [
    url('/', 1.0, 'weekly'),
    url('/pricing', 0.9, 'weekly'),
    url('/avatar', 0.8),
    url('/mockup', 0.8),
    url('/about', 0.6),
    url('/presets', 0.8),
    url('/examples', 0.8),
    url('/blog', 0.5, 'weekly'),
    // /industry and /comparison indexes are excluded: both are noindexed
    // (see src/app/industry/page.tsx and src/app/comparison/page.tsx).
  ];

  const presetRoutes: Entry[] = Object.keys(PRESET_DATA).map((slug) =>
    url(`/presets/${slug}`, 0.7)
  );

  const blogRoutes: Entry[] = BLOG_POSTS.filter((post) => !post.noindex).map((post) =>
    url(`/blog/${post.slug}`, 0.5)
  );

  const exampleRoutes: Entry[] = Object.entries(EXAMPLE_CATEGORIES).flatMap(([category, data]) => [
    url(`/examples/${category}`, 0.7),
    ...Object.keys(data).map((slug) => url(`/examples/${category}/${slug}`, 0.6)),
  ]);

  return [...staticRoutes, ...presetRoutes, ...blogRoutes, ...exampleRoutes];
}