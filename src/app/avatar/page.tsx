import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import AvatarPageClient from './AvatarPageClient';

export const metadata: Metadata = buildMetadata({
  title: 'AI Avatar Generator',
  description:
    'Generate realistic AI model avatars for your fashion and e-commerce photoshoots. Configure age, ethnicity, gender, and pose to match your brand in seconds.',
  path: '/avatar',
});

export default function AvatarPage() {
  return <AvatarPageClient />;
}