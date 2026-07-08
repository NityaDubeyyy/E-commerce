import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import { buildMetadata } from '@/lib/seo';
import { articleSchema, breadcrumbSchema } from '@/lib/schema';
import { getPostBySlug, getAllPosts } from '../data';
import styles from './post.module.css';

export async function generateStaticParams() {
  return getAllPosts().map(post => ({ slug: post.slug }));
}

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    noindex: post.noindex,
  });
}

// ── Slugify helper ──────────────────────────────────
function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}

// ── Inline bold renderer ────────────────────────────
function renderInline(text: string): React.ReactNode[] {
  // Handles **bold** and **Bold term:** description patterns
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, j) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={j}>{part.slice(2, -2)}</strong>;
    }
    return <React.Fragment key={j}>{part}</React.Fragment>;
  });
}

// ── Markdown-like content renderer ──────────────────
function renderContent(markdown: string): React.ReactNode[] {
  const lines = markdown.trim().split('\n');
  const elements: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // H2
    if (line.startsWith('## ')) {
      const text = line.slice(3);
      elements.push(
        <h2 key={i} id={slugify(text)} className={styles.h2}>{text}</h2>
      );

    // H3
    } else if (line.startsWith('### ')) {
      elements.push(
        <h3 key={i} className={styles.h3}>{line.slice(4)}</h3>
      );

    // Table — consume all | lines
    } else if (line.startsWith('| ')) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].startsWith('|')) {
        tableLines.push(lines[i]);
        i++;
      }
      const headers = tableLines[0].split('|').filter(s => s.trim()).map(s => s.trim());
      const dataRows = tableLines.slice(2).map(row =>
        row.split('|').filter(s => s.trim()).map(s => s.trim())
      );
      elements.push(
        <div key={`tbl-${i}`} className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>{headers.map((h, j) => <th key={j}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {dataRows.map((row, j) => (
                <tr key={j}>{row.map((cell, k) => <td key={k}>{renderInline(cell)}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;

    // Bullet list item — **Bold:** description or plain
    } else if (line.startsWith('- ')) {
      const content = line.slice(2);
      // Match "**Term:** rest" or "**Term** – rest"
      const boldColon = content.match(/^\*\*(.+?):\*\*\s*(.*)$/);
      const boldDash  = content.match(/^\*\*(.+?)\*\*\s*[–-]\s*(.*)$/);
      if (boldColon) {
        elements.push(
          <li key={i} className={styles.li}>
            <strong>{boldColon[1]}:</strong> {renderInline(boldColon[2])}
          </li>
        );
      } else if (boldDash) {
        elements.push(
          <li key={i} className={styles.li}>
            <strong>{boldDash[1]}</strong> – {renderInline(boldDash[2])}
          </li>
        );
      } else {
        elements.push(
          <li key={i} className={styles.li}>{renderInline(content)}</li>
        );
      }

    // Numbered list
    } else if (/^\d+\.\s/.test(line)) {
      elements.push(
        <li key={i} className={`${styles.li} ${styles.oli}`}>{renderInline(line.replace(/^\d+\.\s/, ''))}</li>
      );

    // Empty line — spacer
    } else if (line.trim() === '') {
      elements.push(<div key={i} className={styles.spacer} />);

    // Regular paragraph
    } else {
      elements.push(
        <p key={i} className={styles.p}>{renderInline(line)}</p>
      );
    }

    i++;
  }

  return elements;
}

// ── Extract headings for TOC ────────────────────────
function getHeadings(markdown: string) {
  const lines = markdown.split('\n');
  const headings: { text: string; slug: string }[] = [];
  lines.forEach(line => {
    if (line.startsWith('## ')) {
      const text = line.slice(3).trim();
      headings.push({ text, slug: slugify(text) });
    }
  });
  return headings;
}

// ── Page ────────────────────────────────────────────
export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  const headings = getHeadings(post.content);

  const allPosts = getAllPosts();
  const related = allPosts
    .filter(p => p.slug !== post.slug && p.category === post.category)
    .slice(0, 3);

  return (
    <main className={styles.root}>
      <Navbar />

      {!post.noindex && (
        <>
          <JsonLd
            data={articleSchema({
              title: post.title,
              description: post.excerpt,
              path: `/blog/${post.slug}`,
              datePublished: new Date(post.date).toISOString(),
              author: post.authors[0]?.name,
            })}
          />
          <JsonLd
            data={breadcrumbSchema([
              { name: 'Home', path: '/' },
              { name: 'Blog', path: '/blog' },
              { name: post.title, path: `/blog/${post.slug}` },
            ])}
          />
        </>
      )}

      <div className={styles.pageWrap}>

        {/* ── Breadcrumbs ───────────────────────────── */}
        <div className={styles.breadcrumbs}>
          <Link href="/blog" className={styles.breadcrumbLink}>Blog</Link>
          <span className={styles.breadcrumbDivider}>&gt;</span>
          <span className={styles.breadcrumbCurrent}>{post.category}</span>
        </div>

        {/* ── Header: Title + Excerpt + Meta ─────────── */}
        <header className={styles.header}>
          <h1 className={styles.title}>{post.title}</h1>
          <p className={styles.excerpt}>{post.excerpt}</p>

          <div className={styles.metaRow}>
            {/* Author(s) */}
            <div className={styles.authors}>
              {post.authors.map((author, i) => (
                <div key={i} className={styles.author}>
                  <div
                    className={styles.authorAvatar}
                    style={{ background: author.color }}
                  >
                    {author.name.charAt(0)}
                  </div>
                  <span className={styles.authorName}>{author.name}</span>
                </div>
              ))}
            </div>

            {/* Date */}
            <span className={styles.date}>{post.date}</span>
          </div>
        </header>

        {/* ── Content Layout (Main + Sidebar) ────────── */}
        <div className={styles.contentLayout}>
          {/* Left Column (Hero Image & Body) */}
          <div className={styles.mainColumn}>
            {/* Hero Image */}
            <div
              className={styles.heroImage}
              style={{
                background: post.imageBg,
                backgroundImage: post.imagePattern !== 'none' ? post.imagePattern : undefined,
                backgroundSize: post.imageSize,
              }}
            />

            {/* Article Body */}
            <article className={styles.article}>
              {renderContent(post.content)}
            </article>
          </div>

          {/* Right Column (TOC Sidebar) */}
          <aside className={styles.tocSidebar}>
            <div className={styles.tocSticky}>
              <h4 className={styles.tocHeading}>On this page</h4>
              <nav className={styles.tocNav}>
                {headings.map((h, index) => (
                  <a key={index} href={`#${h.slug}`} className={styles.tocLink}>
                    {h.text}
                  </a>
                ))}
              </nav>
            </div>
          </aside>
        </div>

        {/* ── Back link ──────────────────────────────── */}
        <div className={styles.backWrap}>
          <Link href="/blog" className={styles.backBtn}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            Back to Blog
          </Link>
        </div>

      </div>

      {/* ── Related Articles ───────────────────────── */}
      {related.length > 0 && (
        <section className={styles.relatedSection}>
          <div className={styles.relatedInner}>
            <h2 className={styles.relatedHeading}>More Articles</h2>
            <div className={styles.relatedGrid}>
              {related.map(rp => (
                <Link key={rp.id} href={`/blog/${rp.slug}`} className={styles.relatedCard}>
                  <div
                    className={styles.relatedImg}
                    style={{
                      background: rp.imageBg,
                      backgroundImage: rp.imagePattern !== 'none' ? rp.imagePattern : undefined,
                      backgroundSize: rp.imageSize,
                    }}
                  />
                  <div className={styles.relatedBody}>
                    <span className={styles.relatedDate}>{rp.date}</span>
                    <h3 className={styles.relatedCardTitle}>{rp.title}</h3>
                    <span className={styles.relatedRead}>Read <span>›</span></span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      <Footer />
    </main>
  );
}
