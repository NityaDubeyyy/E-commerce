import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from './page.module.css';
import Link from 'next/link';

const industries = [
  {
    title: "Retail & consumer goods",
    description: "See how to speed up image production, create consistent visuals, avoid costly manual workflows, and go to market faster with Photoroom's API.",
    imageUrl: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=400&q=80",
    alt: "Desk Lamp",
    slug: "retail-consumer-goods"
  },
  {
    title: "Food & delivery",
    description: "Optimize Restaurant Images. Enhance food visuals for delivery apps with sharp items and authentic backgrounds.",
    imageUrl: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80",
    alt: "Salad Bowl",
    slug: "food-delivery"
  },
  {
    title: "Fashion & apparel",
    description: "See how clothing and apparel brands and resellers use Photoroom.",
    imageUrl: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=400&q=80",
    alt: "Striped Shirt",
    slug: "fashion-apparel"
  },
  {
    title: "Marketplaces",
    description: "Process seller uploads instantly. Standardize photos across thousands of listings without slowing down your marketplace.",
    imageUrl: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=400&q=80",
    alt: "Headphones",
    slug: "marketplaces"
  },
  {
    title: "Tech & SaaS",
    description: "See how to automate image processing, scale visual consistency, deliver high-quality imagery, and drive platform adoption with Photoroom's API.",
    imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80",
    alt: "Canvas Duffel Bag",
    slug: "tech-saas"
  },
  {
    title: "Automotive",
    description: "Process vehicle images at scale. Remove backgrounds, correct reflections or glares, and standardize listings across your marketplace with Photoroom's API.",
    imageUrl: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=400&q=80",
    alt: "Black SUV",
    slug: "automotive"
  },
  {
    title: "Home & furniture",
    description: "See how furniture brands and antiques sellers use Photoroom.",
    imageUrl: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=400&q=80",
    alt: "Yellow Chair",
    slug: "home-furniture"
  },
  {
    title: "Beauty",
    description: "Design beautiful cosmetic product photos, add realistic shadows and resize your images easily. Try it now!",
    imageUrl: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=400&q=80",
    alt: "Red Lipstick",
    slug: "beauty"
  },
  {
    title: "Jewelry & accessories",
    description: "See how jewelry brands use Photoroom to grow their business.",
    imageUrl: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=400&q=80",
    alt: "Beaded Bracelet",
    slug: "jewelry-accessories"
  },
  {
    title: "Entertainment",
    description: "See how film and entertainment companies like Warner Bros. and Netflix use Photoroom to go viral.",
    imageUrl: "https://images.unsplash.com/photo-1578496479914-7ef3b0193be3?auto=format&fit=crop&w=400&q=80",
    alt: "Popcorn Bucket",
    slug: "entertainment"
  },
  {
    title: "Non Profit",
    description: "Create visuals that serve your mission with Photoroom's free AI-powered photo-editing tools, trusted by leading nonprofits like Goodwill and British Red Cross.",
    imageUrl: "https://images.unsplash.com/photo-1559251606-c623743a6d76?auto=format&fit=crop&w=400&q=80",
    alt: "Teddy Bear",
    slug: "non-profit"
  }
];

export default function IndustryPage() {
  return (
    <main className={styles.main}>
      <Navbar />

      {/* Hero Section */}
      <section className={styles.hero}>
        <span className={styles.badge}>Industries</span>
        <h1 className={styles.title}>Photo-editing for every business</h1>
        <p className={styles.subtitle}>
          From international fashion brands to homegrown candlemakers, Photoroom's got the right photo-editing solution for every business to grow.
        </p>
      </section>

      {/* Cards Grid */}
      <section className={styles.cardsGrid}>
        {industries.map((industry, index) => (
          <Link key={index} href={`/industry/${industry.slug}`} className={styles.card}>
            <div className={styles.imageContainer}>
              <img src={industry.imageUrl} alt={industry.alt} loading="lazy" />
            </div>
            <div className={styles.content}>
              <h3 className={styles.cardTitle}>{industry.title}</h3>
              <p className={styles.cardDescription}>{industry.description}</p>
            </div>
          </Link>
        ))}
      </section>

      {/* CTA Section */}
      <section className={styles.ctaContainer}>
        <div className={styles.ctaWrapper}>
          {/* Vertical Ribbed Pattern Stripes */}
          <div className={styles.ctaStripes}>
            {Array.from({ length: 14 }).map((_, i) => (
              <div key={i} className={styles.stripe} style={{ opacity: 0.04 + (i % 3) * 0.03 }} />
            ))}
          </div>

          <div className={styles.ctaContent}>
            <h2 className={styles.ctaTitle}>Start selling at first sight</h2>
            <p className={styles.ctaSubtitle}>Get listing-ready product visuals in seconds.</p>
            <div className={styles.ctaButtons}>
              <button className={styles.primaryCta}>
                Start free trial
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>
              <button className={styles.secondaryCta}>Contact sales</button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
