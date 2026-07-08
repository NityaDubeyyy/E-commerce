import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import PricingPageClient from './PricingPageClient';

export const metadata: Metadata = buildMetadata({
  title: 'Pricing',
  description:
    'Simple credit-based pricing for RisePiks AI model photoshoots, background removal, and marketing visuals. Start free with 10 credits, no credit card required.',
  path: '/pricing',
});

export default function PricingPage() {
  return <PricingPageClient />;
}