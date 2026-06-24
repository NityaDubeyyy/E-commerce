import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import Image from 'next/image';
import styles from './page.module.css';

export const metadata = {
  title: 'Blog | RisePiks',
  description: 'Latest insights, tutorials, and updates on AI product photography and e-commerce visuals.',
};

const POSTS = [
  {
    id: 1,
    title: 'How to Optimize Your Product Photography for Higher Conversions',
    excerpt: 'Learn the exact photography strategies top e-commerce brands use to increase their conversion rates by over 30%.',
    category: 'E-commerce',
    date: 'Jun 15, 2026',
    readTime: '5 min read',
  },
  {
    id: 2,
    title: 'The Future of AI in Fashion Retail',
    excerpt: 'From virtual try-ons to AI-generated models, discover how artificial intelligence is reshaping the fashion industry.',
    category: 'Industry Trends',
    date: 'Jun 10, 2026',
    readTime: '8 min read',
  },
  {
    id: 3,
    title: 'Mastering Background Replacement for Amazon Listings',
    excerpt: 'Amazon has strict requirements for product images. Heres how to use AI tools to perfectly comply while standing out.',
    category: 'Tutorials',
    date: 'Jun 02, 2026',
    readTime: '6 min read',
  },
  {
    id: 4,
    title: '5 Ways to Save Thousands on Studio Photoshoots',
    excerpt: 'Traditional studio setups are expensive. We break down the cost savings of switching to AI-driven virtual staging.',
    category: 'Business',
    date: 'May 28, 2026',
    readTime: '4 min read',
  },
  {
    id: 5,
    title: 'Understanding Lighting in Virtual Staging',
    excerpt: 'A deep dive into how AI understands shadows, reflections, and ambient light to make virtual scenes look hyper-realistic.',
    category: 'Deep Dive',
    date: 'May 20, 2026',
    readTime: '10 min read',
  },
  {
    id: 6,
    title: 'New Feature Announcement: Batch Processing API',
    excerpt: 'You can now process thousands of product images at once using our new enterprise batch processing API.',
    category: 'Product Updates',
    date: 'May 15, 2026',
    readTime: '3 min read',
  }
];

export default function BlogPage() {
  return (
    <main className={styles.main}>
      <Navbar />

      <section className={styles.hero}>
        <h1 className={styles.heroTitle}>The RisePiks Blog</h1>
        <p className={styles.heroSubtitle}>
          Insights, tutorials, and industry news on the intersection of AI, design, and e-commerce.
        </p>
      </section>

      <section className={styles.container}>
        {/* Featured Post */}
        <Link href="#" className={styles.featuredPost}>
          <div className={styles.featuredImageContainer}>
            {/* Placeholder for featured image */}
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(45deg, #2a2a2a, #1a3626)', opacity: 0.8 }} />
          </div>
          <div className={styles.featuredContent}>
            <span className={styles.category}>Platform Updates</span>
            <h2 className={styles.postTitle}>Introducing TryXperience: The Next Generation of AI Models</h2>
            <p className={styles.postExcerpt}>
              We are thrilled to announce our latest AI model engine capable of mapping real garments onto hyper-realistic AI models with unprecedented accuracy and lighting.
            </p>
            <div className={styles.postMeta}>
              <div className={styles.authorAvatar} />
              <span>By The RisePiks Team • Jun 20, 2026 • 7 min read</span>
            </div>
          </div>
        </Link>

        {/* Post Grid */}
        <div className={styles.postGrid}>
          {POSTS.map((post) => (
            <Link key={post.id} href="#" className={styles.postCard}>
              <div className={styles.cardImageContainer}>
                 {/* Placeholder for card image */}
                 <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(135deg, #111, #222)` }} />
              </div>
              <div className={styles.cardContent}>
                <span className={styles.category} style={{ fontSize: '0.8rem', marginBottom: '8px' }}>
                  {post.category}
                </span>
                <h3 className={styles.cardTitle}>{post.title}</h3>
                <p className={styles.cardExcerpt}>{post.excerpt}</p>
                <div className={styles.postMeta}>
                  <span>{post.date} • {post.readTime}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className={styles.newsletterSection}>
        <div className={styles.newsletterContainer}>
          <h2 className={styles.newsletterTitle}>Stay in the loop</h2>
          <p className={styles.newsletterDesc}>
            Get the latest articles, tutorials, and platform updates delivered straight to your inbox.
          </p>
          <form className={styles.newsletterForm} onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className={styles.newsletterInput}
              required
            />
            <button type="submit" className={styles.newsletterButton}>
              Subscribe
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </main>
  );
}
