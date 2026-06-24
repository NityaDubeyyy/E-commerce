'use client';
import styles from './WhyChooseUs.module.css';

export default function WhyChooseUs() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>

                {/* Section Header */}
                <header className={styles.header}>
                    <div>
                        <div className={styles.label}>WHY RISE PIKS</div>
                        <h2 className={styles.headline}>
                            Your entire creative <br />
                            studio, <span className={styles.headlineHighlight}>powered by AI.</span>
                            <span className={styles.headlineFaded}>No photographer needed.</span>
                        </h2>
                    </div>
                    <div>
                        <p className={styles.subheadline}>
                            Rise Piks turns a single product image into professional model
                            photoshoots, e-commerce visuals, Instagram carousels, LinkedIn
                            posts, and newsletter banners — all in minutes, not weeks.
                        </p>
                    </div>
                </header>

                {/* Bento Grid Row 1 (3 columns) */}
                <div className={styles.grid}>

                    {/* Card 1: Process / Upload */}
                    <div className={`${styles.card} ${styles.processCard}`}>
                        <div className={styles.cardHeaderLabel} style={{ color: 'rgba(255, 255, 255, 0.5)' }}>HOW IT WORKS</div>
                        <div className={styles.processText} style={{ marginTop: '1rem', marginBottom: '2.5rem' }}>
                            <span className={styles.stepNormal}>Upload.</span>
                            <span className={styles.stepNormal}>AI maps it.</span>
                            <span className={styles.stepHighlight}>Go live fast.</span>
                        </div>
                        
                        <div className={styles.pillsVerticalContainer}>
                            <div className={styles.pillVertical}>
                                <span className={styles.pillDot}></span>
                                Model photoshoots
                            </div>
                            <div className={styles.pillVertical}>
                                <span className={styles.pillDot}></span>
                                BG removal
                            </div>
                            <div className={styles.pillVertical}>
                                <span className={styles.pillDot}></span>
                                Instagram posts
                            </div>
                            <div className={styles.pillVertical}>
                                <span className={styles.pillDot}></span>
                                Newsletter banners
                            </div>
                        </div>
                    </div>

                    {/* Card 2: Client Satisfaction (Lime Card) */}
                    <div className={`${styles.card} ${styles.satisfactionCard}`}>
                        <div className={styles.cardHeaderLabel}>CLIENT SATISFACTION</div>
                        <div className={styles.statValueLarge} style={{ marginTop: '0.5rem' }}>99.9%</div>
                        <div className={styles.statValueSub}>Across e-commerce brands</div>

                        <div className={styles.statsTable}>
                            <div className={styles.dividerLine} style={{ marginBottom: '0.5rem' }}></div>
                            
                            <div className={styles.tableRow}>
                                <div className={styles.rowHeader}>
                                    <span style={{ textTransform: 'none', fontWeight: '500' }}>First draft approved</span>
                                    <span style={{ fontWeight: '800' }}>96%</span>
                                </div>
                            </div>
                            
                            <div className={styles.dividerLine}></div>

                            <div className={styles.tableRow}>
                                <div className={styles.rowHeader}>
                                    <span style={{ textTransform: 'none', fontWeight: '500' }}>Industries served</span>
                                    <span style={{ fontWeight: '800' }}>12+</span>
                                </div>
                            </div>

                            <div className={styles.dividerLine}></div>

                            <div className={styles.tableRow}>
                                <div className={styles.rowHeader}>
                                    <span style={{ textTransform: 'none', fontWeight: '500' }}>Avg turnaround</span>
                                    <span style={{ fontWeight: '800' }}>&lt; 2 min</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Card 3: Speed Advantage (Green Card) */}
                    <div className={`${styles.card} ${styles.speedCard}`}>
                        <div className={styles.cardHeaderLabel} style={{ color: 'rgba(255, 255, 255, 0.7)' }}>SPEED ADVANTAGE</div>
                        <div className={styles.statValueLargeLime} style={{ marginTop: '0.5rem' }}>10x</div>
                        <div className={styles.statValueSub} style={{ color: 'rgba(255, 255, 255, 0.8)' }}>Faster than a real photoshoot</div>

                        <div className={styles.speedChecklist}>
                            <div className={styles.speedCheckItem}>
                                <span className={styles.speedCheckIcon}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="20 6 9 17 4 12"></polyline>
                                    </svg>
                                </span>
                                Results in under 2 mins
                            </div>
                            <div className={styles.speedCheckItem}>
                                <span className={styles.speedCheckIcon}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="20 6 9 17 4 12"></polyline>
                                    </svg>
                                </span>
                                Batch process products
                            </div>
                            <div className={styles.speedCheckItem}>
                                <span className={styles.speedCheckIcon}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="20 6 9 17 4 12"></polyline>
                                    </svg>
                                </span>
                                Instant HD export
                            </div>
                        </div>
                    </div>

                </div>

                {/* Bento Grid Row 2 (2 columns) */}
                <div className={styles.grid2Cols}>

                    {/* Card D: Pricing */}
                    <div id="pricing" className={styles.card}>
                        <div className={styles.cardHeaderLabel} style={{ color: '#c6ff00', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
                                <line x1="7" y1="7" x2="7.01" y2="7" />
                            </svg>
                            <span>SIMPLE CREDIT-BASED PRICING</span>
                        </div>
                        <div className={styles.processText} style={{ marginTop: '1rem', marginBottom: '1.5rem' }}>
                            <span className={styles.stepNormal}>Plans that</span>
                            <span className={styles.stepHighlight}>scale</span>
                            <span className={styles.stepNormal}>with your brand.</span>
                        </div>

                        {/* Plan Details Box */}
                        <div className={styles.pricingPreviewBox}>
                            <span className={styles.pricingTitle}>SCALE PLAN — MOST POPULAR</span>
                            <div className={styles.pricingTable}>
                                <div className={styles.pricingRow}>
                                    <span className={styles.pricingLabel}>Model photoshoots</span>
                                    <span className={styles.pricingValue}>50 credits/mo</span>
                                </div>
                                <div className={styles.pricingRow}>
                                    <span className={styles.pricingLabel}>Background removal</span>
                                    <span className={styles.pricingValue}>Unlimited</span>
                                </div>
                                <div className={styles.pricingRow}>
                                    <span className={styles.pricingLabel}>Marketing creatives</span>
                                    <span className={styles.pricingValue}>100 credits/mo</span>
                                </div>
                                <div className={styles.pricingRow}>
                                    <span className={styles.pricingLabel}>API access</span>
                                    <span className={styles.pricingValueFaded}>Coming soon</span>
                                </div>
                            </div>
                        </div>

                        <button className={styles.cardButton}>
                            <span className={styles.cardButtonArrow}>→</span> Explore plans
                        </button>
                    </div>

                    {/* Card E: Built for the long run */}
                    <div className={`${styles.card} ${styles.speedCard}`}>
                        {/* Decorative subtle Watermark background */}
                        <div className={styles.infinityWatermark}>∞</div>

                        <div className={styles.cardHeaderLabel} style={{ color: 'rgba(255, 255, 255, 0.7)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                            <span>∞</span> BUILT FOR THE LONG RUN
                        </div>
                        <div className={styles.processText} style={{ marginTop: '1rem', marginBottom: '1.5rem' }}>
                            <span className={styles.stepNormal}>With you</span>
                            <span className={styles.stepNormal}>beyond</span>
                            <span className={styles.stepHighlight}>launch.</span>
                        </div>

                        <div className={styles.checklist} style={{ gap: '0.8rem', marginBottom: '2rem' }}>
                            <div className={styles.checkItemCircle}>
                                <span className={styles.checkIconCircle}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <circle cx="12" cy="12" r="10" />
                                        <polyline points="8 12 11 15 16 9" />
                                    </svg>
                                </span>
                                Ongoing model &amp; tool updates
                            </div>
                            <div className={styles.checkItemCircle}>
                                <span className={styles.checkIconCircle}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <circle cx="12" cy="12" r="10" />
                                        <polyline points="8 12 11 15 16 9" />
                                    </svg>
                                </span>
                                D2C &amp; agency partnerships
                            </div>
                            <div className={styles.checkItemCircle}>
                                <span className={styles.checkIconCircle}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <circle cx="12" cy="12" r="10" />
                                        <polyline points="8 12 11 15 16 9" />
                                    </svg>
                                </span>
                                Future-ready with API access
                            </div>
                            <div className={styles.checkItemCircle}>
                                <span className={styles.checkIconCircle}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <circle cx="12" cy="12" r="10" />
                                        <polyline points="8 12 11 15 16 9" />
                                    </svg>
                                </span>
                                Priority support SLA
                            </div>
                        </div>

                        <button className={styles.cardButton}>
                            <span className={styles.cardButtonArrow}>→</span> Learn more
                        </button>
                    </div>

                </div>

            </div>
        </section>
    );
}
