import React from 'react';
import Image from 'next/image';
import styles from './WorksSection.module.css';

const works = [
    {
        src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
        alt: "Abstract 3D Shape",
        height: 400
    },
    {
        src: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
        alt: "Sneaker Product Shot",
        height: 500
    },
    {
        src: "https://images.unsplash.com/photo-1627384113743-6bd5a479fffd?auto=format&fit=crop&w=600&q=80",
        alt: "Cosmetics Product",
        height: 350
    },
    {
        src: "https://images.unsplash.com/photo-1512341689857-198e7e2f3ca8?auto=format&fit=crop&w=600&q=80",
        alt: "Tech Gadget",
        height: 450
    },
    {
        src: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=600&q=80",
        alt: "Modern Packaging",
        height: 600
    },
    {
        src: "https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?auto=format&fit=crop&w=600&q=80",
        alt: "Creative Composition",
        height: 400
    },
    {
        src: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=600&q=80",
        alt: "Minimalist Design",
        height: 550
    },
    {
        src: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
        alt: "Headphones",
        height: 450
    },
];

const WorksSection = () => {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <div className={styles.headerTop}>
                        <div>
                            <span className={styles.label}>WORKS</span>
                            <h2 className={styles.title}>
                                Collaboration that <br />
                                <span className={styles.titleItalic}>moved the needle.</span>
                            </h2>
                        </div>
                        <div className={styles.socialIcons}>
                            <div className={styles.iconButton}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" /><polyline points="16 6 12 2 8 6" /><line x1="12" y1="2" x2="12" y2="15" /></svg>
                            </div>
                            <div className={styles.iconButton}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
                            </div>
                            <div className={styles.iconButton}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={styles.scrollGrid}>
                    {/* Column 1 - Scroll Up */}
                    <div className={styles.column}>
                        <div className={styles.scrollContentUp}>
                            {[works[0], works[3], works[6], works[2], works[0], works[3], works[6], works[2]].map((work, idx) => (
                                <div key={`c1-${idx}`} className={styles.gridItem}>
                                    <img src={work.src} alt={work.alt} className={styles.image} />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Column 2 - Scroll Down */}
                    <div className={styles.column}>
                        <div className={styles.scrollContentDown}>
                            {[works[1], works[4], works[7], works[5], works[1], works[4], works[7], works[5]].map((work, idx) => (
                                <div key={`c2-${idx}`} className={styles.gridItem}>
                                    <img src={work.src} alt={work.alt} className={styles.image} />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Column 3 - Scroll Up */}
                    <div className={styles.column}>
                        <div className={styles.scrollContentUp}>
                            {[works[2], works[5], works[0], works[3], works[2], works[5], works[0], works[3]].map((work, idx) => (
                                <div key={`c3-${idx}`} className={styles.gridItem}>
                                    <img src={work.src} alt={work.alt} className={styles.image} />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WorksSection;
