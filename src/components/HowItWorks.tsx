import React from 'react';
import styles from './HowItWorks.module.css';

const HowItWorks = () => {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <span className={styles.label}>HOW IT WORKS</span>
                    <h2 className={styles.title}>
                        <span className={styles.titleItalic}>Great design</span>, done simply delivered fast.
                    </h2>
                </div>

                <div className={styles.grid}>
                    {/* Card 1: Subscribe */}
                    <div className={styles.card}>
                        <div className={styles.cardVisual}>
                            <div className={styles.checklistContainer}>
                                <div className={styles.checkItemWrapper}>
                                    <div className={styles.checkItem}>
                                        <div className={styles.checkIcon}>
                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                                        </div>
                                        Flat Monthly Fee
                                    </div>
                                    <div className={styles.checkItem}>
                                        <div className={styles.checkIcon}>
                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                                        </div>
                                        Unlimited Design
                                    </div>
                                    <div className={styles.checkItem}>
                                        <div className={styles.checkIcon}>
                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                                        </div>
                                        Pause or cancel anytime
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className={styles.cardContent}>
                            <h3 className={styles.cardTitle}>Subscribe</h3>
                            <p className={styles.cardText}>
                                Choose a plan that suits your needs & request as many designs as you'd like.
                            </p>
                        </div>
                    </div>

                    {/* Card 2: Request */}
                    <div className={styles.card}>
                        <div className={styles.cardVisual}>
                            <div className={styles.kanbanContainer}>
                                {/* Task 1 */}
                                <div className={styles.kanbanCard}>
                                    <span className={styles.kanbanTitle}>Landing Page</span>
                                    <div className={styles.kanbanRow}>
                                        <span className={styles.kanbanDate}>📅 Jan 15</span>
                                        <span className={`${styles.badge} ${styles.badgeTodo}`}>To Do</span>
                                    </div>
                                </div>
                                {/* Task 2 */}
                                <div className={styles.kanbanCard}>
                                    <span className={styles.kanbanTitle}>Mobile App UI</span>
                                    <div className={styles.kanbanRow}>
                                        <span className={styles.kanbanDate}>📅 Jan 10</span>
                                        <span className={`${styles.badge} ${styles.badgeProgress}`}>In Progress</span>
                                    </div>
                                </div>
                                {/* Task 3 */}
                                <div className={styles.kanbanCard}>
                                    <span className={styles.kanbanTitle}>Brand Guideline</span>
                                    <div className={styles.kanbanRow}>
                                        <span className={styles.kanbanDate}>📅 Jan 8</span>
                                        <span className={`${styles.badge} ${styles.badgeReview}`}>Review</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className={styles.cardContent}>
                            <h3 className={styles.cardTitle}>Request</h3>
                            <p className={styles.cardText}>
                                Share your design needs. Branding, UI/UX, or development. We'll get it done.
                            </p>
                        </div>
                    </div>

                    {/* Card 3: Receive */}
                    <div className={styles.card}>
                        <div className={styles.cardVisual}>
                            {/* SVG Folder Icon */}
                            <svg width="140" height="140" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ filter: 'drop-shadow(0 15px 30px rgba(0, 0, 0, 0.25))' }}>
                                {/* Back Folder */}
                                <path d="M10 25C10 22.2386 12.2386 20 15 20H35L40 25H85C87.7614 25 90 27.2386 90 30V80C90 82.7614 87.7614 85 85 85H15C12.2386 85 10 82.7614 10 80V25Z" fill="#1d1d1d" />
                                {/* Front Folder Main */}
                                <path d="M10 40C10 37.2386 12.2386 35 15 35H85C87.7614 35 90 37.2386 90 40V80C90 82.7614 87.7614 85 85 85H15C12.2386 85 10 82.7614 10 80V40Z" fill="#000000" />
                                {/* Logo Text on Folder */}
                                <text x="50" y="65" fontSize="14" fontWeight="bold" fill="rgba(255,255,255,0.15)" textAnchor="middle" fontFamily="sans-serif">linea</text>
                            </svg>
                        </div>
                        <div className={styles.cardContent}>
                            <h3 className={styles.cardTitle}>Receive</h3>
                            <p className={styles.cardText}>
                                Receive your final work within few days. We stay ready for your next task.
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
