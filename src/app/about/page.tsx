import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import AboutPageClient from './AboutPageClient';

export const metadata: Metadata = buildMetadata({
  title: 'About RisePiks',
  description:
    "Meet the team behind RisePiks, the AI platform helping fashion and e-commerce brands generate studio-quality product photos and model photoshoots without a studio.",
  path: '/about',
});

export default function AboutPage() {
  return <AboutPageClient />;
}