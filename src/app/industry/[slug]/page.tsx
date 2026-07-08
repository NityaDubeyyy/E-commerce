import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from './page.module.css';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import { breadcrumbSchema } from '@/lib/schema';
import { buildMetadata } from '@/lib/seo';
import { contentData } from './data';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return Object.keys(contentData).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const content = contentData[slug];
  if (!content) return {};

  return buildMetadata({
    title: content.heroTitle,
    description: content.heroSubtitle,
    path: `/industry/${slug}`,
    // This dataset's copy references a competitor (Photoroom) by name and reuses
    // their testimonials/CDN assets — noindexed until rewritten. See AI-Search-Report.md.
    noindex: true,
  });
}

export default async function IndustrySlugPage({ params }: PageProps) {
  const { slug } = await params;
  const content = contentData[slug];

  if (!content) {
    // If slug is not defined, redirect to standard retail page or 404
    if (slug === "healthcare-and-pharma") {
      return notFound();
    }
    // Default to retail-consumer-goods so other menu items degrade gracefully
    return notFound();
  }

  return (
    <main className={styles.main}>
      <Navbar />

      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Industries', path: '/industry' },
          { name: content.title, path: `/industry/${slug}` },
        ])}
      />

      {/* Breadcrumbs */}
      <div className={styles.breadcrumbs}>
        <Link href="/">Home</Link>
        <span className={styles.separator}>&gt;</span>
        <Link href="/industry">Industries</Link>
        <span className={styles.separator}>&gt;</span>
        <span>{content.title}</span>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroContainer}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>{content.heroTitle}</h1>
            <p className={styles.heroSubtitle}>{content.heroSubtitle}</p>
            <div className={styles.heroButtons}>
              <Link href="/contact-sales" className={styles.contactSales}>
                Contact sales
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </Link>
              <a href="https://app.photoroom.com/create" className={styles.tryFree}>Try for free</a>
            </div>
          </div>
          <div className={styles.heroVisual}>
            <div className={styles.videoWrapper}>
              <video autoPlay loop muted playsInline>
                <source src={content.heroVideo} type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Logos */}
      <section className={styles.trusted}>
        <div className={styles.trustedTitle}>Trusted by</div>
        <div className={styles.logoGrid}>
          {content.logos ? (
            content.logos.map((logo: any, index: number) => (
              <img key={index} src={logo.src} alt={logo.alt} />
            ))
          ) : (
            <>
              <img src="https://storyblok-cdn.photoroom.com/f/191576/280x158/5a7023a40e/decathlon.webp" alt="Decathlon" />
              <img src="https://storyblok-cdn.photoroom.com/f/191576/280x158/d16976cad7/amazon.webp" alt="Amazon" />
              <img src="https://storyblok-cdn.photoroom.com/f/191576/280x158/226a6c6e1b/guitar_center.webp" alt="Guitar Center" />
              <img src="https://storyblok-cdn.photoroom.com/f/191576/280x158/bbdd72f19a/unclaimed_baggage.webp" alt="Unclaimed Baggage" />
            </>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className={styles.statsSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>{content.statsTitle}</h2>
        </div>
        <div className={styles.statsGrid}>
          {content.stats.map((stat: any, index: number) => (
            <div key={index} className={styles.statCard}>
              <strong className={styles.statValue}>{stat.value}</strong>
              <h3 className={styles.statLabel}>{stat.label}</h3>
              <p className={styles.statDesc}>{stat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Diagram Section */}
      <section className={styles.diagramSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>{content.diagramTitle}</h2>
          <p className={styles.sectionSubtitle}>{content.diagramSubtitle}</p>
        </div>
        <div className={styles.diagramContainer}>
          <div className={styles.diagramVisual}>
            <video autoPlay loop muted playsInline>
              <source src={content.diagramVideo} type="video/mp4" />
            </video>
          </div>
        </div>
      </section>

      {/* Main Features */}
      <section className={styles.featuresSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>{content.mainFeaturesTitle}</h2>
          <p className={styles.sectionSubtitle}>{content.mainFeaturesSubtitle}</p>
        </div>
        <div className={styles.featuresGrid}>
          {content.mainFeatures.map((feat: any, index: number) => (
            <div key={index} className={styles.featureCard}>
              <img src={feat.icon} alt={feat.title} className={styles.featureIcon} />
              <div>
                <h3 className={styles.featureTitle}>{feat.title}</h3>
                <p className={styles.featureDesc}>{feat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sub-Features section */}
      <section className={styles.subFeaturesSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>{content.subFeaturesTitle}</h2>
        </div>
        <div className={styles.subFeaturesGrid}>
          {content.subFeatures.map((feat: any, index: number) => (
            <div key={index} className={styles.subFeatureCard}>
              <div className={styles.subFeatureHeader}>
                <div className={styles.subFeatureIconWrapper}>
                  <img src={feat.icon} alt={feat.title} className={styles.subFeatureIcon} />
                </div>
                <h4 className={styles.subFeatureTitle}>{feat.title}</h4>
              </div>
              <p className={styles.subFeatureDesc}>{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tutorial Section */}
      <section className={styles.tutorialSection}>
        <div className={styles.tutorialContainer}>
          <div className={styles.tutorialContent}>
            <span className={styles.tutorialBadge}>{content.tutorialBadge}</span>
            <h2 className={styles.tutorialTitle}>{content.tutorialTitle}</h2>
            <p className={styles.tutorialDesc}>{content.tutorialDesc}</p>
            <a href={content.tutorialBtnUrl} className={styles.tutorialBtn} target="_blank" rel="noopener noreferrer">
              {content.tutorialBtnText}
            </a>
          </div>
          <div className={styles.tutorialVisual}>
            <img src={content.tutorialImg} alt="Tutorial visual" />
          </div>
        </div>
      </section>

      {/* Playground Section */}
      <section className={styles.playgroundSection}>
        <div className={styles.playgroundContainer}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Explore Photoroom’s API Playground yourself</h2>
            <p className={styles.sectionSubtitle}>Upload your image, experiment with our API features, and see instant results.</p>
          </div>
          <div className={styles.playgroundFrameWrapper}>
            <iframe src="https://app.photoroom.com/playground-website" allow="clipboard-read; clipboard-write"></iframe>
          </div>
          <div className={styles.playgroundFooter}>
            Need help? <a href="https://www.youtube.com/watch?v=IVDxSt3XMjg" target="_blank" rel="noopener noreferrer">Watch our 2-minute tutorial</a> or <a href="https://docs.photoroom.com/image-editing-api-plus-plan/quickstart-guide" target="_blank" rel="noopener noreferrer">review our API documentation</a>.
          </div>
        </div>
      </section>

      {/* Customer Stories */}
      <section className={styles.storiesSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>{content.storiesTitle}</h2>
        </div>
        <div className={styles.storiesGrid}>
          {content.stories.map((story: any, index: number) => (
            <div key={index} className={styles.storyCard} style={{ backgroundColor: story.bg }}>
              <div className={styles.storyContent}>
                <span className={styles.storyBadge}>{story.badge}</span>
                <div className={styles.storyCore}>
                  <img src={story.logo} alt="Company logo" className={styles.storyLogo} />
                  <blockquote className={styles.storyQuote}>{story.quote}</blockquote>
                  <div className={styles.storyAuthor}>
                    <span className={styles.authorName}>{story.authorName}</span>
                    <span className={styles.authorTitle}>{story.authorTitle}</span>
                  </div>
                </div>
                <Link href="#" className={styles.storyBtn}>Read story</Link>
              </div>
              <div className={styles.storyVisual}>
                <img src={story.image} alt={story.authorName} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}