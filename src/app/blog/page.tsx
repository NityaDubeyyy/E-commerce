import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { buildMetadata } from '@/lib/seo';
import BlogPageClient from './BlogPageClient';
import styles from './page.module.css';

export const metadata: Metadata = buildMetadata({
  title: 'Blog',
  description:
    'Guides and updates on AI product photography, e-commerce visuals, and building with RisePiks.',
  path: '/blog',
});

export default function BlogPage() {
  return (
    <main className={styles.pageRoot}>
      <Navbar />
      <BlogPageClient />
      <Footer />
    </main>
  );
}