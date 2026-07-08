'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import LanguageSelector from '@/components/LanguageSelector';
import { getTranslations } from '@/lib/examples';

export default function ExamplesPageClient() {
  const [currentLang, setCurrentLang] = useState('en');
  const t = getTranslations(currentLang);

  const categories = [
    { key: 'ugc-ads', count: 241 },
    { key: 'ugc-product-demos', count: 182 },
    { key: 'explainer-videos', count: 9 },
    { key: 'talking-head-videos', count: 2 },
    { key: 'ugc-testimonials', count: 10 },
    { key: 'ugc-educational', count: 41 },
    { key: 'ugc-videos', count: 9 },
    { key: 'beauty-ugc-videos', count: 4 },
    { key: 'skincare-ugc', count: 1 }
  ];

  return (
    <main className="min-h-screen bg-zinc-950 text-white flex flex-col">
      <Navbar />

      {/* Language Selector */}
      <LanguageSelector currentLang={currentLang} onLanguageChange={setCurrentLang} />

      {/* Hero Features Banner */}
      <section className="w-full">
        <div className="mx-auto max-w-5xl overflow-x-auto px-6 py-3">
          <ul className="flex items-center gap-x-6 gap-y-2 text-xs whitespace-nowrap text-zinc-400">
            <li className="inline-flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-zap h-3.5 w-3.5 text-zinc-500"
                aria-hidden="true"
              >
                <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"></path>
              </svg>
              <span>{t.heroFeatures.generateIn2Minutes}</span>
              <span className="ml-4 hidden text-zinc-700 sm:inline" aria-hidden="true">·</span>
            </li>
            <li className="inline-flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-code-xml h-3.5 w-3.5 text-zinc-500"
                aria-hidden="true"
              >
                <path d="m18 16 4-4-4-4"></path>
                <path d="m6 8-4 4 4 4"></path>
                <path d="m14.5 4-5 16"></path>
              </svg>
              <span>{t.heroFeatures.exactPromptIncluded}</span>
              <span className="ml-4 hidden text-zinc-700 sm:inline" aria-hidden="true">·</span>
            </li>
            <li className="inline-flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-user-plus h-3.5 w-3.5 text-zinc-500"
                aria-hidden="true"
              >
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                <circle cx="9" cy="7" r="4"></circle>
                <line x1="19" x2="19" y1="8" y2="14"></line>
                <line x1="22" x2="16" y1="11" y2="11"></line>
              </svg>
              <span>{t.heroFeatures.trainCustomAiActors}</span>
              <span className="ml-4 hidden text-zinc-700 sm:inline" aria-hidden="true">·</span>
            </li>
            <li className="inline-flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-clapperboard h-3.5 w-3.5 text-zinc-500"
                aria-hidden="true"
              >
                <path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"></path>
                <path d="m6.2 5.3 3.1 3.9"></path>
                <path d="m12.4 3.4 3.1 4"></path>
                <path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"></path>
              </svg>
              <span>{t.heroFeatures.studioGradeVideo}</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Real Video Examples Hero section */}
      <section className="mx-auto w-full max-w-5xl px-6 pt-16 pb-8">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-start lg:gap-16">
          <h1 className="leading-tighter text-3xl font-semibold tracking-tighter text-white sm:text-4xl lg:text-5xl">
            <span>{t.hero.title}</span>
            <span className="font-serif font-medium italic blur-[0.33px"> {t.hero.realBrands}</span>
          </h1>
          <p className="max-w-md text-base leading-relaxed text-zinc-400 lg:mt-2">
            {t.hero.subtitle}
          </p>
        </div>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Link href="/login" className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-medium text-black transition-colors duration-150 hover:bg-zinc-200 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 focus-visible:outline-none">
            {t.hero.startCreating}
          </Link>
          <a className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 bg-transparent px-5 text-sm font-medium text-white transition-colors duration-150 hover:border-white/30 hover:bg-white/[0.04] focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 focus-visible:outline-none" href="#categories">
            {t.hero.browseExamples}
          </a>
        </div>
        <dl className="mt-10 grid max-w-2xl grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-4">
          <div>
            <dt className="text-2xl font-semibold tracking-tight text-white tabular-nums">499</dt>
            <dd className="mt-0.5 text-xs leading-snug text-zinc-500">{t.hero.stats.examplesPublished}</dd>
          </div>
          <div>
            <dt className="text-2xl font-semibold tracking-tight text-white tabular-nums">9</dt>
            <dd className="mt-0.5 text-xs leading-snug text-zinc-500">{t.hero.stats.formatsCovered}</dd>
          </div>
          <div>
            <dt className="text-2xl font-semibold tracking-tight text-white tabular-nums">14</dt>
            <dd className="mt-0.5 text-xs leading-snug text-zinc-500">{t.hero.stats.industriesCovered}</dd>
          </div>
          <div>
            <dt className="text-2xl font-semibold tracking-tight text-white tabular-nums">6</dt>
            <dd className="mt-0.5 text-xs leading-snug text-zinc-500">{t.hero.stats.socialPlatforms}</dd>
          </div>
        </dl>
      </section>

      {/* Subcategory Links banner */}
      <section className="mt-12 w-full border-y border-white/10">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-6 px-6 py-3">
          <ul className="flex flex-1 items-center gap-x-6 gap-y-1 overflow-x-auto text-sm whitespace-nowrap">
            {categories.map(cat => (
              <li key={cat.key}>
                <Link className="inline-flex items-baseline gap-1.5 text-zinc-300 transition-colors hover:text-white focus-visible:text-white focus-visible:outline-none" href={`/examples/${cat.key}`}>
                  <span>{t.categories[cat.key].title}</span>
                  <span className="text-xs text-zinc-600 tabular-nums">{cat.count}</span>
                </Link>
              </li>
            ))}
          </ul>
          <a className="group inline-flex items-center gap-1 text-xs font-medium whitespace-nowrap text-zinc-400 transition-colors hover:text-white focus-visible:text-white focus-visible:outline-none" href="#categories">
            {t.seeAll}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-arrow-right h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            >
              <path d="M5 12h14"></path>
              <path d="m12 5 7 7-7 7"></path>
            </svg>
          </a>
        </div>
      </section>

      {/* Platforms Grid */}
      <section className="mx-auto w-full max-w-5xl px-6 pt-12 pb-16">
        <p className="mb-5 text-xs text-zinc-500">{t.platforms.title}</p>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
          <div className="group relative overflow-hidden rounded-xl border border-white/10 p-4 transition-colors duration-200 hover:border-white/20 bg-gradient-to-br from-[#25F4EE]/15 via-zinc-900 to-[#FE2C55]/15">
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 flex-shrink-0 text-white">
              <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"></path>
            </svg>
            <p className="mt-3 text-sm font-medium text-white">TikTok</p>
          </div>
          <div className="group relative overflow-hidden rounded-xl border border-white/10 p-4 transition-colors duration-200 hover:border-white/20 bg-gradient-to-br from-[#F58529]/20 via-[#DD2A7B]/20 to-[#8134AF]/20">
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 flex-shrink-0 text-white">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"></path>
            </svg>
            <p className="mt-3 text-sm font-medium text-white">Instagram</p>
          </div>
          <div className="group relative overflow-hidden rounded-xl border border-white/10 p-4 transition-colors duration-200 hover:border-white/20 bg-gradient-to-br from-[#FF0000]/20 via-zinc-900 to-zinc-950">
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 flex-shrink-0 text-[#FF3A3A]">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"></path>
            </svg>
            <p className="mt-3 text-sm font-medium text-white">YouTube</p>
          </div>
          <div className="group relative overflow-hidden rounded-xl border border-white/10 p-4 transition-colors duration-200 hover:border-white/20 bg-gradient-to-br from-[#0A66C2]/25 via-zinc-900 to-zinc-950">
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 flex-shrink-0 text-[#4AA1E6]">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.062 2.062 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"></path>
            </svg>
            <p className="mt-3 text-sm font-medium text-white">LinkedIn</p>
          </div>
          <div className="group relative overflow-hidden rounded-xl border border-white/10 p-4 transition-colors duration-200 hover:border-white/20 bg-gradient-to-br from-white/10 via-zinc-900 to-zinc-950">
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 flex-shrink-0 text-white">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path>
            </svg>
            <p className="mt-3 text-sm font-medium text-white">X</p>
          </div>
          <div className="group relative overflow-hidden rounded-xl border border-white/10 p-4 transition-colors duration-200 hover:border-white/20 bg-gradient-to-br from-[#1877F2]/20 via-zinc-900 to-zinc-950">
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 flex-shrink-0 text-[#4FA1FF]">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path>
            </svg>
            <p className="mt-3 text-sm font-medium text-white">Facebook</p>
          </div>
        </div>
      </section>

      {/* Video Examples Category Cards (Static Images only) */}
      <section id="categories" className="mx-auto w-full max-w-6xl border-t border-white/5 px-6 pt-24 pb-32" aria-label="Video example categories">
        <div className="grid gap-4 md:grid-cols-2">
          {/* UGC Video Ads Card */}
          <div id="ugc-ads" className="group block rounded-lg bg-zinc-900 p-5 transition-colors duration-150 hover:bg-zinc-800/70">
            <div className="mb-5 grid grid-cols-4 gap-1.5">
              {[1,2,3,4].map(i => (
                <div key={i} className="overflow-hidden rounded-sm bg-zinc-800">
                  <div className="relative overflow-hidden bg-black aspect-[9/16] h-full w-full">
                    <img
                      src={`https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/ugc-ads/ugc-creator-explains-${i === 1 ? 'social-selling-service' : i === 2 ? 'ai-business-efficiency' : i === 3 ? 'market-intelligence-gulf-capital' : 'customer-growth-strategy'}-thumb.webp`}
                      alt={`UGC Video Ad example ${i}`}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <Link href="/examples/ugc-ads" className="hover:underline flex items-center gap-1">
                <h3 className="text-lg font-semibold tracking-tight text-white">{t.categories['ugc-ads'].title} →</h3>
              </Link>
              <span className="text-sm text-zinc-500 tabular-nums">241</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400 font-normal">
              {t.categories['ugc-ads'].desc}
            </p>
          </div>

          {/* UGC Product Demos Card */}
          <div id="ugc-product-demos" className="group block rounded-lg bg-zinc-900 p-5 transition-colors duration-150 hover:bg-zinc-800/70">
            <div className="mb-5 grid grid-cols-4 gap-1.5">
              {[1,2,3,4].map(i => (
                <div key={i} className="overflow-hidden rounded-sm bg-zinc-800">
                  <div className="relative overflow-hidden bg-black aspect-[9/16] h-full w-full">
                    <img
                      src={`https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/ugc-product-demos/ugc-creator-${i === 1 ? 'beauty-product-demo-bathroom' : i === 2 ? 'explains-website-development-benefits' : i === 3 ? 'anatomical-mens-underwear-demo' : 'simulated-surf-experience-events'}-thumb.webp`}
                      alt={`UGC Product Demo example ${i}`}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <Link href="/examples/ugc-product-demos" className="hover:underline flex items-center gap-1">
                <h3 className="text-lg font-semibold tracking-tight text-white">{t.categories['ugc-product-demos'].title} →</h3>
              </Link>
              <span className="text-sm text-zinc-500 tabular-nums">182</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400 font-normal">
              {t.categories['ugc-product-demos'].desc}
            </p>
          </div>

          {/* Explainer Videos Card */}
          <div id="explainer-videos" className="group block rounded-lg bg-zinc-900 p-5 transition-colors duration-150 hover:bg-zinc-800/70">
            <div className="mb-5 grid grid-cols-4 gap-1.5">
              {[1,2,3,4].map(i => (
                <div key={i} className="overflow-hidden rounded-sm bg-zinc-800">
                  <div className="relative overflow-hidden bg-black aspect-[9/16] h-full w-full">
                    <img
                      src={`https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/explainer-videos/${i === 1 ? 'explainer-instructor-teaches-kids-education' : i === 2 ? 'hr-solutions-explainer-video-professional-services' : i === 3 ? 'ugc-creator-explains-custom-software-solutions' : 'real-estate-credit-insurance-explainer'}-thumb.webp`}
                      alt={`Explainer Video example ${i}`}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <Link href="/examples/explainer-videos" className="hover:underline flex items-center gap-1">
                <h3 className="text-lg font-semibold tracking-tight text-white">{t.categories['explainer-videos'].title} →</h3>
              </Link>
              <span className="text-sm text-zinc-500 tabular-nums">9</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400 font-normal">
              {t.categories['explainer-videos'].desc}
            </p>
          </div>

          {/* Talking Head Videos Card */}
          <div id="talking-head-videos" className="group block rounded-lg bg-zinc-900 p-5 transition-colors duration-150 hover:bg-zinc-800/70">
            <div className="mb-5 grid grid-cols-4 gap-1.5">
              {[1,2].map(i => (
                <div key={i} className="overflow-hidden rounded-sm bg-zinc-800">
                  <div className="relative overflow-hidden bg-black aspect-[9/16] h-full w-full">
                    <img
                      src={`https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/talking-head-videos/${i === 1 ? 'ugc-creator-political-satire-comedy-youtube' : 'talking-head-coach-explains-medical-science'}-thumb.webp`}
                      alt={`Talking Head Video example ${i}`}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <Link href="/examples/talking-head-videos" className="hover:underline flex items-center gap-1">
                <h3 className="text-lg font-semibold tracking-tight text-white">{t.categories['talking-head-videos'].title} →</h3>
              </Link>
              <span className="text-sm text-zinc-500 tabular-nums">2</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400 font-normal">
              {t.categories['talking-head-videos'].desc}
            </p>
          </div>

          {/* UGC Testimonials Card */}
          <div id="ugc-testimonials" className="group block rounded-lg bg-zinc-900 p-5 transition-colors duration-150 hover:bg-zinc-800/70">
            <div className="mb-5 grid grid-cols-4 gap-1.5">
              {[1,2,3,4].map(i => (
                <div key={i} className="overflow-hidden rounded-sm bg-zinc-800">
                  <div className="relative overflow-hidden bg-black aspect-[9/16] h-full w-full">
                    <img
                      src={`https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/ugc-testimonials/ugc-creator-${i === 1 ? 'student-tutoring-uae-exams' : i === 2 ? 'mental-health-addiction-recovery-support' : i === 3 ? 'bedding-testimonial-sleep-well' : 'testimonial-recovery-support-park-bench'}-thumb.webp`}
                      alt={`UGC Testimonial example ${i}`}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <Link href="/examples/ugc-testimonials" className="hover:underline flex items-center gap-1">
                <h3 className="text-lg font-semibold tracking-tight text-white">{t.categories['ugc-testimonials'].title} →</h3>
              </Link>
              <span className="text-sm text-zinc-500 tabular-nums">10</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400 font-normal">
              {t.categories['ugc-testimonials'].desc}
            </p>
          </div>

          {/* UGC Educational Videos Card */}
          <div id="ugc-educational" className="group block rounded-lg bg-zinc-900 p-5 transition-colors duration-150 hover:bg-zinc-800/70">
            <div className="mb-5 grid grid-cols-4 gap-1.5">
              {[1,2,3,4].map(i => (
                <div key={i} className="overflow-hidden rounded-sm bg-zinc-800">
                  <div className="relative overflow-hidden bg-black aspect-[9/16] h-full w-full">
                    <img
                      src={`https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/ugc-educational/${i === 1 ? 'ugc-creator-medical-board-exam-prep-tips' : i === 2 ? 'explainer-instructor-business-viability-reports' : i === 3 ? 'ugc-creator-environmental-stewardship-tiktok-es' : 'ugc-creator-explains-womens-health-services'}-thumb.webp`}
                      alt={`UGC Educational Video example ${i}`}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <Link href="/examples/ugc-educational" className="hover:underline flex items-center gap-1">
                <h3 className="text-lg font-semibold tracking-tight text-white">{t.categories['ugc-educational'].title} →</h3>
              </Link>
              <span className="text-sm text-zinc-500 tabular-nums">41</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400 font-normal">
              {t.categories['ugc-educational'].desc}
            </p>
          </div>

          {/* UGC Videos Card */}
          <div id="ugc-videos" className="group block rounded-lg bg-zinc-900 p-5 transition-colors duration-150 hover:bg-zinc-800/70">
            <div className="mb-5 grid grid-cols-4 gap-1.5">
              {[1,2,3,4].map(i => (
                <div key={i} className="overflow-hidden rounded-sm bg-zinc-800">
                  <div className="relative overflow-hidden bg-black aspect-[9/16] h-full w-full">
                    <img
                      src={`https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/ugc-videos/ugc-creator-${i === 1 ? 'announces-animated-youtube-series' : i === 2 ? 'introduces-content-on-tiktok' : i === 3 ? 'spiritual-wisdom-outdoors' : 'gaming-controller-new-channel'}-thumb.webp`}
                      alt={`UGC Video example ${i}`}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <Link href="/examples/ugc-videos" className="hover:underline flex items-center gap-1">
                <h3 className="text-lg font-semibold tracking-tight text-white">{t.categories['ugc-videos'].title} →</h3>
              </Link>
              <span className="text-sm text-zinc-500 tabular-nums">9</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400 font-normal">
              {t.categories['ugc-videos'].desc}
            </p>
          </div>

          {/* Beauty UGC Videos Card */}
          <div id="beauty-ugc-videos" className="group block rounded-lg bg-zinc-900 p-5 transition-colors duration-150 hover:bg-zinc-800/70">
            <div className="mb-5 grid grid-cols-4 gap-1.5">
              {[1,2,3,4].map(i => (
                <div key={i} className="overflow-hidden rounded-sm bg-zinc-800">
                  <div className="relative overflow-hidden bg-black aspect-[9/16] h-full w-full">
                    <img
                      src={`https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/beauty-ugc-videos/ugc-creator-${i === 1 ? 'waterproof-beauty-kit-demo' : i === 2 ? 'hair-care-product-demo-bathroom' : i === 3 ? 'korean-cleansing-balm-review' : 'natural-skincare-testimonial'}-thumb.webp`}
                      alt={`Beauty UGC Video example ${i}`}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <Link href="/examples/beauty-ugc-videos" className="hover:underline flex items-center gap-1">
                <h3 className="text-lg font-semibold tracking-tight text-white">{t.categories['beauty-ugc-videos'].title} →</h3>
              </Link>
              <span className="text-sm text-zinc-500 tabular-nums">4</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400 font-normal">
              {t.categories['beauty-ugc-videos'].desc}
            </p>
          </div>

          {/* Skincare UGC Videos Card */}
          <div id="skincare-ugc" className="group block rounded-lg bg-zinc-900 p-5 transition-colors duration-150 hover:bg-zinc-800/70">
            <div className="mb-5 grid grid-cols-4 gap-1.5 font-sans">
              <div className="overflow-hidden rounded-sm bg-zinc-800">
                <div className="relative overflow-hidden bg-black aspect-[9/16] h-full w-full">
                  <img
                    src="https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/skincare-ugc/ugc-creator-skincare-serum-review-thumb.webp"
                    alt="Skincare UGC Video example"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <Link href="/examples/skincare-ugc" className="hover:underline flex items-center gap-1">
                <h3 className="text-lg font-semibold tracking-tight text-white">{t.categories['skincare-ugc'].title} →</h3>
              </Link>
              <span className="text-sm text-zinc-500 tabular-nums">1</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400 font-normal">
              {t.categories['skincare-ugc'].desc}
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
