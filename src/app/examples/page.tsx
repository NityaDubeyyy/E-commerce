import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import ExamplesPageClient from './ExamplesPageClient';

export const metadata: Metadata = buildMetadata({
  title: 'AI Video Examples',
  description:
    'Real AI-generated UGC ads, product demos, and talking-head videos with the exact prompts used — browse by category.',
  path: '/examples',
});

export default function ExamplesPage() {
  return <ExamplesPageClient />;
}