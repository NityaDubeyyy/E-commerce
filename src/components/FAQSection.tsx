'use client';
import { useState } from 'react';
import styles from './FAQSection.module.css';

const FAQS = [
    {
        question: "What kind of projects does Refabric take on?",
        answer: "We focus on AI-driven data solutions, predictive modeling, and automated design systems that need both technical precision and creative flair."
    },
    {
        question: "How do you approach new projects?",
        answer: "We start with a deep-dive discovery session to understand your data landscape, followed by agile prototyping and iterative model training."
    },
    {
        question: "What's a realistic project timeline?",
        answer: "Most AI integrations take between 4-8 weeks depending on complexity, data readiness, and integration requirements."
    },
    {
        question: "Who actually does the work?",
        answer: "Our core team of senior ML engineers and data scientists handles the heavy lifting, supported by specialized domain experts when needed."
    },
    {
        question: "How do we communicate during the process?",
        answer: "We use Slack for daily updates and have weekly sprint reviews via Zoom to ensure full transparency and alignment."
    },
    {
        question: "What happens after launch?",
        answer: "We provide 30 days of post-launch support and model monitoring to ensure optimal performance in production."
    },
    {
        question: "Do you work with startups as well as big companies?",
        answer: "Yes, we work with anyone ready to leverage AI for tangible business growth, from seed-stage startups to Fortune 500s."
    },
    {
        question: "How do you measure success for a project?",
        answer: "Success is defined by clear KPIs established at the start—be it accuracy improvements, time saved, or revenue generated."
    },
    {
        question: "Can we start small and scale later?",
        answer: "Absolutely. We often begin with a Pilot or MVP to validate the hypothesis before scaling to a full enterprise solution."
    }
];

export default function FAQSection() {
    // Allow multiple open? Or just one? Reference image shows all closed, implying accordion.
    // Standard accordion usually opens one at a time or allows multiple.
    // I will allow toggling individual items.
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className={styles.faqSection}>
            <div className={styles.container}>

                {/* Left Column */}
                <div className={styles.leftColumn}>
                    <div className={styles.label}>FAQ</div>
                    <h2 className={styles.headline}>
                        Clearing doubts<br />
                        and concerns
                    </h2>
                    <p className={styles.description}>
                        Explore the most common questions about working with Refabric, all in one place.
                    </p>

                    <div className={styles.contactCard}>
                        <img
                            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&q=80"
                            alt="Support"
                            className={styles.avatar}
                        />
                        <div className={styles.contactInfo}>
                            <span className={styles.contactName}>Sarah Jenkins</span>
                            <span className={styles.contactRole}>Product Manager</span>
                        </div>
                        <button className={styles.bookButton}>
                            Book a Call →
                        </button>
                    </div>
                </div>

                {/* Right Column */}
                <div className={styles.accordion}>
                    {FAQS.map((faq, index) => {
                        const isOpen = openIndex === index;
                        return (
                            <div
                                key={index}
                                className={styles.accordionItem}
                                data-state={isOpen ? 'open' : 'closed'}
                            >
                                <button
                                    className={styles.accordionTrigger}
                                    onClick={() => toggle(index)}
                                    aria-expanded={isOpen}
                                >
                                    <span className={styles.questionText}>{faq.question}</span>
                                    <div className={styles.icon}></div>
                                </button>
                                <div
                                    className={styles.accordionContent}
                                    style={{ height: isOpen ? 'auto' : 0 }}
                                >
                                    {/* Wrapping content to animate height properly usually requires a ref but for simplicity 'auto' with css transition works if max-height is used, or JS calculation. 
                       CSS grid 0fr -> 1fr is a modern trick. Let's verify CSS.
                       Actually, strictly animating 'height: auto' doesn't work in CSS transitions efficiently without max-height hack or JS.
                       I'll use a simple conditional render or content wrapper for now, or just let it snap open if animation is complex.
                       Let's try the simple 'hidden' approach for robustnes, or simple conditional display.
                   */}
                                    {isOpen && <div style={{ paddingBottom: '1rem' }}>{faq.answer}</div>}
                                </div>
                            </div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}
