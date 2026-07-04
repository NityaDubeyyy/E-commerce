'use client';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>

                {/* Logo Section */}
                <div className={styles.logoSection}>
                    <div className={styles.logo}>
                        {/* Brain icon representation or similar abstract icon */}
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#d9f308" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 2a10 10 0 0 1 10 10 10 10 0 0 1-10 10 10 10 0 0 1-10-10 10 10 0 0 1 10-10z" />
                            <path d="M12 2v20" />
                            <path d="M2 12h20" />
                            <path d="M12 12l5-5" />
                            <path d="M12 12l-5 5" />
                        </svg>
                        RisePiks
                    </div>
                </div>

                {/* Main Grid */}
                <div className={styles.grid}>

                    {/* Left Column - Pages */}
                    <div className={styles.column}>
                        <h3 className={styles.columnTitle}>Pages</h3>
                        <ul className={styles.linkList}>
                            <li><a href="#" className={styles.link}>Home</a></li>
                            <li><a href="/about" className={styles.link}>About</a></li>
                            <li><a href="#" className={styles.link}>Services</a></li>
                            <li><a href="#" className={styles.link}>Blogs</a></li>
                            <li><a href="/about" className={styles.link}>Contact</a></li>
                            <li><a href="#" className={styles.link}>Portfolio</a></li>
                            <li><a href="#" className={styles.link}>Team</a></li>
                            <li><a href="/presets" className={styles.link}>Template</a></li>
                            <li><a href="/mockup" className={styles.link}>Mockup</a></li>
                            <li><a href="/examples" className={styles.link}>Examples</a></li>
                            <li><a href="/avatar" className={styles.link}>Avatar</a></li>
                            <li><a href="/comparison" className={styles.link}>Comparison</a></li>
                            <li><a href="/alternatives" className={styles.link}>Alternative</a></li>
                        </ul>
                    </div>

                    {/* Center Column - Quote & Actions */}
                    <div className={styles.centerColumn}>
                        <blockquote className={styles.quote}>
                            “Simplify Your Workflow, Amplify Your Design – Start Your Journey Today!”
                        </blockquote>

                        <div className={styles.actions}>
                            <button className={styles.primaryBtn}>
                                Get Started
                                <svg className={styles.arrowIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M17 7H7M17 7V17" /></svg>
                            </button>
                            <button className={styles.secondaryBtn}>
                                Our Services
                                <svg className={styles.arrowIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M17 7H7M17 7V17" /></svg>
                            </button>
                        </div>

                        <div className={styles.socials}>
                            <div className={styles.socialIcon}>f</div>
                            <div className={styles.socialIcon}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
                            </div>
                            <div className={styles.socialIcon}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                            </div>
                            <div className={styles.socialIcon}>in</div>
                        </div>
                    </div>

                    {/* Right Column - Details Pages */}
                    <div className={styles.column}>
                        <h3 className={styles.columnTitle}>Details Pages</h3>
                        <ul className={styles.linkList}>
                            <li><a href="#" className={styles.link}>Service Details</a></li>
                            <li><a href="#" className={styles.link}>Blog Details</a></li>
                            <li><a href="#" className={styles.link}>Portfolio Details</a></li>
                            <li><a href="#" className={styles.link}>Team Details</a></li>
                            <li><a href="#" className={styles.link}>404</a></li>
                        </ul>
                    </div>

                </div>
            </div>
        </footer>
    );
}
