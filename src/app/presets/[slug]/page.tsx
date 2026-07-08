import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { buildMetadata } from '@/lib/seo';
import { faqPageSchema, breadcrumbSchema } from '@/lib/schema';
import { PRESET_DATA } from './data';
import PresetDetailClient from './PresetDetailClient';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return Object.keys(PRESET_DATA).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const preset = PRESET_DATA[slug];
  if (!preset) return {};

  return buildMetadata({
    title: `${preset.heroTitle} ${preset.heroTitleHighlight}`,
    description: preset.heroBody.slice(0, 155),
    path: `/presets/${slug}`,
  });
}

export default async function PresetDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const preset = PRESET_DATA[slug];

  return (
    <>
      {preset && (
        <>
          <JsonLd
            data={faqPageSchema(preset.faqs.map((f) => ({ question: f.q, answer: f.a })))}
          />
          <JsonLd
            data={breadcrumbSchema([
              { name: 'Home', path: '/' },
              { name: 'Presets', path: '/presets' },
              { name: preset.presetLabel || preset.heroTitle, path: `/presets/${slug}` },
            ])}
          />
        </>
      )}
      <PresetDetailClient slug={slug} />
    </>
  );
}
