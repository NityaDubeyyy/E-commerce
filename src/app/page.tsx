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
import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.main}>
      <Navbar />

      <div className={styles.hero}>

        {/* Main Content */}
        <div className={styles.contentWrapper}>
          <h1 className={styles.title}>
            Empower your mental <br />
            health journey!
          </h1>
          <p className={styles.subtitle}>
            Empower your mental health journey! By nurturing strong connections and embracing positivity, we can cultivate resilience and joy, transforming challenges into opportunities for growth and well-being.
          </p>

          <div className={styles.actions}>
            <button className={styles.primaryButton}>
              Appointment
              <span className={styles.iconCircle}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7" /><path d="M7 7h10v10" /></svg>
              </span>
            </button>
            <button className={styles.secondaryButton}>
              Our Therapist
              <span className={styles.iconCircleWhite}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7" /><path d="M7 7h10v10" /></svg>
              </span>
            </button>
          </div>
        </div>

        {/* Floating Icons specific to screenshot */}
        <div className={styles.floatingIcons}>
          <div className={styles.glassIcon}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
          </div>
          <div className={styles.glassIcon}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.05 12.05 0 0 0 .57 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.03 12.03 0 0 0 2.81.57A2 2 0 0 1 22 16.92z" /></svg>
          </div>
        </div>

        {/* Precise Image Grid */}
        <div className={styles.gridContainer}>
          {/* Left Column */}
          <div className={`${styles.gridImg} ${styles.pos1}`}>
            <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80" alt="Therapy" />
          </div>
          <div className={`${styles.gridImg} ${styles.pos2}`}>
            <img src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=400&q=80" alt="Faded" />
          </div>

          {/* Left Mid */}
          <div className={`${styles.gridImg} ${styles.pos3}`}>
            <img src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=400&q=80" alt="Care" />
          </div>
          <div className={`${styles.gridImg} ${styles.pos4}`}>
            <img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=80" alt="Talking" />
          </div>

          {/* Center */}
          <div className={`${styles.gridImg} ${styles.pos5}`}>
            <img src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=400&q=80" alt="Friends" />
          </div>
          <div className={`${styles.gridImg} ${styles.pos10}`}>
            <img src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=400&q=80" alt="Friends" />
          </div>

          {/* Right Mid */}
          <div className={`${styles.gridImg} ${styles.pos6}`}>
            <img src="https://images.unsplash.com/photo-1595433707802-6b2626ef1c91?auto=format&fit=crop&w=400&q=80" alt="Sad" />
          </div>
          <div className={`${styles.gridImg} ${styles.pos7}`}>
            <img src="https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&w=400&q=80" alt="Tired" />
          </div>

          {/* Right Column */}
          <div className={`${styles.gridImg} ${styles.pos8}`}>
            <img src="https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&w=400&q=80" alt="Consult" />
          </div>
          <div className={`${styles.gridImg} ${styles.pos9}`}>
            <img src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=400&q=80" alt="Faded" />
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
