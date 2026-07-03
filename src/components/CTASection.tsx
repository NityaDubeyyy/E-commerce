'use client';
import { useEffect } from 'react';
import { motion } from 'motion/react';
import TextAnimation from '@/components/uilayouts/scroll-text';
import styles from './CTASection.module.css';

export default function CTASection() {
    useEffect(() => {
        const C = window as any;
        const A = "https://app.cal.com/embed/embed.js";
        const L = "init";
        
        let p = function (a: any, ar: any) { a.q.push(ar); };
        let d = C.document;
        C.Cal = C.Cal || function () {
            let cal = C.Cal;
            let ar = arguments;
            if (!cal.loaded) {
                cal.ns = {};
                cal.q = cal.q || [];
                const script = d.createElement("script");
                script.src = A;
                d.head.appendChild(script);
                cal.loaded = true;
            }
            if (ar[0] === L) {
                const api: any = function () { p(api, arguments); };
                const namespace = ar[1];
                api.q = api.q || [];
                if (typeof namespace === "string") {
                    cal.ns[namespace] = cal.ns[namespace] || api;
                    p(cal.ns[namespace], ar);
                    p(cal, ["initNamespace", namespace]);
                } else p(cal, ar);
                return;
            }
            p(cal, ar);
        };
        
        C.Cal("init", "risepiks", {origin:"https://app.cal.com"});
        C.Cal.config = C.Cal.config || {};
        C.Cal.config.forwardQueryParams = true;

        C.Cal.ns.risepiks("inline", {
            elementOrSelector:"#my-cal-inline-risepiks",
            config: {"layout":"month_view","useSlotsViewOnSmallScreen":"true"},
            calLink: "nityyaa-cwbqch/risepiks",
        });

        C.Cal.ns.risepiks("ui", {"theme":"dark", "hideEventTypeDetails":false,"layout":"month_view"});
    }, []);

    return (
        <section className={styles.ctaWrapper}>
            <div className={styles.ctaContainer}>
                {/* Content Side */}
                <div className={styles.content}>
                    <motion.div 
                        className={styles.logoText}
                        whileHover={{ x: 4, opacity: 1 }}
                        transition={{ type: 'spring', stiffness: 350, damping: 20 }}
                        style={{ cursor: 'pointer', display: 'inline-block', width: 'fit-content' }}
                    >
                        RISEPIKS
                    </motion.div>
                    <TextAnimation as="h2" text="Ready to scale your content?" classname={styles.headline} direction="up" />
                    <p className={styles.subheadline}>
                        Book a quick call to see how RisePiks works. 15 minutes, no pressure.
                    </p>

                    <ul className={styles.checkList}>
                        <motion.li 
                            whileHover={{ x: 6, color: '#d9f308' }} 
                            transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                            style={{ cursor: 'pointer' }}
                        >
                            <span className={styles.checkIcon}>✓</span>See live demos of our platform
                        </motion.li>
                        <motion.li 
                            whileHover={{ x: 6, color: '#d9f308' }} 
                            transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                            style={{ cursor: 'pointer' }}
                        >
                            <span className={styles.checkIcon}>✓</span>Get a custom content strategy
                        </motion.li>
                        <motion.li 
                            whileHover={{ x: 6, color: '#d9f308' }} 
                            transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                            style={{ cursor: 'pointer' }}
                        >
                            <span className={styles.checkIcon}>✓</span>No commitment required
                        </motion.li>
                    </ul>
                </div>

                {/* Visual Side (Calendar) - FULL CAL.COM EMBED */}
                <div className={styles.visualContainer}>
                    <motion.div 
                        id="my-cal-inline-risepiks" 
                        className={styles.calEmbed}
                        whileHover={{ 
                            y: -8,
                            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(209, 239, 112, 0.2)'
                        }}
                        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                    ></motion.div>
                </div>
            </div>
        </section>
    );
}
