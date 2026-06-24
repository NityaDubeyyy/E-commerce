'use client';
import React from 'react';
import styles from './HowItWorks.module.css';

const HowItWorks = () => {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                
                {/* Header */}
                <div className={styles.header}>
                    <span className={styles.label}>HOW IT WORKS</span>
                    <h2 className={styles.title}>
                        <span className={styles.titleItalic}>Great visuals,</span> done simply <br />
                        delivered <span className={styles.titleHighlight}>blazing fast.</span>
                    </h2>
                    <p className={styles.subheadline}>
                        Three steps. Zero photoshoots. Professional model-ready images
                        and marketing creatives — all powered by Rise Piks AI.
                    </p>
                </div>

                {/* Grid */}
                <div className={styles.grid}>
                    
                    {/* Card 1: Subscribe */}
                    <div className={styles.card}>
                        <div className={styles.numberBadge}>01</div>
                        
                        <div className={styles.cardVisual}>
                            <div className={styles.checklistWrapper}>
                                <div className={styles.checkItem}>
                                    <div className={styles.checkIconBox}>
                                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="20 6 9 17 4 12" />
                                        </svg>
                                    </div>
                                    Flat credit-based pricing
                                </div>
                                <div className={styles.checkItem}>
                                    <div className={styles.checkIconBox}>
                                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="20 6 9 17 4 12" />
                                        </svg>
                                    </div>
                                    Unlimited tool access
                                </div>
                                <div className={styles.checkItem}>
                                    <div className={styles.checkIconBox}>
                                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="20 6 9 17 4 12" />
                                        </svg>
                                    </div>
                                    Pause or cancel anytime
                                </div>
                            </div>
                        </div>

                        {/* Vertically Stacked Subscription plan options */}
                        <div className={styles.pillsList}>
                            <div className={styles.capsulePill}>
                                <span className={styles.pillIcon}>🪙</span> Starter
                            </div>
                            <div className={styles.capsulePill}>
                                <span className={styles.pillIcon}>⚡</span> Scale
                            </div>
                            <div className={styles.capsulePill}>
                                <span className={styles.pillIcon}>🏢</span> Enterprise
                            </div>
                        </div>

                        <div className={styles.cardContent}>
                            <h3 className={styles.cardTitle}>Subscribe</h3>
                            <p className={styles.cardText}>
                                Pick a plan that fits your brand. Get credits to
                                access all 7 AI tools — model shoots, BG
                                removal, carousels and more.
                            </p>
                        </div>
                    </div>

                    {/* Card 2: Request */}
                    <div className={styles.card}>
                        <div className={styles.numberBadge}>02</div>
                        
                        <div className={styles.cardVisual}>
                            <div className={styles.kanbanContainer}>
                                {/* Task 1 */}
                                <div className={styles.kanbanCard}>
                                    <span className={styles.kanbanCardTitle}>Model Photoshoot</span>
                                    <div className={styles.kanbanRow}>
                                        <span className={styles.kanbanDate}>📅 Jan 15</span>
                                        <span className={`${styles.badge} ${styles.badgeTodo}`}>To Do</span>
                                    </div>
                                </div>
                                {/* Task 2 */}
                                <div className={styles.kanbanCard}>
                                    <span className={styles.kanbanCardTitle}>Instagram Carousels</span>
                                    <div className={styles.kanbanRow}>
                                        <span className={styles.kanbanDate}>📅 Jan 10</span>
                                        <span className={`${styles.badge} ${styles.badgeProgress}`}>In Progress</span>
                                    </div>
                                </div>
                                {/* Task 3 */}
                                <div className={styles.kanbanCard}>
                                    <span className={styles.kanbanCardTitle}>BG Removal Batch</span>
                                    <div className={styles.kanbanRow}>
                                        <span className={styles.kanbanDate}>📅 Jan 8</span>
                                        <span className={`${styles.badge} ${styles.badgeReview}`}>Review</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Match spacing/height of Card 1's pills list */}
                        <div style={{ height: '110px' }}></div>

                        <div className={styles.cardContent}>
                            <h3 className={styles.cardTitle}>Request</h3>
                            <p className={styles.cardText}>
                                Upload your product image and choose your
                                output — model shots, backdrop swaps,
                                LinkedIn posts, newsletter banners.
                                We'll handle the rest.
                            </p>
                        </div>
                    </div>

                    {/* Card 3: Receive */}
                    <div className={styles.card}>
                        <div className={styles.numberBadge}>03</div>
                        
                        <div className={styles.cardVisual}>
                            {/* Graphic Folder Box */}
                            <div className={styles.folderWrapper}>
                                <svg width="110" height="90" viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    {/* Back Folder tab and body */}
                                    <path d="M10 15C10 12.2386 12.2386 10 15 10H38L44 18H85C87.7614 18 90 20.2386 90 23V70C90 72.7614 87.7614 75 85 75H15C12.2386 75 10 72.7614 10 70V15Z" fill="#0b533a" />
                                    {/* Front folder page overlapping */}
                                    <path d="M10 28C10 25.2386 12.2386 23 15 23H85C87.7614 23 90 25.2386 90 28V70C90 72.7614 87.7614 75 85 75H15C12.2386 75 10 72.7614 10 70V28Z" fill="#c6ff00" />
                                    {/* Folder Text Label */}
                                    <text x="50" y="55" fontSize="11" fontWeight="900" fill="#030d08" textAnchor="middle" fontFamily="var(--font-geist-sans), sans-serif" letterSpacing="0.05em">RISE PIKS</text>
                                </svg>
                            </div>

                            {/* File Status Download Indicator */}
                            <div className={styles.fileBadge}>
                                <span className={styles.fileBadgeIcon}>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                                        <circle cx="8.5" cy="8.5" r="1.5" />
                                        <polyline points="21 15 16 10 5 21" />
                                    </svg>
                                </span>
                                <div className={styles.fileInfo}>
                                    <span className={styles.fileName}>model_shot_01.png</span>
                                    <span className={styles.fileSpecs}>4.2 MB • HD</span>
                                </div>
                            </div>
                        </div>

                        {/* Match spacing/height of Card 1's pills list */}
                        <div style={{ height: '110px' }}></div>

                        <div className={styles.cardContent}>
                            <h3 className={styles.cardTitle}>Receive</h3>
                            <p className={styles.cardText}>
                                Get your studio-quality visuals in minutes.
                                Download HD files, ready to publish on your
                                store, Instagram, email or anywhere else.
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
