"use client";

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function AboutPageClient() {
    const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
    const [submitted, setSubmitted] = useState(false);
    const [focused, setFocused] = useState<string | null>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3500);
    };

    const inputClass = (field: string) =>
        `w-full bg-white border ${
            focused === field
                ? 'border-[#196455] ring-2 ring-[#196455]/20'
                : 'border-[#D1D5DB]'
        } rounded-xl px-4 py-3 text-[#111827] placeholder-[#9CA3AF] focus:outline-none transition-all duration-200 text-sm`;

    return (
        <main className="min-h-screen flex flex-col font-sans">
            <Navbar />

            {/* Split Section */}
            <section className="flex-grow flex flex-col md:flex-row">

                {/* ── Left Side ─────────────────────────────────── */}
                <div className="w-full md:w-1/2 bg-[#F4F8F5] p-8 md:p-16 lg:p-24 flex flex-col justify-center">
                    <div className="max-w-md mx-auto w-full">

                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 mb-7">
                            <span className="w-6 h-px bg-[#196455]"></span>
                            <span className="text-[#196455] font-semibold tracking-[0.18em] text-xs uppercase">
                                GET IN TOUCH
                            </span>
                            <span className="w-6 h-px bg-[#196455]"></span>
                        </div>

                        <h1 className="text-4xl md:text-[3rem] font-extrabold text-[#0D1C16] leading-[1.1] mb-5">
                            We're always ready to{' '}
                            <span className="relative inline-block">
                                <span className="text-[#196455]">help</span>
                                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-[#196455]/30 rounded-full"></span>
                            </span>{' '}
                            and answer your questions
                        </h1>

                        <p className="text-[#4F635C] mb-12 text-base leading-relaxed">
                            Whether it&apos;s a question about our services, a project you&apos;d like to scope,
                            or a partnership idea — our team reads every message and replies within one business day.
                        </p>

                        {/* Contact Cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                            {/* Phone */}
                            <div className="group flex items-start gap-4 bg-white rounded-2xl p-5 shadow-sm border border-[#E4EEE9] hover:shadow-md hover:border-[#B8D4C8] transition-all duration-300">
                                <div className="w-10 h-10 rounded-xl bg-[#E8F4EF] flex items-center justify-center flex-shrink-0 group-hover:bg-[#D0EBE1] transition-colors">
                                    <svg className="text-[#196455]" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5 19.79 19.79 0 0 1 1.61 4.9 2 2 0 0 1 3.6 2.69h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.09a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 17.5l.19-.58z"></path>
                                    </svg>
                                </div>
                                <div>
                                    <h5 className="font-bold text-[#0D1C16] mb-1.5 text-sm">Call Center</h5>
                                    <p className="text-[#4F635C] text-sm leading-relaxed">+1 (555) 012 3456</p>
                                    <p className="text-[#4F635C] text-sm leading-relaxed">+1 (555) 987 6543</p>
                                </div>
                            </div>

                            {/* Location */}
                            <div className="group flex items-start gap-4 bg-white rounded-2xl p-5 shadow-sm border border-[#E4EEE9] hover:shadow-md hover:border-[#B8D4C8] transition-all duration-300">
                                <div className="w-10 h-10 rounded-xl bg-[#E8F4EF] flex items-center justify-center flex-shrink-0 group-hover:bg-[#D0EBE1] transition-colors">
                                    <svg className="text-[#196455]" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                                        <circle cx="12" cy="10" r="3"></circle>
                                    </svg>
                                </div>
                                <div>
                                    <h5 className="font-bold text-[#0D1C16] mb-1.5 text-sm">Our Location</h5>
                                    <p className="text-[#4F635C] text-sm leading-relaxed">120 Harbor Street</p>
                                    <p className="text-[#4F635C] text-sm leading-relaxed">San Francisco, CA 94103</p>
                                </div>
                            </div>

                            {/* Email */}
                            <div className="group flex items-start gap-4 bg-white rounded-2xl p-5 shadow-sm border border-[#E4EEE9] hover:shadow-md hover:border-[#B8D4C8] transition-all duration-300">
                                <div className="w-10 h-10 rounded-xl bg-[#E8F4EF] flex items-center justify-center flex-shrink-0 group-hover:bg-[#D0EBE1] transition-colors">
                                    <svg className="text-[#196455]" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                                        <polyline points="22,6 12,13 2,6"></polyline>
                                    </svg>
                                </div>
                                <div>
                                    <h5 className="font-bold text-[#0D1C16] mb-1.5 text-sm">Email Us</h5>
                                    <a href="mailto:hello@risepiks.com" className="text-[#196455] text-sm hover:underline font-medium transition-colors">
                                        hello@risepiks.com
                                    </a>
                                </div>
                            </div>

                            {/* Social */}
                            <div className="group flex items-start gap-4 bg-white rounded-2xl p-5 shadow-sm border border-[#E4EEE9] hover:shadow-md hover:border-[#B8D4C8] transition-all duration-300">
                                <div className="w-10 h-10 rounded-xl bg-[#E8F4EF] flex items-center justify-center flex-shrink-0 group-hover:bg-[#D0EBE1] transition-colors">
                                    <svg className="text-[#196455]" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle>
                                        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
                                    </svg>
                                </div>
                                <div>
                                    <h5 className="font-bold text-[#0D1C16] mb-2.5 text-sm">Follow Us</h5>
                                    <div className="flex items-center gap-3">
                                        {[
                                            { href: '#', d: 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z', title: 'Facebook' },
                                            { href: '#', d: 'M4 4l11.733 16h4.267l-11.733-16z M4 20l6.768-6.768m2.46-2.46l6.772-6.772', title: 'X' },
                                            { href: '#', d: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z', title: 'LinkedIn' },
                                        ].map((s) => (
                                            <a
                                                key={s.title}
                                                href={s.href}
                                                title={s.title}
                                                className="w-8 h-8 rounded-lg bg-[#F4F8F5] border border-[#DDE9E3] flex items-center justify-center text-[#4F635C] hover:text-[#196455] hover:border-[#196455] hover:bg-[#E8F4EF] transition-all duration-200"
                                            >
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d={s.d}></path>
                                                </svg>
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                {/* ── Right Side — Form ──────────────────────────── */}
                <div className="w-full md:w-1/2 bg-[#132E26] p-8 md:p-16 lg:p-20 flex flex-col justify-center relative overflow-hidden">

                    {/* Background decoration */}
                    <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-[#196455]/20 blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/2"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-[#0D4535]/40 blur-3xl pointer-events-none translate-y-1/2 -translate-x-1/4"></div>
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMxOTY0NTUiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djZoNnYtNmgtNnptNiA2djZoNnYtNmgtNnptLTEyIDB2NmgtNnYtNmg2em02LTEydi02aDZ2Nmg2em0tNiAwdi02aDZ2Nmg2em0tMTIgMHYtNmg2djZoNnptMCAxMnYtNmgtNnY2aDZ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-40 pointer-events-none"></div>

                    <div className="w-full max-w-sm lg:max-w-md relative z-10 mx-auto md:mx-0 md:ml-4 lg:ml-8">

                        {/* Form Card */}
                        <div className="bg-[#0F2A21] border border-[#1C3D2E] rounded-3xl p-7 md:p-8 shadow-2xl">

                            {/* Header */}
                            <div className="mb-7">
                                <div className="inline-flex items-center gap-2 mb-4">
                                    <span className="w-5 h-px bg-[#4ECBA0]"></span>
                                    <span className="text-[#4ECBA0] text-xs font-semibold tracking-widest uppercase">Send a Message</span>
                                </div>
                                <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-2">
                                    Get in Touch
                                </h2>
                                <p className="text-[#8AB5A8] text-sm leading-relaxed">
                                    Fill in the details below and we&apos;ll get back to you within one business day.
                                </p>
                            </div>

                            {/* Form */}
                            <form className="space-y-5" onSubmit={handleSubmit}>

                                {/* Row: Name + Email */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-sm font-semibold text-white block">
                                            Full Name <span className="text-[#4ECBA0]">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Jane Cooper"
                                            value={formState.name}
                                            onChange={e => setFormState(p => ({ ...p, name: e.target.value }))}
                                            onFocus={() => setFocused('name')}
                                            onBlur={() => setFocused(null)}
                                            className={inputClass('name')}
                                            required
                                        />
                                    </div>

                                    <div className="space-y-1.5">
                                        <label className="text-sm font-semibold text-white block">
                                            Email <span className="text-[#4ECBA0]">*</span>
                                        </label>
                                        <input
                                            type="email"
                                            placeholder="jane@company.com"
                                            value={formState.email}
                                            onChange={e => setFormState(p => ({ ...p, email: e.target.value }))}
                                            onFocus={() => setFocused('email')}
                                            onBlur={() => setFocused(null)}
                                            className={inputClass('email')}
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Subject */}
                                <div className="space-y-1.5">
                                    <label className="text-sm font-semibold text-white block">
                                        Subject
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="What's this about?"
                                        value={formState.subject}
                                        onChange={e => setFormState(p => ({ ...p, subject: e.target.value }))}
                                        onFocus={() => setFocused('subject')}
                                        onBlur={() => setFocused(null)}
                                        className={inputClass('subject')}
                                    />
                                </div>

                                {/* Message */}
                                <div className="space-y-1.5">
                                    <label className="text-sm font-semibold text-white block">
                                        Message <span className="text-[#4ECBA0]">*</span>
                                    </label>
                                    <textarea
                                        placeholder="Tell us about your project or question..."
                                        rows={4}
                                        value={formState.message}
                                        onChange={e => setFormState(p => ({ ...p, message: e.target.value }))}
                                        onFocus={() => setFocused('message')}
                                        onBlur={() => setFocused(null)}
                                        className={`${inputClass('message')} resize-none`}
                                        required
                                    ></textarea>
                                </div>

                                {/* Submit */}
                                <div className="pt-1">
                                    {submitted ? (
                                        <div className="flex items-center gap-3 bg-[#196455]/20 border border-[#4ECBA0]/30 text-[#4ECBA0] rounded-xl px-5 py-3.5 text-sm font-semibold">
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                <polyline points="20 6 9 17 4 12"></polyline>
                                            </svg>
                                            Message sent! We'll reply within one business day.
                                        </div>
                                    ) : (
                                        <button
                                            type="submit"
                                            className="w-full bg-[#196455] hover:bg-[#1A7262] active:scale-[0.98] text-white px-6 py-3.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2.5 transition-all duration-200 shadow-lg shadow-[#196455]/30 group"
                                        >
                                            <span>Send Message</span>
                                            <svg
                                                width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                                strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                                                className="transform group-hover:translate-x-0.5 transition-transform"
                                            >
                                                <line x1="22" y1="2" x2="11" y2="13"></line>
                                                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                                            </svg>
                                        </button>
                                    )}
                                </div>

                            </form>

                            {/* Privacy note */}
                            <p className="text-[#5D8578] text-xs text-center mt-5 leading-relaxed">
                                🔒 Your data is safe with us. We never share your information with third parties.
                            </p>
                        </div>
                    </div>
                </div>

            </section>

            <Footer />
        </main>
    );
}
