import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import Image from 'next/image';
import { Search, Rss } from 'lucide-react';
import styles from './page.module.css';
import { ScrollAnimation } from '@/components/uilayouts/scroll-animation';

export const metadata = {
  title: 'Blog | RisePiks',
  description: 'Latest insights, tutorials, and updates.',
};

import { FEATURED_POSTS, MORE_POSTS } from './data';

export default function BlogPage() {
  return (
    <main className={styles.main}>
      <Navbar />

      <section className={styles.container}>
        <ScrollAnimation direction="down">
          <div className={styles.header}>
            <h1 className={styles.pageTitle}>Blog</h1>
            
            <div className={styles.headerRow}>
              <div className={styles.filters}>
                <button className={`${styles.filterBtn} ${styles.active}`}>All</button>
                <button className={styles.filterBtn}>Newsroom</button>
                <button className={styles.filterBtn}>Marketing</button>
                <button className={styles.filterBtn}>Company</button>
                <button className={styles.filterBtn}>Engineering</button>
              </div>
              
              <div className={styles.searchContainer}>
                <div className={styles.searchBox}>
                  <Search size={16} color="#888" />
                  <input type="text" placeholder="Search..." className={styles.searchInput} />
                  <div className={styles.shortcut}>
                    <span>⌘</span><span>K</span>
                  </div>
                </div>
                <Rss size={20} className={styles.rssIcon} />
              </div>
            </div>
          </div>
        </ScrollAnimation>

        {/* Featured Posts */}
        <div className={styles.featuredGrid}>
          {FEATURED_POSTS.map((post, idx) => (
            <ScrollAnimation key={post.id} direction="up" delay={idx * 0.1} style={{ height: '100%' }}>
              <Link href={`/blog/${post.slug}`} className={`${styles.postCard} ${styles.featuredCard}`}>
                <div className={styles.imageContainer}>
                <div 
                  className={styles.imagePlaceholder} 
                  style={{ 
                    background: post.imageBg,
                    backgroundImage: post.imagePattern !== 'none' ? post.imagePattern : post.imageBg,
                    backgroundSize: post.imageSize
                  }} 
                />
              </div>
              <div className={styles.date}>{post.date}</div>
              <h2 className={styles.title}>{post.title}</h2>
              <p className={styles.excerpt}>{post.excerpt}</p>
              
              <div className={styles.footer}>
                <div className={styles.authors}>
                  {post.authors.map((author, idx) => (
                    <div key={idx} className={styles.author}>
                      <div className={styles.avatar} style={{ backgroundColor: author.color }}>
                        {author.name.charAt(0)}
                      </div>
                      <span className={styles.authorName}>{author.name}</span>
                    </div>
                  ))}
                </div>
                <div className={styles.readMore}>Read &gt;</div>
              </div>
            </Link>
          </ScrollAnimation>
        ))}
      </div>

      <ScrollAnimation direction="up">
        <h2 className={styles.sectionTitle}>More Articles</h2>
      </ScrollAnimation>

      {/* More Posts Grid */}
      <div className={styles.postGrid}>
        {MORE_POSTS.map((post, idx) => (
          <ScrollAnimation key={post.id} direction="up" delay={idx * 0.05} style={{ height: '100%' }}>
            <Link href={`/blog/${post.slug}`} className={styles.postCard}>
              <div className={styles.imageContainer}>
                <div 
                  className={styles.imagePlaceholder} 
                  style={{ 
                    background: post.imageBg,
                    backgroundImage: post.imagePattern !== 'none' ? post.imagePattern : post.imageBg,
                    backgroundSize: post.imageSize
                  }} 
                />
              </div>
              <div className={styles.date}>{post.date}</div>
              <h3 className={styles.title}>{post.title}</h3>
              <p className={styles.excerpt}>{post.excerpt}</p>
              
              <div className={styles.footer}>
                <div className={styles.authors}>
                  {post.authors.map((author, idx) => (
                    <div key={idx} className={styles.author}>
                      <div className={styles.avatar} style={{ backgroundColor: author.color }}>
                        {author.name.charAt(0)}
                      </div>
                      <span className={styles.authorName}>{author.name}</span>
                    </div>
                  ))}
                </div>
                <div className={styles.readMore}>Read &gt;</div>
              </div>
            </Link>
          </ScrollAnimation>
        ))}
      </div>
    </section>

      <Footer />
    </main>
  );
}
