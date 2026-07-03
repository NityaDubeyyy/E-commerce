'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { FEATURED_POSTS, MORE_POSTS, CATEGORIES } from './data';
import styles from './page.module.css';

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filteredFeatured = FEATURED_POSTS.filter(post => {
    const matchCat = activeCategory === 'All' || post.category === activeCategory;
    const matchSearch =
      search === '' ||
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const filteredMore = MORE_POSTS.filter(post => {
    const matchCat = activeCategory === 'All' || post.category === activeCategory;
    const matchSearch =
      search === '' ||
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <main className={styles.pageRoot}>
      <Navbar />

      {/* ── Page Header & Filters ───────────────────── */}
      <section className={styles.pageHeader}>
        <div className={styles.headerContainer}>
          <h1 className={styles.pageTitle}>Blog</h1>
          <div className={styles.filterBarInner}>
            {/* Category tabs */}
            <div className={styles.categoryTabs}>
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`${styles.categoryBtn} ${activeCategory === cat ? styles.categoryBtnActive : ''}`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className={styles.searchWrapper}>
              <svg className={styles.searchIcon} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className={styles.searchInput}
              />
              <span className={styles.searchKbd}>⌘ K</span>
            </div>
          </div>
        </div>
      </section>

      <div className={styles.container}>

        {/* ── Featured Posts (2-column) ─────────────── */}
        {filteredFeatured.length > 0 && (
          <div className={styles.featuredGrid}>
            {filteredFeatured.map(post => (
              <article key={post.id} className={styles.featuredCard}>
                {/* Image */}
                <div
                  className={styles.featuredCardImage}
                  style={{
                    background: post.imageBg,
                    backgroundImage: post.imagePattern !== 'none' ? post.imagePattern : undefined,
                    backgroundSize: post.imageSize,
                  }}
                />

                {/* Meta */}
                <div className={styles.featuredCardBody}>
                  <span className={styles.postDate}>{post.date}</span>
                  <h2 className={styles.featuredCardTitle}>{post.title}</h2>
                  <p className={styles.featuredCardExcerpt}>{post.excerpt}</p>

                  {/* Author + Read */}
                  <div className={styles.cardFooter}>
                    <div className={styles.authorRow}>
                      {post.authors.slice(0, 1).map((author, i) => (
                        <div key={i} className={styles.authorAvatar} style={{ background: author.color }}>
                          {author.name.charAt(0)}
                        </div>
                      ))}
                      <span className={styles.authorName}>{post.authors[0].name}</span>
                    </div>
                    <Link href={`/blog/${post.slug}`} className={styles.readBtn}>
                      Read <span className={styles.readArrow}>›</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* ── More Articles (3-column) ─────────────── */}
        {filteredMore.length > 0 && (
          <>
            <h2 className={styles.sectionTitle}>More Articles</h2>
            <div className={styles.moreGrid}>
              {filteredMore.map(post => (
                <article key={post.id} className={styles.moreCard}>
                  {/* Image */}
                  <div
                    className={styles.moreCardImage}
                    style={{
                      background: post.imageBg,
                      backgroundImage: post.imagePattern !== 'none' ? post.imagePattern : undefined,
                      backgroundSize: post.imageSize,
                    }}
                  />

                  {/* Body */}
                  <div className={styles.moreCardBody}>
                    <span className={styles.postDate}>{post.date}</span>
                    <h3 className={styles.moreCardTitle}>{post.title}</h3>
                    <p className={styles.moreCardExcerpt}>{post.excerpt}</p>

                    {/* Author + Read */}
                    <div className={styles.cardFooter}>
                      <div className={styles.authorRow}>
                        {post.authors.slice(0, 2).map((author, i) => (
                          <div
                            key={i}
                            className={styles.authorAvatar}
                            style={{ background: author.color, marginLeft: i > 0 ? '-8px' : '0', zIndex: 2 - i }}
                            title={author.name}
                          >
                            {author.name.charAt(0)}
                          </div>
                        ))}
                        <span className={styles.authorName}>{post.authors[0].name}</span>
                      </div>
                      <Link href={`/blog/${post.slug}`} className={styles.readBtn}>
                        Read <span className={styles.readArrow}>›</span>
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}

        {filteredFeatured.length === 0 && filteredMore.length === 0 && (
          <div className={styles.emptyState}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <p>No articles found.</p>
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
