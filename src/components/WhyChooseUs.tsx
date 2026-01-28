'use client';
import styles from './WhyChooseUs.module.css';

export default function WhyChooseUs() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>

                {/* Section Header */}
                <header className={styles.header}>
                    <div className={styles.label}>WHY CHOOSE US</div>
                    <h2 className={styles.headline}>
                        Designed to Make<br />
                        Your Life Easier
                    </h2>
                    <p className={styles.subheadline}>
                        Clear process, quick reviews, and a clean launch at the end.
                        We keep the steps simple so projects never get stuck.
                    </p>
                </header>

                {/* Bento Grid */}
                <div className={styles.grid}>

                    {/* Card 1: We Listen */}
                    <div className={styles.card}>
                        <h3 className={styles.cardTitle}>
                            we listen.<br />
                            we imagine.<br />
                            <span style={{ color: '#d9f308' }}>we create.</span>
                        </h3>
                        <div className={styles.dotsContainer}>
                            <div className={styles.dot}></div>
                            <div className={styles.dot}></div>
                            {/* Active dot looks like record button */}
                            <div className={styles.activeDotContainer}>
                                <div className={`${styles.dot} ${styles.active}`}></div>
                            </div>
                        </div>
                        <div className={styles.bottomTextBar}>
                            Ideas that start with you
                        </div>
                    </div>

                    {/* Card 2: Satisfaction */}
                    <div className={styles.card}>
                        <div className={styles.statsHeader}>
                            <h3 className={styles.cardTitle} style={{ fontSize: '1.3rem' }}>
                                Client<br />Satisfaction<br />Rate
                            </h3>
                            <div className={styles.statBadgeContainer}>
                                <span className={styles.statBadge}>99.9%</span>
                            </div>
                        </div>

                        <div className={styles.statsList}>
                            <div className={styles.statItem}>
                                <span className={styles.statTag}>12+</span> INDUSTRIES SERVED
                            </div>
                            <div className={styles.statItem}>
                                <span className={styles.statTag}>24H</span> AVERAGE RESPONSE TIME
                            </div>
                            <div className={styles.statItem}>
                                <span className={styles.statTag}>96%</span> FIRST DRAFT APPROVED
                            </div>
                            <div className={styles.statItem}>
                                <span className={styles.statTag}>99.9%</span> SHIP ON-TIME
                            </div>
                        </div>
                        <div className={styles.ratingContainer}>
                            ★★★★★
                        </div>
                        <div className={styles.reviewText}>
                            Backed by feedback from 120+ brands we've worked with.
                        </div>
                    </div>

                    {/* Card 3: Fresh Start */}
                    <div className={styles.card}>
                        <div className={styles.cardDesc} style={{ marginBottom: '0.5rem', fontSize: '0.8rem' }}>No reheated or pre-made.</div>
                        <h3 className={styles.cardTitle}>
                            Every project<br />starts fresh.
                        </h3>
                        <div className={styles.freshIcon}>
                            <div className={styles.halftoneCircle}>
                                <span className={styles.logoCenter}>create</span>
                            </div>
                        </div>
                        <div className={styles.bottomTextBar}>
                            Custom work from day one.
                        </div>
                    </div>

                    {/* Card 4: Simple Pricing */}
                    <div className={styles.card}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <h3 className={styles.cardTitle} style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <span style={{ color: '#ccc', fontSize: '1.2rem' }}>◍</span> Simple Pricing
                            </h3>
                        </div>

                        <p className={styles.cardDesc} style={{ marginTop: '1rem', fontSize: '0.85rem' }}>
                            Plans that scale with your project and give you room for unlimited creative opportunities.
                        </p>

                        <div className={styles.pricingPreview}>
                            {/* Dark stack */}
                            <img src="/dark_pricing_stack_1769030156474.png" alt="Scale Plan Stack" className={styles.pricingImg} />
                        </div>

                        <button className={styles.pricingActionBtn}>
                            <span>→</span> Explore plans
                        </button>
                    </div>

                    {/* Card 5: Long Run */}
                    <div className={styles.card} style={{ background: '#fcfcfc' }}>
                        <div className={styles.cardDesc} style={{ fontSize: '0.8rem' }}>Built for the long run</div>
                        <h3 className={styles.cardTitle} style={{ marginTop: '0.5rem' }}>
                            With You<br />Beyond Launch
                        </h3>

                        <div className={styles.infiniteContainer}>
                            <div className={styles.infiniteIcon}>∞</div>
                        </div>

                        <div className={styles.checklist}>
                            <div className={styles.checkItem}>
                                <div className={styles.checkCircle}>✔</div> Ongoing Support
                            </div>
                            <div className={styles.checkItem}>
                                <div className={styles.checkCircle}>✔</div> Long-term partnership
                            </div>
                            <div className={styles.checkItem}>
                                <div className={styles.checkCircle}>✔</div> Future-ready builds
                            </div>
                        </div>
                    </div>

                    {/* Card 6: Chat */}
                    <div className={styles.card} style={{ background: '#f9f9f9' }}>
                        <div className={styles.cardDesc} style={{ fontSize: '0.8rem' }}>Quick intro call, no strings attached.</div>
                        <h3 className={styles.cardTitle} style={{ marginTop: '0.5rem', position: 'relative', zIndex: 2 }}>
                            Let's chat or just<br />say hello.
                        </h3>

                        {/* 3D Character */}
                        <img
                            src="/character_green_raincoat_1769029009498.png"
                            alt="Team member"
                            className={styles.chatCharacter}
                        />

                        <div className={styles.verticalWatermark}>
                            create
                        </div>

                        <div className={styles.availabilityBox}>
                            <span className={styles.availLabel}>
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                                Next Availability
                            </span>
                            <span className={styles.availDate}>from 14 September 2025</span>
                        </div>

                        <button className={styles.bookBtn}>
                            <span>→</span> Book now
                        </button>
                    </div>

                </div>
            </div>
        </section>
    );
}
