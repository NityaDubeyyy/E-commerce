'use client';

import { useState } from 'react';
import TextAnimation from '@/components/uilayouts/scroll-text';
import JsonLd from '@/components/JsonLd';
import { faqPageSchema } from '@/lib/schema';
import styles from './FAQSection.module.css';

// 5 categories for FAQ filtering
const CATEGORIES = [
    { id: 'pricing', label: 'Pricing & Credits', icon: 'coin' },
    { id: 'model', label: 'AI Model Shoots', icon: 'shirt' },
    { id: 'tools', label: 'Tools & Features', icon: 'sparkle' },
    { id: 'delivery', label: 'Timelines & Delivery', icon: 'clock' },
    { id: 'enterprise', label: 'Enterprise & API', icon: 'building' }
];

interface FAQItem {
    question: string;
    answer: string;
    pills?: { label: string; icon: string }[];
}

const FAQ_DATA: Record<string, FAQItem[]> = {
    pricing: [
        {
            question: "How does the credit system work?",
            answer: "Each generation consumes credits depending on the complexity of the task. Basic edits cost 1 credit, background removals cost 2, while full model photoshoots cost 5 credits. Credits roll over month-to-month on active plans."
        },
        {
            question: "Can I cancel or pause my subscription?",
            answer: "Yes, you can pause or cancel your subscription at any time directly from your dashboard settings. No contracts, no cancellation fees, and you keep access to your downloads until the end of your billing cycle."
        },
        {
            question: "Is there a free trial option available?",
            answer: "Yes! Every new account starts with 10 free credits to test out our model photoshoot, background remover, and marketing content visual tools without requiring a credit card."
        },
        {
            question: "What happens if I run out of credits mid-month?",
            answer: "You can purchase additional credit top-up packs directly from your billing dashboard, or upgrade your plan to unlock a higher monthly credit allowance immediately."
        },
        {
            question: "Do you offer refunds for unused credits?",
            answer: "Since we provide 10 free credits to fully test our tools before subscribing, we generally do not offer refunds. However, if you experience technical issues, reach out to our team."
        },
        {
            question: "Is there a discount for annual billing?",
            answer: "Yes! Subscribing to an annual plan saves you 20% compared to monthly billing. You will receive your entire year's worth of credits upfront."
        }
    ],
    model: [
        {
            question: "What kind of visuals can Rise Piks generate?",
            answer: "Rise Piks generates professional model photoshoots with garment mapping, e-commerce visuals with background removal and backdrop swaps, plus a full marketing suite including Instagram carousels, LinkedIn posts, infographics, and newsletter banners — all from a single product image.",
            pills: [
                { label: "Model shoots", icon: "shirt" },
                { label: "BG removal", icon: "image" },
                { label: "Instagram posts", icon: "instagram" },
                { label: "Newsletters", icon: "mail" }
            ]
        },
        {
            question: "Do I need to upload photos with real human models?",
            answer: "No! You can upload simple flat-lay photos, mannequin shots, or standard product images, and our TryXperience model will map the garments onto realistic AI models of different poses and angles."
        },
        {
            question: "Can I control the age, ethnicity, and gender of the models?",
            answer: "Yes, you can fully configure your model preferences (gender, age, ethnicity, and build) inside the dashboard to align exactly with your brand demographics."
        },
        {
            question: "How accurate is the garment mapping to the actual clothes?",
            answer: "Our advanced model maps your garments with 98% accuracy, preserving textures, seams, print patterns, and materials while adjusting for folds, lighting, and realistic body shapes."
        },
        {
            question: "Can I generate photoshoots with multiple models in a single image?",
            answer: "Multi-model group shots are currently in development. Right now, you can generate stunning single-model focus shots in various background environments."
        },
        {
            question: "Can I upload custom backgrounds for the model shoots?",
            answer: "Yes! You can choose from our curated library of studio and outdoor backgrounds, write a custom prompt to describe your backdrop, or upload your own high-resolution background image."
        }
    ],
    tools: [
        {
            question: "How many creative tools does the platform offer?",
            answer: "Rise Piks delivers 7 powerful visual tools, including Model Photoshoots, Background Removal, Backdrop Swap, Instagram Post/Carousel Creator, LinkedIn Post Creator, Infographics, and Newsletter Thumbnails."
        },
        {
            question: "Can I edit or resize my generated images?",
            answer: "Yes, our platform includes full visual cropping, editing, and resizing tools optimized for e-commerce platforms (Shopify, Amazon) and social media dimensions."
        },
        {
            question: "Does the platform support batch processing?",
            answer: "Yes! Scale and Enterprise plan members can upload a bulk folder of product assets to queue up multiple model mappings and edits simultaneously, saving hours of manual workflow."
        },
        {
            question: "Can I remove background watermarks from my source images?",
            answer: "Our background remover tool is optimized to detect and extract product contours. For best results, we recommend uploading watermark-free high-resolution source files."
        },
        {
            question: "Does the platform include an image upscaler?",
            answer: "Yes! All plans include access to our built-in AI Upscaler, which enhances your generated images to ultra-high-definition (up to 4K resolution) for large print or web hero assets."
        },
        {
            question: "Can I save custom brand templates for social media tools?",
            answer: "Yes, Pro and Scale plans allow you to pre-configure your brand assets—including logo, color palette, and custom fonts—to automatically style generated social posts."
        }
    ],
    delivery: [
        {
            question: "How long does it take to generate results?",
            answer: "Basic edits and background removals are completed in under 30 seconds. High-resolution model photoshoots and custom garment mapping typically take 1 to 2 minutes per queue."
        },
        {
            question: "What file formats are supported for download?",
            answer: "You can export all generated assets in high-definition (HD) JPG and PNG formats. Layered files are supported for enterprise integrations."
        },
        {
            question: "Do you store my product photos permanently?",
            answer: "Your uploaded assets are stored securely in your private cloud folder. You can delete them at any time from your gallery."
        },
        {
            question: "Do you support commercial usage rights for generated photos?",
            answer: "Absolutely. All generated assets on paid plans are 100% royalty-free and cleared for commercial use across your e-commerce website, marketing channels, and print campaigns."
        },
        {
            question: "Can I download images in high resolution?",
            answer: "Yes, standard outputs are high-definition (2048x2048). Using our built-in upscaler, you can export images in resolutions up to 4096x4096px."
        },
        {
            question: "Is there a limit on how many images I can download?",
            answer: "There are no download limits. Once you use your credits to generate an image, that image is yours forever, and you can download it as many times as you like."
        }
    ],
    enterprise: [
        {
            question: "Is there API access for wholesale bulk clients?",
            answer: "API access is currently in private beta for selected enterprise brands. Contact support to request early access."
        },
        {
            question: "Do you provide custom AI model training?",
            answer: "Yes! For enterprise and bulk clients, we can train custom Lora and model weights on your specific brand models for perfect pose consistency."
        },
        {
            question: "What security compliance do you adhere to for enterprise data?",
            answer: "We take data privacy seriously. All data is encrypted in transit and at rest using AES-256 encryption. We comply with GDPR standards and offer custom SLA agreements for enterprise accounts."
        },
        {
            question: "Do you offer dedicated account managers?",
            answer: "Scale and Enterprise tier subscriptions include a dedicated customer success manager to assist with custom model training, onboarding, and workflow optimization."
        },
        {
            question: "Can we integrate RisePiks directly into Shopify or custom CMS?",
            answer: "Yes, we support native plugins for major e-commerce platforms like Shopify, as well as customizable webhooks and REST APIs to seamlessly sync with your custom CMS."
        }
    ]
};

// Flattened for FAQPage structured data and for full-DOM (crawlable) rendering —
// every category's Q&A lives in the DOM at all times; only the active category's
// panel is visible, switched via CSS rather than conditional mounting, so search
// and AI-answer-engine crawlers can see all 30 answers, not just the default tab.
const ALL_FAQS: FAQItem[] = Object.values(FAQ_DATA).flat();

export default function FAQSection() {
    const [activeCategory, setActiveCategory] = useState<string>('model');
    const [openIndexByCategory, setOpenIndexByCategory] = useState<Record<string, number | null>>({ model: 0 });

    const handleCategoryChange = (catId: string) => {
        setActiveCategory(catId);
        setOpenIndexByCategory((prev) =>
            catId in prev ? prev : { ...prev, [catId]: 0 } // auto-expand first question the first time a category is opened
        );
    };

    const toggleAccordion = (catId: string, index: number) => {
        setOpenIndexByCategory((prev) => ({
            ...prev,
            [catId]: prev[catId] === index ? null : index,
        }));
    };

    // Helper to render icons in category list
    const renderCategoryIcon = (iconName: string) => {
        switch (iconName) {
            case 'coin':
                return (
                    <svg className={styles.tabButtonIcon} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="12" y1="1" x2="12" y2="23"></line>
                        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                    </svg>
                );
            case 'shirt':
                return (
                    <svg className={styles.tabButtonIcon} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20.38 3.46L16 6.14V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3.14L3.62 3.46a1 1 0 0 0-1.42.48l-2 5a1 1 0 0 0 .14 1.06L4 14v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7l3.66-4a1 1 0 0 0 .14-1.06l-2-5a1 1 0 0 0-1.42-.48z" />
                    </svg>
                );
            case 'sparkle':
                return (
                    <svg className={styles.tabButtonIcon} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707-.707" />
                    </svg>
                );
            case 'clock':
                return (
                    <svg className={styles.tabButtonIcon} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10"></circle>
                        <polyline points="12 6 12 12 16 14"></polyline>
                    </svg>
                );
            case 'building':
                return (
                    <svg className={styles.tabButtonIcon} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect>
                        <line x1="9" y1="22" x2="9" y2="16"></line>
                        <line x1="15" y1="22" x2="15" y2="16"></line>
                        <line x1="9" y1="16" x2="15" y2="16"></line>
                        <line x1="9" y1="16" x2="15" y2="16"></line>
                        <path d="M9 12h6"></path>
                        <path d="M9 8h6"></path>
                    </svg>
                );
            default:
                return null;
        }
    };

    // Helper to render inline icons inside answer pills
    const renderPillIcon = (iconName: string) => {
        switch (iconName) {
            case 'shirt':
                return (
                    <svg className={styles.answerPillIcon} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20.38 3.46L16 6.14V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3.14L3.62 3.46a1 1 0 0 0-1.42.48l-2 5a1 1 0 0 0 .14 1.06L4 14v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7l3.66-4a1 1 0 0 0 .14-1.06l-2-5a1 1 0 0 0-1.42-.48z" />
                    </svg>
                );
            case 'image':
                return (
                    <svg className={styles.answerPillIcon} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                        <circle cx="8.5" cy="8.5" r="1.5" />
                        <polyline points="21 15 16 10 5 21" />
                    </svg>
                );
            case 'instagram':
                return (
                    <svg className={styles.answerPillIcon} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    </svg>
                );
            case 'mail':
                return (
                    <svg className={styles.answerPillIcon} width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                        <polyline points="22,6 12,13 2,6" />
                    </svg>
                );
            default:
                return null;
        }
    };

    return (
        <section className={styles.faqSection}>
            <div className={styles.container}>

                {/* Left Column */}
                <div className={styles.leftColumn}>
                    <div className={styles.label}>FAQ</div>
                    <TextAnimation as="h2" text="Clearing doubts & concerns." classname={styles.headline} direction="up" />
                    <p className={styles.description}>
                        Everything you need to know about Rise Piks —
                        pricing, tools, timelines, and how the AI works.
                    </p>

                    {/* Interactive Category Tabs list */}
                    <div className={styles.tabsList}>
                        {CATEGORIES.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => handleCategoryChange(cat.id)}
                                className={`${styles.tabButton} ${activeCategory === cat.id ? styles.tabButtonActive : ''}`}
                            >
                                {renderCategoryIcon(cat.icon)}
                                <span>{cat.label}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Right Column: all categories render in the DOM at all times so every
                    answer is crawlable; only the active category's panel is visible
                    (toggled via CSS), matching Google's documented handling of
                    tab/accordion-hidden content as fully indexable. */}
                {CATEGORIES.map((cat) => {
                    const catFaqs = FAQ_DATA[cat.id] || [];
                    const isActiveCategory = activeCategory === cat.id;
                    return (
                        <div
                            key={cat.id}
                            className={`${styles.accordion} ${isActiveCategory ? '' : styles.accordionHiddenPanel}`}
                            aria-hidden={!isActiveCategory}
                        >
                            {catFaqs.map((faq, index) => {
                                const isOpen = (openIndexByCategory[cat.id] ?? (cat.id === 'model' ? 0 : null)) === index;
                                return (
                                    <div
                                        key={index}
                                        className={`${styles.accordionItem} ${isOpen ? styles.accordionItemActive : ''}`}
                                    >
                                        <button
                                            onClick={() => toggleAccordion(cat.id, index)}
                                            className={`${styles.accordionTrigger} ${isOpen ? styles.accordionTriggerActive : ''}`}
                                            aria-expanded={isOpen}
                                        >
                                            <span>{faq.question}</span>
                                            <div className={`${styles.iconCircle} ${isOpen ? styles.iconCircleActive : ''}`}>
                                                {isOpen ? (
                                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                                        <line x1="18" y1="6" x2="6" y2="18"></line>
                                                        <line x1="6" y1="6" x2="18" y2="18"></line>
                                                    </svg>
                                                ) : (
                                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                                        <line x1="12" y1="5" x2="12" y2="19"></line>
                                                        <line x1="5" y1="12" x2="19" y2="12"></line>
                                                    </svg>
                                                )}
                                            </div>
                                        </button>

                                        <div className={`${styles.accordionContent} ${isOpen ? styles.accordionContentActive : ''}`}>
                                            <p className={styles.answerText}>{faq.answer}</p>

                                            {/* Optional tags/pills for this specific question */}
                                            {faq.pills && (
                                                <div className={styles.answerPills}>
                                                    {faq.pills.map((pill, pillIdx) => (
                                                        <span key={pillIdx} className={styles.answerPill}>
                                                            {renderPillIcon(pill.icon)}
                                                            {pill.label}
                                                        </span>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    );
                })}

            </div>

            <JsonLd data={faqPageSchema(ALL_FAQS.map((faq) => ({ question: faq.question, answer: faq.answer })))} />

            {/* Bottom CTA block */}
            <div className={styles.container}>
                <div className={styles.bottomCTA}>
                    <div className={styles.ctaTextGroup}>
                        <h3 className={styles.ctaHeadline}>
                            Still have a question? <br />
                            <span className={styles.ctaHeadlineHighlight}>We're here.</span>
                        </h3>
                        <p className={styles.ctaSubtext}>
                            Our team typically responds within 24 hours — or book a call for an instant walkthrough.
                        </p>
                        <div className={styles.ctaActions} style={{ marginTop: '1.5rem' }}>
                            <button className={styles.ctaButton}>
                                <span className={styles.ctaButtonIcon}>→</span> Book a demo
                            </button>
                            <button className={styles.ctaButton}>
                                <span className={styles.ctaButtonIcon}>✉</span> Email us
                            </button>
                        </div>
                    </div>

                    {/* Support Card widget aligned horizontally on the right! */}
                    <div className={styles.supportCard}>
                        <div className={styles.supportHeader}>
                            <div className={styles.supportIconBox}>
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                                </svg>
                            </div>
                            <div className={styles.supportHeaderText}>
                                <span className={styles.supportTitle}>Rise Piks Support</span>
                                <span className={styles.supportSubtitle}>Available Mon–Sat, 9am–6pm</span>
                            </div>
                        </div>
                        <p className={styles.supportText}>
                            Still have questions? Our team is happy to walk you through the platform with a free demo call.
                        </p>
                        <button className={styles.supportButton}>
                            Book a free call
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
