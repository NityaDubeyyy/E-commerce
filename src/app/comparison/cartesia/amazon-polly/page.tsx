import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { buildMetadata, absoluteUrl } from '@/lib/seo';

// noindex + canonicalized: duplicate-content stub of /comparison/cartesia-vs-amazon-polly,
// and off-topic content (voice-AI/TTS, unrelated to RisePiks' product) — see AI-Search-Report.md
export const metadata: Metadata = {
  ...buildMetadata({
    title: 'Cartesia vs Amazon Polly',
    description: 'This page compares Cartesia and Amazon Polly across latency, quality, cloning, and pricing.',
    path: '/comparison/cartesia/amazon-polly',
    noindex: true,
  }),
  alternates: {
    canonical: absoluteUrl('/comparison/cartesia-vs-amazon-polly'),
  },
};

export default function CartesiaAmazonPolly() {
  return (
    <main style={{padding:48}}>
      <h1>Cartesia vs Amazon Polly</h1>
      <p>This page compares Cartesia and Amazon Polly across latency, quality, cloning, and pricing.</p>
      <p>Content placeholder — replace with real comparison details and examples.</p>
      <p><Link href="/comparison">Back to comparisons</Link></p>
    </main>
  );
}
