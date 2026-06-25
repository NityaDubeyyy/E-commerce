'use client';
import { useState } from 'react';
import Link from 'next/link';
import TextAnimation from '@/components/uilayouts/scroll-text';
import styles from './CTASection.module.css';

const MONTHS = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
];

export default function CTASection() {
    const [currentDate, setCurrentDate] = useState(new Date(2025, 11, 1)); // Dec 2025
    const [selectedDay, setSelectedDay] = useState(8);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);

    const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
    const startDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay(); // 0 is Sunday

    const handlePrevMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
        setSelectedDay(1); // Reset selection
    };

    const handleNextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
        setSelectedDay(1);
    };

    const getDayLabel = (day: number) => {
        const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
        return date.toLocaleDateString('en-US', { weekday: 'short', day: '2-digit' });
    };

    return (
        <section className={styles.ctaWrapper}>
            <div className={styles.ctaContainer}>
                {/* Abstract Blobs */}
                <div className={`${styles.blob} ${styles.blob1}`} />
                <div className={`${styles.blob} ${styles.blob2}`} />

                {/* Content Side */}
                <div className={styles.content}>
                    <div className={styles.logoText}>risepiks</div>
                    <TextAnimation as="h2" text="Ready to scale your content?" classname={styles.headline} direction="up" />
                    <p className={styles.subheadline}>
                        Book a quick call to see how RisePiks works.
                    </p>

                    <button className={styles.primaryButton}>
                        See Pricing
                    </button>

                    <div className={styles.socialIcons}>
                        <button className={styles.iconButton} aria-label="X (Twitter)">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></svg>
                        </button>
                        <button className={styles.iconButton} aria-label="Dribbble">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-5.38c-3.72-3.8-10.64-4.24-18.06-2.19m14.96.93a10 10 0 0 1-5.69-7.9m-4.52 7.72c3.2-3.26 4.96-8.98 3.73-15.3"></path></svg>
                        </button>
                        <button className={styles.iconButton} aria-label="Behance">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.187 3-4.013 0-7.427-1.725-7.427-7.503 0-5.83 3.927-7.503 7.855-7.503 4.154 0 7.029 1.786 7.029 6.068 0 .548-.14 1.486-.333 1.935H8.814c.26 2.506 2.017 3.526 4.493 3.526 2.204 0 3.633-1.071 4.246-2.587l2.173.814v.246zm-11.839-4.885h7.32c-.067-1.89-1.28-3.327-3.66-3.327-2.529 0-3.486 1.474-3.66 3.327zM2 13h5.5L5 6H3l-2.5 7h4.5z" /></svg>
                            <text x="5" y="16" fontSize="14" fontWeight="bold">Be</text>
                        </button>
                    </div>
                </div>

                {/* Visual Side (Calendar) */}
                <div className={styles.visualContainer}>
                    <div className={styles.calendarCard}>
                        <div className={styles.cardHeader}>
                            <span className={styles.monthTitle}>
                                {MONTHS[currentDate.getMonth()]} {currentDate.getFullYear()}
                            </span>
                            <div className={styles.navArrows}>
                                <button onClick={handlePrevMonth} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem', color: '#666' }}>&lt;</button>
                                <button onClick={handleNextMonth} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem', color: '#666' }}>&gt;</button>
                            </div>
                        </div>

                        <div className={styles.weekDays}>
                            <span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
                        </div>

                        <div className={styles.daysGrid}>
                            {/* Empty slots for days before start of month */}
                            {[...Array(startDay)].map((_, i) => (
                                <div key={`empty-${i}`} className={styles.emptyDay} />
                            ))}

                            {[...Array(daysInMonth)].map((_, i) => {
                                const day = i + 1;
                                const isSelected = day === selectedDay;
                                return (
                                    <div
                                        key={day}
                                        className={`${styles.day} ${isSelected ? styles.selected : ''}`}
                                        onClick={() => { setSelectedDay(day); setSelectedTime(null); }}
                                    >
                                        {day}
                                    </div>
                                );
                            })}
                        </div>

                        <div className={styles.timeSection}>
                            <span className={styles.dateLabel}>{getDayLabel(selectedDay)}</span>
                            <div className={styles.timeSlots}>
                                {['3:00pm', '3:15pm', '3:30pm', '4:00pm'].map(time => (
                                    <div
                                        key={time}
                                        className={`${styles.slot} ${selectedTime === time ? styles.selectedSlot : ''}`} // Add styles.selectedSlot css if needed or just use active logic
                                        style={selectedTime === time ? { background: '#111', color: '#fff', borderColor: '#111' } : {}}
                                        onClick={() => setSelectedTime(time)}
                                    >
                                        {time}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
