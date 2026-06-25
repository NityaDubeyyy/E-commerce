'use client';
import { useRef, useEffect, useState } from 'react';
import TextAnimation from '@/components/uilayouts/scroll-text';
import styles from './WorkShowcase.module.css';

const CARDS = [
    { id: 1, img: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=600&q=80', text: '' }, // Bag
    { id: 2, img: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?auto=format&fit=crop&w=600&q=80', text: 'Moisturizer Natural fresh' }, // Bottle
    { id: 3, img: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80', text: 'BLUME SOOTHE & HYDRATE' }, // Blue
    { id: 4, img: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=600&q=80', text: "Interwork's Collagen Max" }, // Supplement
    { id: 5, img: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=600&q=80', text: 'Bite The Toothpaste Trio' }, // REPLACED: Pink cream
    { id: 6, img: 'https://images.unsplash.com/photo-1618331835717-801e976710b2?auto=format&fit=crop&w=600&q=80', text: 'The Rhode Mirror' }, // Mirror
    { id: 7, img: 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=600&q=80', text: 'hey bud. CLEAR SKIN' }, // REPLACED: Serum on rock
];

export default function WorkShowcase() {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [isPaused, setIsPaused] = useState(false);

    // Auto-scroll effect
    useEffect(() => {
        const container = scrollRef.current;
        if (!container) return;

        let animationId: number;

        const scrollStep = () => {
            if (container && !isPaused) {
                container.scrollLeft += 0.8; // Slightly faster drift

                // Infinite scroll logic:
                // If scrolled halfway (end of real items), reset to 0
                // Note: This requires the content to be duplicated exactly.
                if (container.scrollLeft >= (container.scrollWidth / 2)) {
                    container.scrollLeft = 0;
                }
            }
            animationId = requestAnimationFrame(scrollStep);
        };

        animationId = requestAnimationFrame(scrollStep);
        return () => cancelAnimationFrame(animationId);
    }, [isPaused]);


    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            // Pause briefly on manual interaction
            setIsPaused(true);

            const scrollAmount = 350;
            const container = scrollRef.current;

            const targetScroll = container.scrollLeft + (direction === 'left' ? -scrollAmount : scrollAmount);

            container.scrollTo({
                left: targetScroll,
                behavior: 'smooth'
            });

            // Resume after scroll (optional, or keep paused while hovering)
            setTimeout(() => setIsPaused(false), 2000);
        }
    };

    return (
        <section className={styles.showcaseSection}>
            <div className={styles.header}>
                <TextAnimation as="h2" text="You’ve probably seen our work. You just didn’t know it was AI." classname={styles.headline} direction="up" />
            </div>

            <div className={styles.carouselContainer}>
                <div
                    className={styles.track}
                    ref={scrollRef}
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                >
                    {CARDS.map((card) => (
                        <div key={card.id} className={styles.card}>
                            <img src={card.img} alt="Work sample" />
                            {card.text && <div className={styles.overlayText}>{card.text}</div>}
                        </div>
                    ))}
                    {/* Duplicate for infinite loop */}
                    {CARDS.map((card) => (
                        <div key={`dup-${card.id}`} className={styles.card}>
                            <img src={card.img} alt="Work sample" />
                            {card.text && <div className={styles.overlayText}>{card.text}</div>}
                        </div>
                    ))}
                </div>
            </div>

            <div className={styles.navigation}>
                <button onClick={() => scroll('left')} className={styles.navButton} aria-label="Scroll left">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
                </button>
                <button onClick={() => scroll('right')} className={styles.navButton} aria-label="Scroll right">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
                </button>
            </div>
        </section>
    );
}
