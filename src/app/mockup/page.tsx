import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import MockupPageClient from './MockupPageClient';

export const metadata: Metadata = buildMetadata({
  title: 'AI Product Mockup Generator',
  description:
    'Wrap your product in photorealistic 4K scenes with AI. Generate studio and lifestyle mockups from a single product image, no photoshoot required.',
  path: '/mockup',
});

export default function MockupPage() {
  return <MockupPageClient />;
}