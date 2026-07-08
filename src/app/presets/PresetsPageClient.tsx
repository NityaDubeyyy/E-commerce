'use client';
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from './page.module.css';
import Link from 'next/link';

const categories = [
  'All',
  'Business',
  'Branding',
  'Marketing',
  'Social Media',
  'Banners & Covers',
  'Stationery',
  'Personal'
];

const presets = [
  {
    slug: 'christmas',
    title: 'Christmas',
    desc: 'Create realistic Christmas AI images in seconds. Generate festive family photos, cozy holiday scenes, and social-ready seasonal visuals with one ready-made preset.',
    img: 'https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/1130d0a8-88cc-4c93-4ab5-9ec95c1bb500/fit=cover,gravity=top,w=256,h=256',
    bg: 'radial-gradient(at 0 0,#895e4d,#00000000 50%),radial-gradient(at 100% 0,#795751,#00000000 50%),radial-gradient(at 0 100%,#613f31,#00000000 50%),radial-gradient(at 100% 100%,#451a1e,#00000000 50%)',
    categories: ['Social Media', 'Stationery', 'Personal'],
  },
  {
    slug: 'professional',
    title: 'Professional',
    desc: 'Create polished professional AI photos for LinkedIn, resumes, team pages, and personal branding with a clean studio-style preset.',
    img: 'https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/3a122d51-ce3d-4562-c3ef-c227e174d200/fit=cover,gravity=top,w=256,h=256',
    bg: 'radial-gradient(at 0 0,#78b4e7,#00000000 50%),radial-gradient(at 100% 0,#95bcd8,#00000000 50%),radial-gradient(at 0 100%,#7994b5,#00000000 50%),radial-gradient(at 100% 100%,#586967,#00000000 50%)',
    categories: ['Business', 'Branding', 'Marketing', 'Personal'],
  },
  {
    slug: 'rl_christmas',
    title: 'Vintage Christmas',
    desc: 'Capture the warmth of the holidays with AI-generated portraits inspired by the Ralph Lauren Christmas aesthetic — rich tartans, soft candlelight, and old-money charm.',
    img: 'https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/35ddb604-001f-4f4e-43a7-b885c650fb00/fit=cover,gravity=top,w=256,h=256',
    bg: 'radial-gradient(at 0 0,#453313,#00000000 50%),radial-gradient(at 100% 0,#725d3f,#00000000 50%),radial-gradient(at 0 100%,#4c4e3d,#00000000 50%),radial-gradient(at 100% 100%,#413a34,#00000000 50%)',
    categories: ['Social Media', 'Personal'],
  },
  {
    slug: 'snowy_winter',
    title: 'Snow Trend',
    desc: 'Create Snow AI photos and cozy winter AI images in minutes. This preset is built for seasonal content, profile photos, and cold-weather visual trends.',
    img: 'https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/139e172f-755b-4a34-9195-2d5a0ed25400/fit=cover,gravity=top,w=256,h=256',
    bg: 'radial-gradient(at 0 0,#96a8b2,#00000000 50%),radial-gradient(at 100% 0,#96abb2,#00000000 50%),radial-gradient(at 0 100%,#a9bcc0,#00000000 50%),radial-gradient(at 100% 100%,#899192,#00000000 50%)',
    categories: ['Social Media', 'Personal'],
  },
  {
    slug: 'giftcard',
    title: 'Giftcard',
    desc: 'Create personalized AI gift card images for birthdays, anniversaries, holidays, and special moments. Turn a simple idea into a polished visual that feels custom and shareable.',
    img: 'https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/74ceb696-e573-41c8-4330-fb1b55aa5800/fit=cover,gravity=top,w=256,h=256',
    bg: 'radial-gradient(at 0 0,#6b5c48,#00000000 50%),radial-gradient(at 100% 0,#887a6f,#00000000 50%),radial-gradient(at 0 100%,#6f4b3b,#00000000 50%),radial-gradient(at 100% 100%,#915851,#00000000 50%)',
    categories: ['Branding', 'Marketing', 'Stationery', 'Personal'],
  },
  {
    slug: 'met_gala',
    title: 'Met Gala',
    desc: 'Create glamorous Met Gala AI images with couture styling, red-carpet energy, paparazzi lighting, and fashion-editorial drama.',
    img: 'https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/b808d81b-ad76-4ba9-6196-60f9334d8600/fit=cover,gravity=top,w=256,h=256',
    bg: 'radial-gradient(at 0 0,#763e15,#00000000 50%),radial-gradient(at 100% 0,#996e5a,#00000000 50%),radial-gradient(at 0 100%,#ab806c,#00000000 50%),radial-gradient(at 100% 100%,#bc8a7e,#00000000 50%)',
    categories: ['Branding', 'Social Media', 'Personal'],
  },
  {
    slug: 'cannes',
    title: 'Cannes',
    desc: 'Create Cannes AI images with red carpet glamour, French Riviera elegance, film festival styling, paparazzi flashes, and luxury editorial portraits.',
    img: 'https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/715193ef-cad6-4982-5e98-7977bfc14400/fit=cover,gravity=top,w=256,h=256',
    bg: 'radial-gradient(at 0 0,#feffff,#00000000 50%),radial-gradient(at 100% 0,#bdcad2,#00000000 50%),radial-gradient(at 0 100%,#959fb2,#00000000 50%),radial-gradient(at 100% 100%,#515256,#00000000 50%)',
    categories: ['Branding', 'Social Media', 'Personal'],
  },
  {
    slug: 'nightlife',
    title: 'Nightlife',
    desc: 'Create nightlife AI images with neon lighting, party energy, rooftop scenes, club visuals, and late-night fashion styling.',
    img: 'https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/a6434959-3ebe-4d9c-1f36-d731f6f12700/fit=cover,gravity=top,w=256,h=256',
    bg: 'radial-gradient(at 0 0,#8b85b8,#00000000 50%),radial-gradient(at 100% 0,#93618d,#00000000 50%),radial-gradient(at 0 100%,#5a4848,#00000000 50%),radial-gradient(at 100% 100%,#502a14,#00000000 50%)',
    categories: ['Social Media', 'Personal'],
  },
  {
    slug: 'newyear',
    title: 'New Year',
    desc: 'Create New Year AI images that feel festive and polished, from celebration cards to countdown scenes and party-night visuals.',
    img: 'https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/36ba7d91-6a86-4d3e-6075-41c10450fd00/fit=cover,gravity=top,w=256,h=256',
    bg: 'radial-gradient(at 0 0,#676068,#00000000 50%),radial-gradient(at 100% 0,#674939,#00000000 50%),radial-gradient(at 0 100%,#665753,#00000000 50%),radial-gradient(at 100% 100%,#754e3e,#00000000 50%)',
    categories: ['Marketing', 'Social Media', 'Stationery', 'Personal'],
  },
  {
    slug: 'rich',
    title: 'Rich Lifestyle',
    desc: 'Create luxury lifestyle AI images with mansions, designer looks, private travel, and aspirational editorial-style scenes.',
    img: 'https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/1bf1f3a9-4e99-4376-26a9-aa19f1684000/fit=cover,gravity=top,w=256,h=256',
    bg: 'radial-gradient(at 0 0,#5e3900,#00000000 50%),radial-gradient(at 100% 0,#96795a,#00000000 50%),radial-gradient(at 0 100%,#874d0a,#00000000 50%),radial-gradient(at 100% 100%,#885326,#00000000 50%)',
    categories: ['Business', 'Social Media', 'Personal'],
  },
  {
    slug: 'bikini',
    title: 'Bikini',
    desc: 'Free AI bikini generator for virtual try-on. Upload your photo and see yourself in different swimwear styles instantly. No real photoshoot needed.',
    img: 'https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/3f4693b7-4f41-4dde-a0a6-ef9b4491f600/fit=cover,gravity=top,w=256,h=256',
    bg: 'radial-gradient(at 0 0,#a9ab8f,#00000000 50%),radial-gradient(at 100% 0,#777a52,#00000000 50%),radial-gradient(at 0 100%,#cbd6cd,#00000000 50%),radial-gradient(at 100% 100%,#96a19a,#00000000 50%)',
    categories: ['Social Media', 'Personal'],
  },
  {
    slug: 'beach',
    title: 'Swimsuit',
    desc: 'Create swimsuit AI images with tropical beaches, resort scenes, summer styling, and swimwear-focused visual concepts.',
    img: 'https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/cb9c479a-77f3-4358-4ffd-b3039015d400/fit=cover,gravity=top,w=256,h=256',
    bg: 'radial-gradient(at 0 0,#a6cec9,#00000000 50%),radial-gradient(at 100% 0,#9bcfce,#00000000 50%),radial-gradient(at 0 100%,#d9d2b1,#00000000 50%),radial-gradient(at 100% 100%,#aea893,#00000000 50%)',
    categories: ['Social Media', 'Personal'],
  },
  {
    slug: 'gta6',
    title: 'GTA VI: High Tide',
    desc: 'Rev up the chaos! Craft intense, high-octane scenes straight out of Vice City — neon-lit chases, speedboats slicing through waves, and explosive action under the Miami sun.',
    img: 'https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/49668a67-261a-4cea-ea9f-053463f9bf00/fit=cover,gravity=top,w=256,h=256',
    bg: 'radial-gradient(at 0 0,#fefbe2,#00000000 50%),radial-gradient(at 100% 0,#a7c0c3,#00000000 50%),radial-gradient(at 0 100%,#c8bdb3,#00000000 50%),radial-gradient(at 100% 100%,#9a8490,#00000000 50%)',
    categories: ['Marketing', 'Social Media', 'Banners & Covers', 'Personal'],
  },
  {
    slug: 'anime',
    title: 'Anime',
    desc: 'Transform your photos into vibrant anime-style portraits with cinematic lighting, expressive eyes, and bold illustration aesthetics.',
    img: 'https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/3a122d51-ce3d-4562-c3ef-c227e174d200/fit=cover,gravity=top,w=256,h=256',
    bg: 'radial-gradient(at 0 0,#6a4fa3,#00000000 50%),radial-gradient(at 100% 0,#a04fd1,#00000000 50%),radial-gradient(at 0 100%,#3a2b78,#00000000 50%),radial-gradient(at 100% 100%,#5c1e8a,#00000000 50%)',
    categories: ['Social Media', 'Personal'],
  },
  {
    slug: 'cyberpunk',
    title: 'Cyberpunk',
    desc: 'Generate dystopian cyberpunk visuals with neon cityscapes, glitch effects, futuristic fashion, and rain-soaked ultra-violet street scenes.',
    img: 'https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/1130d0a8-88cc-4c93-4ab5-9ec95c1bb500/fit=cover,gravity=top,w=256,h=256',
    bg: 'radial-gradient(at 0 0,#0d1b4b,#00000000 50%),radial-gradient(at 100% 0,#2d0a5e,#00000000 50%),radial-gradient(at 0 100%,#0a2e4a,#00000000 50%),radial-gradient(at 100% 100%,#001a3d,#00000000 50%)',
    categories: ['Marketing', 'Social Media', 'Banners & Covers', 'Personal'],
  },
  {
    slug: 'fantasy',
    title: 'Fantasy Portrait',
    desc: 'Craft magical fantasy portraits with ethereal lighting, enchanted forests, mythical armor, and otherworldly atmospheric effects.',
    img: 'https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/b808d81b-ad76-4ba9-6196-60f9334d8600/fit=cover,gravity=top,w=256,h=256',
    bg: 'radial-gradient(at 0 0,#2a5c3a,#00000000 50%),radial-gradient(at 100% 0,#4a8b5e,#00000000 50%),radial-gradient(at 0 100%,#1a3d2b,#00000000 50%),radial-gradient(at 100% 100%,#0d2619,#00000000 50%)',
    categories: ['Social Media', 'Personal'],
  },
];

export default function PresetsPageClient() {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filteredPresets = activeCategory === 'All'
    ? presets
    : presets.filter((preset) => preset.categories.includes(activeCategory));

  return (
    <main className={styles.main}>
      <Navbar />

      {/* Hero Header */}
      <section className={styles.hero}>
        <div className={styles.heroBadge}>AI Presets Gallery</div>
        <h1 className={styles.heroTitle}>
          Create Perfect Scenes with{' '}
          <span className={styles.heroHighlight}>100+ AI Themes &amp; Presets</span>
        </h1>
        <p className={styles.heroSubtitle}>
          Explore ready-made AI presets for professional photos, creator content, product visuals,
          fantasy portraits, and branded images. Start with a style, then customize the result.
        </p>
      </section>

      {/* Presets Grid */}
      <section className={styles.gridSection}>
        {/* Category Tabs */}
        <div className={styles.tabsWrapper}>
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`${styles.tabBtn} ${isActive ? styles.activeTab : ''}`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className={styles.grid}>
          {filteredPresets.map((preset) => (
            <Link href={`/presets/${preset.slug}`} key={preset.slug} className={styles.card}>
              <div className={styles.imageWrapper} style={{ background: preset.bg }}>
                <img
                  src={preset.img}
                  alt={preset.title}
                  className={styles.cardImage}
                  loading="lazy"
                  width={256}
                  height={256}
                />
                <div className={styles.hoverOverlay}>
                  <button className={styles.tryBtn}>
                    Try this Preset
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </button>
                </div>
              </div>
              <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>{preset.title}</h3>
                <p className={styles.cardDesc}>{preset.desc}</p>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className={styles.bottomCta}>
          <p className={styles.bottomCtaText}>
            Don&apos;t see your style? We add new presets every week.
          </p>
          <button className={styles.bottomCtaBtn}>
            Request a Preset
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17L17 7" /><path d="M7 7h10v10" />
            </svg>
          </button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
