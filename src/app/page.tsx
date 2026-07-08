import type { Metadata } from 'next';
import { absoluteUrl } from '@/lib/seo';
import Navbar from '@/components/Navbar';
import LogoMarquee from '@/components/LogoMarquee';
import WorkShowcase from '@/components/WorkShowcase';
import WhyChooseUs from '@/components/WhyChooseUs';
import HowItWorks from '@/components/HowItWorks';
import Testimonials from '@/components/Testimonials';
import WorksSection from '@/components/WorksSection';
import FAQSection from '@/components/FAQSection';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';
import TextAnimation from '@/components/uilayouts/scroll-text';
import styles from './page.module.css';

export const metadata: Metadata = {
  alternates: { canonical: absoluteUrl('/') },
};

export default function Home() {
  return (
    <main className={styles.main}>
      <Navbar />

      <div className={styles.hero}>

        {/* Main Content */}
        <div className={styles.contentWrapper}>
          <TextAnimation 
            as="h1" 
            text="Stunning product photos generated in seconds." 
            classname={styles.title} 
            direction="up" 
          />
          <p className={styles.subtitle}>
            Create studio-quality fashion & e-commerce visuals, swap model backdrops, remove backgrounds, and generate high-converting marketing content automatically. Boost conversion and save thousands on photoshoots.
          </p>

          <div className={styles.actions}>
            <button className={styles.primaryButton}>
              Start free trial
              <span className={styles.iconCircle}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7" /><path d="M7 7h10v10" /></svg>
              </span>
            </button>
            <button className={styles.secondaryButton}>
              Contact sales
              <span className={styles.iconCircleWhite}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7" /><path d="M7 7h10v10" /></svg>
              </span>
            </button>
          </div>
        </div>


        {/* Precise Image Grid (Fashion & Product Images) */}
        <div className={styles.gridContainer}>
          {/* Left Column */}
          <div className={`${styles.gridImg} ${styles.pos1}`}>
            <img src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=400&q=80" alt="Fashion Model Orange" />
          </div>
          <div className={`${styles.gridImg} ${styles.pos2}`}>
            <img src="https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=400&q=80" alt="Hanging Clothes" />
          </div>

          {/* Left Mid */}
          <div className={`${styles.gridImg} ${styles.pos3}`}>
            <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=400&q=80" alt="Red Sneaker Product" />
          </div>
          <div className={`${styles.gridImg} ${styles.pos4}`}>
            <img src="https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=400&q=80" alt="Fashion Model Denim" />
          </div>

          {/* Center */}
          <div className={`${styles.gridImg} ${styles.pos5}`}>
            <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=400&q=80" alt="Yellow Dress Model" />
          </div>
          <div className={`${styles.gridImg} ${styles.pos10}`}>
            <img src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=400&q=80" alt="Suit Model" />
          </div>

          {/* Right Mid */}
          <div className={`${styles.gridImg} ${styles.pos6}`}>
            <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80" alt="Watch Product" />
          </div>
          <div className={`${styles.gridImg} ${styles.pos7}`}>
            <img src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=400&q=80" alt="Cosmetics Product" />
          </div>

          {/* Right Column */}
          <div className={`${styles.gridImg} ${styles.pos8}`}>
            <img src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80" alt="Backpack Product" />
          </div>
          <div className={`${styles.gridImg} ${styles.pos9}`}>
            <img src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=80" alt="Camera Product" />
          </div>
        </div>

      </div>

      <LogoMarquee />
      <WorkShowcase />
      <WhyChooseUs />
      <HowItWorks />
      <Testimonials />
      <WorksSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </main>
  );
}
