import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbSchema } from '@/lib/schema';
import PresetsPageClient from './PresetsPageClient';

export const metadata: Metadata = buildMetadata({
  title: 'AI Presets Library',
  description:
    'Browse ready-made RisePiks AI presets for holiday photos, professional headshots, fantasy portraits, and more. Pick a style and generate in seconds.',
  path: '/presets',
});

export default function PresetsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Presets', path: '/presets' },
        ])}
      />
      <PresetsPageClient />
    </>
  );
}