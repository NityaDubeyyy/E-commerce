'use client';

import { useState } from 'react';
import Image from 'next/image';
import TextAnimation from '@/components/uilayouts/scroll-text';
import styles from './Testimonials.module.css';

interface Testimonial {
    id: string;
    name: string;
    role: string;
    image: string;
    avatar: string;
    quote: string;
    rating: number;
    Logo: React.FC<React.SVGProps<SVGSVGElement>>;
}

const LogoCloud = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M17.5,19c-0.83,0-1.5-0.67-1.5-1.5c0-0.83,0.67-1.5,1.5-1.5c0.83,0,1.5,0.67,1.5,1.5C19,18.33,18.33,19,17.5,19z M19,6 c-1.1,0-2,0.9-2,2c0,0.14,0.02,0.27,0.05,0.4C16.89,8.23,16.71,8.15,16.5,8.15c-1.38,0-2.5,1.12-2.5,2.5c0,0.18,0.02,0.35,0.06,0.52 C13.84,11.07,13.68,11,13.5,11c-1.38,0-2.5,1.12-2.5,2.5c0,0.1,0.01,0.2,0.02,0.3c-0.01,0-0.01,0-0.02,0c-1.66,0-3,1.34-3,3 s1.34,3,3,3h6.5c2.49,0,4.5-2.01,4.5-4.5S19.49,10.79,17.29,10.82C17.78,10.15,18.29,9.33,18.29,8.5C18.29,7.12,17.7,6,19,6z" />
    </svg>
);

const LogoLeaf = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M17,8C8,10,5.9,16.17,3.82,21.34L5.71,22l1-2.3A4.49,4.49,0,0,0,8,20C19,20,22,3,22,3C21,5,14,5.25,9,6.25C4,7.25,2,11.5,2,13.5C2,15.5,3.75,17.25,3.75,17.25C7,8,17,8,17,8Z" />
    </svg>
);

const LogoChain = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 44 24" fill="none" stroke="currentColor" strokeWidth="2.5" {...props}>
        <circle cx="10" cy="12" r="6" />
        <circle cx="22" cy="12" r="6" />
        <circle cx="34" cy="12" r="6" />
    </svg>
);

const LogoLoco = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 48 24" fill="currentColor" {...props}>
        <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fontSize="14" fontWeight="bold" letterSpacing="2">LODO</text>
    </svg>
);

interface Testimonial {
    id: string;
    name: string;
    role: string;
    image: string;
    avatar: string;
    quote: string;
    rating: number;
    Logo: React.FC<React.SVGProps<SVGSVGElement>>;
}

const TESTIMONIALS: Testimonial[] = [
    {
        id: 'clara',
        name: 'Clara Jensen',
        role: 'Mental health',
        image: '/clara_portrait_3d_1769078739326.png',
        avatar: '/clara_portrait_3d_1769078739326.png',
        quote: "This journey has been transformative! I discovered new perspectives that helped me break free from my limitations. I now approach obstacles with confidence and excitement for the future. The encouragement I received has truly guided me on my new path!",
        rating: 4.8,
        Logo: LogoCloud,
    },
    {
        id: 'marcus',
        name: 'Marcus Lee',
        role: 'Physical fitness',
        image: '/marcus_portrait_3d_1769078756347.png',
        avatar: '/marcus_portrait_3d_1769078756347.png',
        quote: "I used to feel overwhelmed by stress and anxiety, and it was affecting every part of my life. With the support I received, I gained valuable tools to manage my emotions and find inner peace. I feel stronger, more focused, and capable of handling life's!",
        rating: 4.8,
        Logo: LogoLeaf,
    },
    {
        id: 'sofia',
        name: 'Sofia Patel',
        role: 'Nutrition',
        image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
        quote: "The personalized nutrition plan was a game-changer. I never realized how much my diet affected my mood and energy. Sofia's guidance was expert and compassionate, helping me build sustainable habits that I actually enjoy!",
        rating: 4.9,
        Logo: LogoChain,
    },
    {
        id: 'ethan',
        name: 'Ethan Kim',
        role: 'Mindfulness',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=80',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
        quote: "Mindfulness seemed like a buzzword until I started this program. Ethan taught me practical techniques to stay grounded in high-pressure situations. My productivity is up, but more importantly, my stress is down. Highly recommend!",
        rating: 4.7,
        Logo: LogoLoco,
    },
];

export default function Testimonials() {
    const [selectedId, setSelectedId] = useState('sofia');
    const active = TESTIMONIALS.find(t => t.id === selectedId) || TESTIMONIALS[0];

    return (
        <section className={styles.section}>
            <div className={styles.container}>

                {/* Header */}
                <div className={styles.header}>
                    <div className={styles.label}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                        Testimonials
                    </div>
                    <TextAnimation as="h2" text="Real People Feedback." classname={styles.headline} direction="up" />
                </div>

                <div className={styles.grid}>
                    {/* Left Sidebar: List of People */}
                    <div className={styles.sidebar}>
                        {TESTIMONIALS.map((t) => (
                            <div
                                key={t.id}
                                className={`${styles.personCard} ${selectedId === t.id ? styles.activeCard : ''}`}
                                onClick={() => setSelectedId(t.id)}
                            >
                                <img src={t.avatar} alt={t.name} className={styles.avatar} />
                                <div className={styles.personInfo}>
                                    <span className={styles.name}>{t.name}</span>
                                    <span className={styles.role}>{t.role}</span>
                                </div>
                                <div className={styles.brandIcon}>
                                    <t.Logo />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Middle: Portrait Image */}
                    <div className={styles.portraitContainer}>
                        <div className={styles.imageWrapper}>
                            <img src={active.image} alt={active.name} className={styles.mainImage} />
                            {/* Removed overlay as per new design style usually prefer clean images, but can add back if needed. CSS handles styles. */}
                        </div>
                    </div>

                    {/* Right: Testimonial Card */}
                    <div className={styles.quoteCard} key={selectedId}>
                        <div className={styles.quoteHeader}>
                            <svg className={styles.quoteIcon} viewBox="0 0 32 32" fill="currentColor">
                                <path d="M10 8c-3.314 0-6 2.686-6 6v10h10V14H8c0-1.105.895-2 2-2V8zm14 0c-3.314 0-6 2.686-6 6v10h10V14h-6c0-1.105.895-2 2-2V8z" />
                            </svg>
                            <div className={styles.ratingBadge}>
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                </svg>
                                <span>{active.rating} Review</span>
                            </div>
                        </div>

                        <p className={styles.quoteText}>{active.quote}</p>

                        <div className={styles.quoteFooter}>
                            <active.Logo className={styles.brandLogo} />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
