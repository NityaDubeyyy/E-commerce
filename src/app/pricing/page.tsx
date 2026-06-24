'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PricingFAQ from '@/components/PricingFAQ';
import styles from './page.module.css';

export default function PricingPage() {
    return (
        <main style={{ background: '#1a3626' }}>
            <Navbar />

            <section className={styles.section}>
                <div className={styles.container}>
                    
                    {/* Header */}
                    <header className={styles.header}>
                        <h1 className={styles.title}>Pricing that Scales with You</h1>
                        <p className={styles.subheadline}>
                            Gemini is evolving to be more than just the models. It supports an entire
                            to the APIs and platforms helping developers and businesses innovate.
                        </p>
                    </header>

                    {/* Grid */}
                    <div className={styles.grid}>

                        {/* Card 1: Free */}
                        <div className={styles.card}>
                            <h3 className={styles.cardTitle}>Free</h3>
                            
                            <div className={styles.priceSection}>
                                <span className={styles.price}>$0</span>
                                <span className={styles.currency}> / mo</span>
                            </div>
                            <div className={styles.editorLabel}>Per editor</div>
                            
                            <hr className={styles.divider} />

                            <div className={styles.featuresList}>
                                <div className={styles.featureItem}>
                                    <span className={styles.checkIcon}>✓</span>
                                    Basic Analytics Dashboard
                                </div>
                                <div className={styles.featureItem}>
                                    <span className={styles.checkIcon}>✓</span>
                                    5GB Cloud Storage
                                </div>
                                <div className={styles.featureItem}>
                                    <span className={styles.checkIcon}>✓</span>
                                    Email and Chat Support
                                </div>
                            </div>

                            <button className={`${styles.actionButton} ${styles.btnOutlined}`}>
                                Get Started
                            </button>
                        </div>

                        {/* Card 2: Pro */}
                        <div className={`${styles.card} ${styles.cardPro}`}>
                            <div className={styles.badgePopular}>Popular</div>
                            
                            <h3 className={styles.cardTitle}>Pro</h3>
                            
                            <div className={styles.priceSection}>
                                <span className={styles.price}>$19</span>
                                <span className={styles.currency}> / mo</span>
                            </div>
                            <div className={styles.editorLabel}>Per editor</div>
                            
                            <hr className={styles.divider} />

                            <div className={styles.featuresList}>
                                <div className={styles.featureItem}>
                                    <span className={styles.checkIcon}>✓</span>
                                    Everything in Free Plan
                                </div>
                                <div className={styles.featureItem}>
                                    <span className={styles.checkIcon}>✓</span>
                                    5GB Cloud Storage
                                </div>
                                <div className={styles.featureItem}>
                                    <span className={styles.checkIcon}>✓</span>
                                    Email and Chat Support
                                </div>
                                <div className={styles.featureItem}>
                                    <span className={styles.checkIcon}>✓</span>
                                    Access to Community Forum
                                </div>
                                <div className={styles.featureItem}>
                                    <span className={styles.checkIcon}>✓</span>
                                    Single User Access
                                </div>
                                <div className={styles.featureItem}>
                                    <span className={styles.checkIcon}>✓</span>
                                    Access to Basic Templates
                                </div>
                                <div className={styles.featureItem}>
                                    <span className={styles.checkIcon}>✓</span>
                                    Mobile App Access
                                </div>
                                <div className={styles.featureItem}>
                                    <span className={styles.checkIcon}>✓</span>
                                    1 Custom Report Per Month
                                </div>
                                <div className={styles.featureItem}>
                                    <span className={styles.checkIcon}>✓</span>
                                    Monthly Product Updates
                                </div>
                                <div className={styles.featureItem}>
                                    <span className={styles.checkIcon}>✓</span>
                                    Standard Security Features
                                </div>
                            </div>

                            <button className={`${styles.actionButton} ${styles.btnSolid}`}>
                                Get Started
                            </button>
                        </div>

                        {/* Card 3: Startup */}
                        <div className={styles.card}>
                            <h3 className={styles.cardTitle}>Startup</h3>
                            
                            <div className={styles.priceSection}>
                                <span className={styles.price}>$29</span>
                                <span className={styles.currency}> / mo</span>
                            </div>
                            <div className={styles.editorLabel}>Per editor</div>
                            
                            <hr className={styles.divider} />

                            <div className={styles.featuresList}>
                                <div className={styles.featureItem}>
                                    <span className={styles.checkIcon}>✓</span>
                                    Everything in Pro Plan
                                </div>
                                <div className={styles.featureItem}>
                                    <span className={styles.checkIcon}>✓</span>
                                    5GB Cloud Storage
                                </div>
                                <div className={styles.featureItem}>
                                    <span className={styles.checkIcon}>✓</span>
                                    Email and Chat Support
                                </div>
                            </div>

                            <button className={`${styles.actionButton} ${styles.btnOutlined}`}>
                                Get Started
                            </button>
                        </div>

                    </div>

                    <div className="mt-16 w-full mx-auto overflow-x-auto text-white">
                        <div className="w-full pt-14 md:pt-16 xl:pt-18 text-white">
                            <h2 className="text-3xl font-bold text-center mb-4">Compare Plans</h2>
                            <p className="text-center text-gray-400 mb-8">Your Guide to What’s Included in Each Package</p>
                            <div className="flex justify-center mb-8">
                                <div className="p-1 border border-[#ffffff35] inline-flex rounded-full">
                                    <button tabIndex={0} className="inline-flex items-center justify-center font-semibold transition-colors disabled:pointer-events-none disabled:opacity-70 cursor-pointer hover:bg-[#ffffff20] hover:text-white h-11 px-4 py-2 rounded-full text-md min-w-[130px]">Hide Features</button>
                                    <button tabIndex={0} className="inline-flex items-center justify-center font-semibold transition-colors disabled:pointer-events-none disabled:opacity-70 cursor-pointer bg-white text-black hover:bg-gray-200 h-11 px-4 py-2 rounded-full text-md min-w-[150px]">Show Features</button>
                                </div>
                            </div>
                        </div>
                        <div className="w-full sticky top-[77px] xl:top-[90px] z-10 text-white">
                            <div className="overflow-auto xl:overflow-visible">
                                <div className="w-full flex justify-around py-3 border-b border-[#ffffff35] min-w-[750px] bg-[#1a3626] backdrop-blur supports-[backdrop-filter]:bg-[#1a3626]/60 rounded-xl">
                                    <div className="text-left font-semibold text-xl py-2 px-4 min-w-[150px] basis-1/2 h-[150px] flex items-center">Compare Plans</div>
                                    <div className="text-center py-2 px-4 basis-1/2">
                                        <h3 className="font-semibold mb-3 text-center text-sm">Starter</h3>
                                        <div className="flex justify-center items-baseline mb-[23px]" role="text" aria-label="1999 dollars per month">
                                            <span className="text-2xl font-semibold">₹1999</span>
                                        </div>
                                        <a aria-label="Get Started" tabIndex={0} className="inline-flex items-center justify-center font-semibold transition-colors disabled:pointer-events-none cursor-pointer border border-white text-gray-300 hover:border-gray-100 hover:text-gray-100 disabled:opacity-50 h-9 px-4 rounded-sm text-sm w-full max-w-[170px] mx-auto signup-track" href="#">Get Started</a>
                                    </div>
                                    <div className="text-center py-2 px-4 basis-1/2">
                                        <h3 className="font-semibold mb-3 text-center text-sm">Growth</h3>
                                        <div className="flex justify-center items-baseline mb-[23px]" role="text" aria-label="4199 dollars per month">
                                            <span className="text-2xl font-semibold">₹4199</span>
                                            <span className="text-gray-300 text-xs ml-1">/month</span>
                                        </div>
                                        <a aria-label="Get Started" tabIndex={0} className="inline-flex items-center justify-center font-semibold transition-colors disabled:pointer-events-none cursor-pointer border border-white text-gray-300 hover:border-gray-100 hover:text-gray-100 disabled:opacity-50 h-9 px-4 rounded-sm text-sm w-full max-w-[170px] mx-auto signup-track" href="#">Get Started</a>
                                    </div>
                                    <div className="text-center py-2 px-4 basis-1/2">
                                        <h3 className="font-semibold mb-3 text-center text-sm">Pro</h3>
                                        <div className="flex justify-center items-baseline mb-[23px]" role="text" aria-label="7599 dollars per month">
                                            <span className="text-2xl font-semibold">₹7599</span>
                                            <span className="text-gray-300 text-xs ml-1">/month</span>
                                        </div>
                                        <a aria-label="Get Started" tabIndex={0} className="inline-flex items-center justify-center font-semibold transition-colors disabled:pointer-events-none disabled:opacity-70 cursor-pointer bg-gradient-to-b from-[rgba(68,17,251,1)] to-[rgba(55,142,246,1)] text-white hover:from-[rgba(55,142,246,1)] hover:to-[rgba(68,17,251,1)] h-9 px-4 rounded-sm text-sm w-full max-w-[170px] mx-auto signup-track" href="#">Get Started</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="overflow-auto xl:overflow-visible mt-4 text-white pb-4">
                            <div className="w-full space-y-2 min-w-[750px] text-sm">
                                <div className="w-full flex justify-around shrink-0">
                                    <div className="py-3 px-4 text-left flex min-w-[150px] basis-1/2 font-medium">Credits</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2">600</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2">1800</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2">3600</div>
                                </div>
                                <div className="w-full flex justify-around shrink-0 bg-[#FFFFFF10] rounded-lg border border-solid border-[#ffffff35] backdrop-blur-[75px]">
                                    <div className="py-3 px-4 text-left flex min-w-[150px] basis-1/2 font-medium">Videos</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2">Upto 60</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2">Upto 180</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2">Upto 360</div>
                                </div>
                                <div className="w-full flex justify-around shrink-0">
                                    <div className="py-3 px-4 text-left flex min-w-[150px] basis-1/2 font-medium">AI + UGC avatars</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2">300+ AI Avatars</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2">300+ AI Avatars</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2">300+ AI Avatars</div>
                                </div>
                                <div className="w-full flex justify-around shrink-0 bg-[#FFFFFF10] rounded-lg border border-solid border-[#ffffff35] backdrop-blur-[75px]">
                                    <div className="py-3 px-4 text-left flex min-w-[150px] basis-1/2 font-medium">Product Videos</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2">Product holding/wearing videos</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2">Product holding/wearing videos</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2">Product holding/wearing videos</div>
                                </div>
                                <div className="w-full flex justify-around shrink-0">
                                    <div className="py-3 px-4 text-left flex min-w-[150px] basis-1/2 font-medium">AI Twin</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check text-blue-500 mx-auto" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check text-blue-500 mx-auto" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check text-blue-500 mx-auto" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></div>
                                </div>
                                <div className="w-full flex justify-around shrink-0 bg-[#FFFFFF10] rounded-lg border border-solid border-[#ffffff35] backdrop-blur-[75px]">
                                    <div className="py-3 px-4 text-left flex min-w-[150px] basis-1/2 font-medium">Video export quality</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2">1080p</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2">4K</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2">4K</div>
                                </div>
                                <div className="w-full flex justify-around shrink-0">
                                    <div className="py-3 px-4 text-left flex min-w-[150px] basis-1/2 font-medium">Voice & expression modulation</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check text-blue-500 mx-auto" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check text-blue-500 mx-auto" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check text-blue-500 mx-auto" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></div>
                                </div>
                                <div className="w-full flex justify-around shrink-0 bg-[#FFFFFF10] rounded-lg border border-solid border-[#ffffff35] backdrop-blur-[75px]">
                                    <div className="py-3 px-4 text-left flex min-w-[150px] basis-1/2 font-medium">Asset generator (Image/B-Roll)</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check text-blue-500 mx-auto" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check text-blue-500 mx-auto" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check text-blue-500 mx-auto" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></div>
                                </div>
                                <div className="w-full flex justify-around shrink-0">
                                    <div className="py-3 px-4 text-left flex min-w-[150px] basis-1/2 font-medium">AI Script Generation</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check text-blue-500 mx-auto" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check text-blue-500 mx-auto" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check text-blue-500 mx-auto" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></div>
                                </div>
                                <div className="w-full flex justify-around shrink-0 bg-[#FFFFFF10] rounded-lg border border-solid border-[#ffffff35] backdrop-blur-[75px]">
                                    <div className="py-3 px-4 text-left flex min-w-[150px] basis-1/2 font-medium">Languages</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2">75+</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2">75+</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2">75+</div>
                                </div>
                                <div className="w-full flex justify-around shrink-0">
                                    <div className="py-3 px-4 text-left flex min-w-[150px] basis-1/2 font-medium">Aspect Ratio</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2">9:16, 16:9, 1:1</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2">9:16, 16:9, 1:1</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2">9:16, 16:9, 1:1</div>
                                </div>
                                <div className="w-full flex justify-around shrink-0 bg-[#FFFFFF10] rounded-lg border border-solid border-[#ffffff35] backdrop-blur-[75px]">
                                    <div className="py-3 px-4 text-left flex min-w-[150px] basis-1/2 font-medium">No Watermark</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check text-blue-500 mx-auto" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check text-blue-500 mx-auto" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check text-blue-500 mx-auto" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></div>
                                </div>
                                <div className="w-full flex justify-around shrink-0">
                                    <div className="py-3 px-4 text-left flex min-w-[150px] basis-1/2 font-medium">Video Render Speed</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2">Fast</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2">Faster</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2">Fastest</div>
                                </div>
                                <div className="w-full flex justify-around shrink-0 bg-[#FFFFFF10] rounded-lg border border-solid border-[#ffffff35] backdrop-blur-[75px]">
                                    <div className="py-3 px-4 text-left flex min-w-[150px] basis-1/2 font-medium">URL To Video</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check text-blue-500 mx-auto" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check text-blue-500 mx-auto" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check text-blue-500 mx-auto" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></div>
                                </div>
                                <div className="w-full flex justify-around shrink-0">
                                    <div className="py-3 px-4 text-left flex min-w-[150px] basis-1/2 font-medium">Advance Video Editor</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check text-blue-500 mx-auto" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check text-blue-500 mx-auto" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check text-blue-500 mx-auto" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></div>
                                </div>
                                <div className="w-full flex justify-around shrink-0 bg-[#FFFFFF10] rounded-lg border border-solid border-[#ffffff35] backdrop-blur-[75px]">
                                    <div className="py-3 px-4 text-left flex min-w-[150px] basis-1/2 font-medium">Data Retention</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2">3 months</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2">6 months</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2">12 months</div>
                                </div>
                                <div className="w-full flex justify-around shrink-0">
                                    <div className="py-3 px-4 text-left flex min-w-[150px] basis-1/2 font-medium">AI Avatar Videos</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check text-blue-500 mx-auto" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check text-blue-500 mx-auto" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check text-blue-500 mx-auto" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></div>
                                </div>
                                <div className="w-full flex justify-around shrink-0 bg-[#FFFFFF10] rounded-lg border border-solid border-[#ffffff35] backdrop-blur-[75px]">
                                    <div className="py-3 px-4 text-left flex min-w-[150px] basis-1/2 font-medium">Background Removal</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check text-blue-500 mx-auto" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check text-blue-500 mx-auto" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check text-blue-500 mx-auto" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></div>
                                </div>
                                <div className="w-full flex justify-around shrink-0">
                                    <div className="py-3 px-4 text-left flex min-w-[150px] basis-1/2 font-medium">Royalty Free Music</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check text-blue-500 mx-auto" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check text-blue-500 mx-auto" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check text-blue-500 mx-auto" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></div>
                                </div>
                                <div className="w-full flex justify-around shrink-0 bg-[#FFFFFF10] rounded-lg border border-solid border-[#ffffff35] backdrop-blur-[75px]">
                                    <div className="py-3 px-4 text-left flex min-w-[150px] basis-1/2 font-medium">Campaign management</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check text-blue-500 mx-auto" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check text-blue-500 mx-auto" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check text-blue-500 mx-auto" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></div>
                                </div>
                                <div className="w-full flex justify-around shrink-0">
                                    <div className="py-3 px-4 text-left flex min-w-[150px] basis-1/2 font-medium">Support</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2">Call & chat</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2">Call & chat</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2">Dedicated Account Manager</div>
                                </div>
                                <div className="w-full flex justify-around shrink-0 bg-[#FFFFFF10] rounded-lg border border-solid border-[#ffffff35] backdrop-blur-[75px]">
                                    <div className="py-3 px-4 text-left flex min-w-[150px] basis-1/2 font-medium">Personalised on-boarding</div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x text-gray-400 mx-auto" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check text-blue-500 mx-auto" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></div>
                                    <div className="text-center py-3 px-4 min-w-[150px] basis-1/2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check text-blue-500 mx-auto" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg></div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </section>

            <PricingFAQ />
            <Footer />
        </main>
    );
}
