"use client";

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function AboutPage() {
    return (
        <main className="min-h-screen flex flex-col font-sans">
            <Navbar />

            {/* Split Section */}
            <section className="flex-grow flex flex-col md:flex-row">
                {/* Left Side */}
                <div className="w-full md:w-1/2 bg-[#F8FBF8] p-8 md:p-16 lg:p-24 flex flex-col justify-center">
                    <div className="max-w-md mx-auto w-full">
                        <h4 className="text-[#196455] font-semibold tracking-widest text-xs sm:text-sm uppercase mb-6">
                            / GET IN TOUCH /
                        </h4>
                        <h1 className="text-4xl md:text-[3.2rem] font-extrabold text-[#0D1C16] leading-[1.1] mb-6">
                            We're always ready to <span className="text-[#196455]">help</span> and answer your questions
                        </h1>
                        <p className="text-[#4F635C] mb-12 text-base md:text-lg leading-relaxed font-medium">
                            Whether it's a question about our services, a project you'd like to scope, or a partnership idea — our team reads every message and replies within one business day.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 gap-y-10">
                            <div>
                                <h5 className="font-bold text-[#0D1C16] mb-3 text-sm md:text-base">Call Center</h5>
                                <p className="text-[#4F635C] text-sm mb-1 font-medium">+1 (555) 012 3456</p>
                                <p className="text-[#4F635C] text-sm font-medium">+1 (555) 987 6543</p>
                            </div>
                            <div>
                                <h5 className="font-bold text-[#0D1C16] mb-3 text-sm md:text-base">Our Location</h5>
                                <p className="text-[#4F635C] text-sm mb-1 font-medium">120 Harbor Street</p>
                                <p className="text-[#4F635C] text-sm font-medium">San Francisco, CA 94103</p>
                            </div>
                            <div>
                                <h5 className="font-bold text-[#0D1C16] mb-3 text-sm md:text-base">Email</h5>
                                <a href="mailto:hello@risepiks.com" className="text-[#4F635C] text-sm hover:text-[#196455] transition-colors font-medium">
                                    [email protected]
                                </a>
                            </div>
                            <div>
                                <h5 className="font-bold text-[#0D1C16] mb-3 text-sm md:text-base">Social network</h5>
                                <div className="flex space-x-4 text-[#4F635C]">
                                    {/* Facebook */}
                                    <a href="#" className="hover:text-[#196455] transition-colors">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                                    </a>
                                    {/* X (Twitter) */}
                                    <a href="#" className="hover:text-[#196455] transition-colors">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l11.733 16h4.267l-11.733 -16z"></path><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"></path></svg>
                                    </a>
                                    {/* LinkedIn */}
                                    <a href="#" className="hover:text-[#196455] transition-colors">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                                    </a>
                                    {/* YouTube */}
                                    <a href="#" className="hover:text-[#196455] transition-colors">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side */}
                <div className="w-full md:w-1/2 bg-[#1B4339] p-8 md:p-16 lg:p-24 flex flex-col justify-center text-white relative overflow-hidden">
                    {/* Subtle gradient overlay to match the image's top-right lighting */}
                    <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-[#255C4E] to-transparent opacity-50 pointer-events-none"></div>
                    
                    <div className="max-w-md mx-auto w-full relative z-10">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Get in Touch</h2>
                        <p className="text-[#A2BEB5] mb-12 text-sm leading-relaxed font-medium">
                            Share a few details about what you're looking for and we'll route your message to the right person on our team.
                        </p>

                        <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-[#A2BEB5]">Full name</label>
                                <input 
                                    type="text" 
                                    placeholder="Jane Cooper"
                                    className="w-full bg-transparent border-b border-[#36685A] pb-2 text-white placeholder-[#5D8578] focus:outline-none focus:border-white transition-colors text-base font-medium"
                                />
                                <p className="text-[#E8A59C] text-xs pt-1 font-medium">Please enter your name</p>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-[#A2BEB5]">Email</label>
                                <input 
                                    type="email" 
                                    placeholder="jane@company.com"
                                    className="w-full bg-transparent border-b border-[#36685A] pb-2 text-white placeholder-[#5D8578] focus:outline-none focus:border-white transition-colors text-base font-medium"
                                />
                                <p className="text-[#E8A59C] text-xs pt-1 font-medium">Please enter your email</p>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-[#A2BEB5]">Subject</label>
                                <input 
                                    type="text" 
                                    placeholder="How can we help?"
                                    className="w-full bg-transparent border-b border-[#36685A] pb-2 text-white placeholder-[#5D8578] focus:outline-none focus:border-white transition-colors text-base font-medium"
                                />
                                <p className="text-[#E8A59C] text-xs pt-1 font-medium">Please add a subject</p>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-[#A2BEB5]">Message</label>
                                <textarea 
                                    placeholder="Tell us a little about your project..."
                                    rows={1}
                                    className="w-full bg-transparent border-b border-[#36685A] pb-2 text-white placeholder-[#5D8578] focus:outline-none focus:border-white transition-colors resize-none text-base font-medium"
                                ></textarea>
                                <p className="text-[#E8A59C] text-xs pt-1 font-medium">Please enter a message</p>
                            </div>

                            <div className="pt-4">
                                <button 
                                    type="submit" 
                                    className="bg-white text-[#0D1C16] px-6 py-3 rounded-full font-bold text-sm flex items-center hover:bg-gray-100 transition-colors shadow-md"
                                >
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="mr-2"><path d="M9 18l6-6-6-6"></path></svg>
                                    Send a message
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
