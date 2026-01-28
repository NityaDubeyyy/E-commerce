import styles from './LogoMarquee.module.css';

const LOGOS = [
    {
        name: 'waterline', icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className={styles.logoIcon}><path d="M12 22c5.52 0 10-4.48 10-10S17.52 2 12 2 2 6.48 2 12s4.48 10 10 10zm0-18c4.41 0 8 3.59 8 8s-3.59 8-8 8-8-3.59-8-8 3.59-8 8-8z" /></svg>
        )
    },
    {
        name: 'blooms©', icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className={styles.logoIcon}><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" /></svg>
        )
    },
    {
        name: 'arch+', icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className={styles.logoIcon}><path d="M12 2L2 22h20L12 2zm0 3.8L18.6 20H5.4L12 5.8zM11 10v4H7v2h4v4h2v-4h4v-2h-4v-4h-2z" /></svg>
        )
    },
    {
        name: 'scientific', icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className={styles.logoIcon}><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" /></svg>
        )
    },
    {
        name: 'logic', icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className={styles.logoIcon}><path d="M2 12c0 5.52 4.48 10 10 10s10-4.48 10-10S17.52 2 12 2 2 6.48 2 12zm13 1h-4v4h-2v-4H5v-2h4V7h2v4h4v2z" /></svg>
        )
    }
];

export default function LogoMarquee() {
    return (
        <section className={styles.marqueeSection}>
            <p className={styles.marqueeTitle}>
                Over 190 design projects created for top brands including
            </p>

            <div className={styles.marqueeContainer}>
                {/* First Loop */}
                <div className={styles.marqueeGroup}>
                    {LOGOS.map((logo, i) => (
                        <div key={i} className={styles.logoItem}>
                            {logo.icon}
                            <span>{logo.name}</span>
                        </div>
                    ))}
                    {/* Duplicate for seamless feel */}
                    {LOGOS.map((logo, i) => (
                        <div key={`dup-${i}`} className={styles.logoItem}>
                            {logo.icon}
                            <span>{logo.name}</span>
                        </div>
                    ))}
                </div>

                {/* Second Loop (to ensure no gaps) */}
                <div className={styles.marqueeGroup} aria-hidden="true">
                    {LOGOS.map((logo, i) => (
                        <div key={`second-${i}`} className={styles.logoItem}>
                            {logo.icon}
                            <span>{logo.name}</span>
                        </div>
                    ))}
                    {LOGOS.map((logo, i) => (
                        <div key={`second-dup-${i}`} className={styles.logoItem}>
                            {logo.icon}
                            <span>{logo.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
