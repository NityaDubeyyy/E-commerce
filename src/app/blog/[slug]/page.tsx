import React from 'react';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from './page.module.css';
import { getAllPosts } from '../data';

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const post = getAllPosts().find((p) => p.slug === resolvedParams.slug);
  if (!post) return { title: 'Not Found' };
  
  return {
    title: `${post.title} | RisePiks`,
    description: post.excerpt,
  };
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const post = getAllPosts().find((p) => p.slug === resolvedParams.slug);
  
  if (!post) {
    notFound();
  }

  return (
    <main className={styles.main}>
      <Navbar />

      <article className={styles.container}>
        <h1 className={styles.title}>{post.title}</h1>
        <p className={styles.subtitle}>{post.excerpt}</p>

        <div className={styles.meta}>
          <div className={styles.authorsWrapper}>
            {post.authors.map((author, idx) => (
              <div key={idx} className={styles.authorInfo}>
                <div className={styles.avatar} style={{ backgroundColor: author.color }}>
                  {author.name.charAt(0)}
                </div>
                <span className={styles.authorName}>{author.name}</span>
              </div>
            ))}
          </div>
          <time className={styles.date}>{post.date}</time>
        </div>

        <div className={styles.heroImageContainer} style={{
            background: post.imageBg,
            backgroundImage: post.imagePattern !== 'none' ? post.imagePattern : post.imageBg,
            backgroundSize: post.imageSize
        }} />

        <div className={styles.content}>
          <p>
            In the last decade, remote work has evolved from a niche concept into a global movement reshaping how teams operate. What started as a temporary solution during global crises has become a permanent shift in how companies define productivity, collaboration, and employee satisfaction.
          </p>

          <h2>The Rise of Flexibility</h2>
          <p>
            Remote work has opened doors to a new level of flexibility. Employees can now tailor their workdays to match their personal energy levels, environments, and responsibilities. For many, this has resulted in <strong>improved mental health</strong> and a healthier <strong>work–life balance</strong>.
          </p>
          <p>
            Companies, in turn, are recognizing that <strong>results matter more than location</strong>. The traditional 9-to-5 model is being replaced by asynchronous collaboration, where output takes precedence over office presence.
          </p>

          <h2>The Benefits for Businesses</h2>
          <p>
            Organizations embracing remote work often see a direct impact on their bottom line:
          </p>
          <ul>
            <li><strong>Wider talent pool:</strong> Companies are no longer limited by geography when hiring.</li>
            <li><strong>Lower operational costs:</strong> Less spending on office space, equipment, and utilities.</li>
            <li><strong>Higher retention:</strong> Employees value autonomy, which fosters loyalty and trust.</li>
          </ul>
          <p>
            Beyond numbers, remote-first companies tend to nurture a more <strong>inclusive and diverse workforce</strong>, since barriers like relocation and commuting are removed.
          </p>

          <h2>The Challenges to Overcome</h2>
          <p>
            However, adopting remote work isn't without challenges. Communication gaps, time zone differences, and feelings of isolation can affect team dynamics.
          </p>
          <p>
            To succeed, companies must <strong>intentionally design</strong> their remote culture — investing in the right tools, establishing clear expectations, and creating opportunities for informal connection. Virtual coffee chats, async stand-ups, and annual in-person retreats are all effective ways to bridge the gap.
          </p>

          <h2>Building a Sustainable Remote Culture</h2>
          <p>
            True remote culture is built on <strong>trust, transparency, and communication</strong>. Leaders need to model flexibility while ensuring accountability. Regular feedback loops, clear documentation, and a culture of recognition make remote work sustainable in the long term.
          </p>
          <p>
            Ultimately, embracing remote work isn't just about where people work — it's about <strong>how teams connect, create, and grow together</strong> in a digital-first world.
          </p>
        </div>
      </article>

      <Footer />
    </main>
  );
}
