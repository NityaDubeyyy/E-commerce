'use client';

import React, { useState } from 'react';
import TextAnimation from '@/components/uilayouts/scroll-text';
import JsonLd from '@/components/JsonLd';
import { faqPageSchema } from '@/lib/schema';
import styles from './PricingFAQ.module.css';

const faqs = [
    {
        question: 'How long does a video take to generate?',
        answer: 'Video generation time depends on the complexity and length of the video, but typically takes between 1 to 5 minutes.'
    },
    {
        question: 'Can Avatar hold or wear my product?',
        answer: 'Yes, our avatars can be customized to hold or wear your uploaded products seamlessly.'
    },
    {
        question: 'How do I upgrade my plan?',
        answer: 'You can upgrade your plan at any time from your account settings under the billing section.'
    },
    {
        question: 'How can I cancel?',
        answer: 'You can cancel your subscription at any time from your billing dashboard. There are no cancellation fees.'
    },
    {
        question: 'Are there any limits on the use of ads made with RisePiks?',
        answer: 'There are no usage limits on the ads you create. You own the full commercial rights to use them anywhere.'
    },
    {
        question: 'How do I get started to create my first AI video ad?',
        answer: 'Simply sign up, choose a template or start from scratch, select an avatar, and follow the step-by-step creation process in our studio.'
    }
];

export default function PricingFAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleAccordion = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className={styles.faqContainer}>
            <div className={styles.header}>
                <TextAnimation as="h2" text="Have Questions?" classname={styles.title} direction="up" />
                <p className={styles.subtitle}>
                    Know all about RisePiks with these frequently asked questions.
                </p>
            </div>
            
            <div className={styles.accordion}>
                {faqs.map((faq, index) => {
                    const isOpen = openIndex === index;
                    return (
                        <div key={index} className={styles.accordionItem}>
                            <button
                                className={styles.accordionHeader}
                                onClick={() => toggleAccordion(index)}
                                aria-expanded={isOpen}
                            >
                                <span>{faq.question}</span>
                                <svg
                                    className={`${styles.icon} ${isOpen ? styles.iconOpen : ''}`}
                                    width="20"
                                    height="20"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <polyline points="6 9 12 15 18 9"></polyline>
                                </svg>
                            </button>
                            <div className={`${styles.accordionContent} ${isOpen ? styles.contentOpen : ''}`}>
                                <p>{faq.answer}</p>
                            </div>
                        </div>
                    );
                })}
            </div>
            <JsonLd data={faqPageSchema(faqs)} />
        </section>
    );
}
