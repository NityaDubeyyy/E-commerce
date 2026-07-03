'use client';

import { useState, use } from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from './page.module.css';

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────
interface FAQItem {
  q: string;
  a: string;
}

interface MoodItem {
  label: string;
  img: string;
  href: string;
}

interface FeatureSection {
  kicker: string;
  title: string;
  body: string;
  bullets: string[];
  images: { src: string; alt: string; href: string }[];
  reverse?: boolean;
}

interface PresetData {
  slug: string;
  presetLabel: string;
  heroTitle: string;
  heroTitleHighlight: string;
  heroBody: string;
  heroSubBody: string;
  heroImages: { src: string; alt: string }[];
  moodSectionTitle: string;
  moodSectionSubtitle: string;
  moods: MoodItem[];
  bannerTitle: string;
  bannerBody: string;
  features: FeatureSection[];
  faqs: FAQItem[];
  ctaTitle: string;
  ctaBody: string;
}

// ─────────────────────────────────────────────
// Data
// ─────────────────────────────────────────────
const PRESET_DATA: Record<string, PresetData> = {
  christmas: {
    slug: 'christmas',
    presetLabel: 'RisePiks Preset',
    heroTitle: 'Christmas',
    heroTitleHighlight: 'AI Image Generator',
    heroBody:
      'Create Christmas AI photos, festive family visuals, and social-ready holiday content in seconds with a preset built for warm seasonal scenes.',
    heroSubBody:
      'Upload a photo for a personalized transformation, or start from a prompt when you need a fresh concept in this visual style.',
    heroImages: [
      {
        src: 'https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/1130d0a8-88cc-4c93-4ab5-9ec95c1bb500/w=500',
        alt: 'Christmas AI image example 1',
      },
      {
        src: 'https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/2cc22f70-3a91-451b-e61b-cd9e659db200/fit=contain,w=420,h=525',
        alt: 'Christmas AI image example 2',
      },
      {
        src: 'https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/cafca2aa-2b85-4ef1-a6d9-03f17efb2400/fit=contain,w=420,h=525',
        alt: 'Christmas AI image example 3',
      },
    ],
    moodSectionTitle: 'Capture Every Christmas Mood',
    moodSectionSubtitle:
      'Explore Christmas AI photos across cozy home scenes, festive portraits, and holiday storytelling moments. These styles show how RisePiks turns everyday photos into polished seasonal visuals.',
    moods: [
      {
        label: 'Preparations',
        img: 'https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/a1ea3bd5-2be0-4965-3464-f10cb371fd00/w=440',
        href: '#',
      },
      {
        label: 'Christmas Eve',
        img: 'https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/ad24221b-e5c3-4ad0-d191-65b0a29d9800/w=440',
        href: '#',
      },
      {
        label: 'Morning Magic',
        img: 'https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/1749c1c7-288a-45a9-707c-b7df168ff700/w=440',
        href: '#',
      },
      {
        label: 'Festivities & Relaxation',
        img: 'https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/7b95c73e-32c2-405a-602a-b379b6c04300/w=440',
        href: '#',
      },
      {
        label: 'Unwinding',
        img: 'https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/fd04ca54-cbf2-4740-9726-226ff9c0cd00/w=440',
        href: '#',
      },
    ],
    bannerTitle: 'Start Exploring Christmas AI Photos',
    bannerBody:
      'Join thousands of creators using RisePiks to craft festive visuals, profile photos, and holiday cards — all from a single selfie.',
    features: [
      {
        kicker: 'A Shot With Your Loved Ones',
        title: 'Christmas AI Portraits You\'ll Actually Love',
        body: 'Start with simple selfies and let the AI Christmas Photo Generator build the perfect holiday scene around you. RisePiks turns your pictures into warm, realistic Christmas portraits with everyone looking their best — no studio booking required.',
        bullets: [
          'Works with family group shots, couple photos, or best-friend selfies',
          'Classic living-room vibe with a Christmas tree, lights and presents',
          'Natural portrait lighting that feels like a professional photoshoot',
          'Ideal for holiday cards, Christmas profile photos and framed prints',
        ],
        images: [
          { src: 'https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/5ee7c18f-6f20-4826-8772-ace966586300/w=500', alt: 'Christmas AI portrait 1', href: '#' },
          { src: 'https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/57b4be75-6303-4f79-62a9-c9aafc323400/w=500', alt: 'Christmas AI portrait 2', href: '#' },
          { src: 'https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/5e16e5aa-817c-4919-7dfe-0fab4d543e00/w=500', alt: 'Christmas AI portrait 3', href: '#' },
          { src: 'https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/e9330c3c-0dd7-487c-1d0c-7b015d897a00/w=500', alt: 'Christmas AI portrait 4', href: '#' },
        ],
        reverse: false,
      },
      {
        kicker: 'Be the Santa of Your Christmas',
        title: 'Your Christmas AI Generator Does It All',
        body: 'When you want something more playful than a standard portrait, RisePiks can turn your selfies into full AI Santa photos or other character looks. You stay in your regular clothes, the AI handles the costume, setting and styling.',
        bullets: [
          'AI Santa selfies or cheerful elf-at-the-workshop scenes',
          'Modern twists like city-street winter fashion or glam party looks',
          'Detailed outfits, makeup and accessories generated automatically',
          'Invitation cards — one of the most popular uses of the Christmas AI Photo Generator',
        ],
        images: [
          { src: 'https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/95df6e3a-5b83-487e-00f5-22c71e1caf00/w=500', alt: 'AI Santa photo 1', href: '#' },
          { src: 'https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/520a2a88-cab2-4965-77e9-e85d1c85be00/w=500', alt: 'AI Santa photo 2', href: '#' },
          { src: 'https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/bada0a4e-2501-4346-2f00-437d7150a600/w=500', alt: 'AI Santa photo 3', href: '#' },
          { src: 'https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/fedb9f76-a1a5-4771-1314-320c629d4000/w=500', alt: 'AI Santa photo 4', href: '#' },
        ],
        reverse: true,
      },
      {
        kicker: 'Social Media, Reels & TikTok',
        title: 'AI Christmas Looks for Social Media',
        body: 'If you\'re posting Reels, TikToks or stories, you need images that look great on a phone screen. RisePiks creates vertical, scroll-stopping AI Christmas photos that feel right at home in the AI winter photo trend everyone\'s sharing this season.',
        bullets: [
          'Cinematic AI Christmas shots with soft falling snow',
          'Street-style portraits amidst giant city Christmas trees and festive lights',
          'Clean close-up selfies with creamy bokeh and minimal clutter',
          'Sized for Instagram posts, Reel covers, TikTok thumbnails and YouTube banners',
        ],
        images: [
          { src: 'https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/aa0f8d53-b1d6-413c-ae41-ff53ae405500/w=500', alt: 'Social media Christmas AI 1', href: '#' },
          { src: 'https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/829618b4-4f9b-4f9b-ff59-d8d76a6bef00/w=500', alt: 'Social media Christmas AI 2', href: '#' },
          { src: 'https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/f91b9c14-0e7c-4d83-c1d3-303bf71aa400/w=500', alt: 'Social media Christmas AI 3', href: '#' },
          { src: 'https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/41b4d3f6-c98d-4315-5471-665bef0c7b00/w=500', alt: 'Social media Christmas AI 4', href: '#' },
        ],
        reverse: false,
      },
      {
        kicker: 'Create AI Gift Cards in a Few Clicks',
        title: 'Personalize Cards with Christmas AI',
        body: 'Once you have your AI Christmas photos, you can reuse them anywhere you\'d normally reach for stock photos. Turn them into Christmas card AI images and reuse the same art across invites, gifts and more.',
        bullets: [
          'Personalized images for printed cards or digital greetings',
          'Matching portraits for each family member',
          'Quality images suitable for photo books or Christmas merchandise',
          'Artwork that already feels like a finished gift card',
        ],
        images: [
          { src: 'https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/fb873dee-26b4-4cc2-f81b-0c5f6f201200/w=500', alt: 'Christmas gift card AI 1', href: '#' },
          { src: 'https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/dd936596-3d03-46e7-2e34-987453d6a400/w=500', alt: 'Christmas gift card AI 2', href: '#' },
          { src: 'https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/a052aeb3-d6f3-472f-df05-e4d9792a6300/w=500', alt: 'Christmas gift card AI 3', href: '#' },
          { src: 'https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/29d5035c-e27a-4ce3-93d6-172119776f00/w=500', alt: 'Christmas gift card AI 4', href: '#' },
        ],
        reverse: true,
      },
    ],
    faqs: [
      {
        q: 'How do I create my Christmas-themed photo using the AI Christmas photo generator?',
        a: 'Simply upload a selfie or group photo to RisePiks, select the Christmas preset, and the AI will transform your image into a festive scene. You can also start from a text prompt if you want a fully AI-generated concept without uploading a photo. Results are ready in seconds.',
      },
      {
        q: 'Do I need specialized skills to use the AI Christmas Photo Generator?',
        a: 'No skills needed. RisePiks is designed for anyone — just upload a photo, pick the Christmas preset, and the AI does the rest. There are no complicated settings, no Photoshop knowledge required, and no steep learning curve.',
      },
      {
        q: 'What kind of photos should I upload for the best results?',
        a: 'For the best output, upload clear, well-lit photos where faces are visible. Selfies, group photos, and portrait-style shots all work well. Avoid very low-resolution or heavily filtered images, as these can reduce the quality of the final result.',
      },
      {
        q: 'Can I make AI Santa photos or Santa selfies from normal pictures?',
        a: 'Yes! The Christmas preset includes Santa costume and elf styling options. Upload a normal selfie and RisePiks will dress you in Santa\'s iconic red suit, complete with the beard, hat, and festive backdrop — all while preserving your likeness.',
      },
      {
        q: 'Can I create AI Christmas photos for my family, kids or pets?',
        a: 'Absolutely. The Christmas AI Photo Generator works great for family portraits, group shots with kids, and even pet photos. You can generate cozy living-room scenes, snowy outdoor backdrops, or playful elf-workshop setups for the whole family.',
      },
      {
        q: 'How do I turn my AI Christmas photos into Christmas cards?',
        a: 'After generating your Christmas AI photo, you can download the high-resolution image and use it in any card-design tool (Canva, Photoshop, etc.) to add text and layout. RisePiks also offers a dedicated Giftcard preset that creates card-style compositions with text-friendly layouts.',
      },
      {
        q: 'How do I write a prompt for the AI Christmas photo generator?',
        a: 'Be specific about the scene, style and mood. For example: "A cozy living room on Christmas Eve, warm fireplace glowing, large decorated tree, soft bokeh lights, cinematic portrait of a woman in a red knit sweater." The more detail you provide about setting, lighting and clothing, the better the result.',
      },
    ],
    ctaTitle: 'Start Creating Christmas AI Photos Free',
    ctaBody:
      'Join thousands of users transforming their selfies into stunning holiday visuals. No design skills needed — just upload and generate.',
  },
};

// ─────────────────────────────────────────────
// FAQ Item Component
// ─────────────────────────────────────────────
function FAQItem({ item }: { item: FAQItem }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={styles.faqItem}>
      <button
        id={`faq-${item.q.slice(0, 20).replace(/\s/g, '-')}`}
        className={styles.faqTrigger}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        {item.q}
        <svg
          className={open ? styles.faqChevronOpen : styles.faqChevron}
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <div className={open ? styles.faqAnswerOpen : styles.faqAnswer}>
        <div className={styles.faqAnswerInner}>{item.a}</div>
      </div>
    </div>
  );
}

function ChristmasFAQItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div data-state={isOpen ? 'open' : 'closed'} data-orientation="vertical" className="last:border-b-0 border-b border-foreground/10 px-2">
      <h3 data-orientation="vertical" data-state={isOpen ? 'open' : 'closed'} className="flex">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          data-state={isOpen ? 'open' : 'closed'}
          className="focus-visible:border-ring focus-visible:ring-ring/50 flex flex-1 items-start justify-between gap-4 rounded-md py-4 text-sm font-medium transition-all outline-none hover:underline focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-180 text-left"
        >
          {question}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`lucide lucide-chevron-down pointer-events-none size-4 shrink-0 translate-y-0.5 text-muted-foreground transition-transform duration-200 ${
              isOpen ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      </h3>
      <div
        data-state={isOpen ? 'open' : 'closed'}
        role="region"
        className={`overflow-hidden text-sm transition-all duration-300 ${isOpen ? 'max-h-96 py-4' : 'max-h-0'}`}
      >
        <p className="text-foreground/80 leading-relaxed">{answer}</p>
      </div>
    </div>
  );
}

function ChristmasPresetPage() {
  const [openFaqs, setOpenFaqs] = useState<Record<number, boolean>>({});

  const toggleFaq = (index: number) => {
    setOpenFaqs((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const faqData = [
    {
      q: 'How do I create my Christmas-themed Photo using AI Christmas photo generator?',
      a: 'Simply upload a selfie or group photo to PhotoGPT, select the Christmas preset, and the AI will transform your image into a festive scene. You can also start from a text prompt if you want a fully AI-generated concept without uploading a photo. Results are ready in seconds.',
    },
    {
      q: 'Do I need specialized skills to use the AI Christmas Photo Generator?',
      a: 'No skills needed. PhotoGPT is designed for anyone — just upload a photo, pick the Christmas preset, and the AI does the rest. There are no complicated settings, no Photoshop knowledge required, and no steep learning curve.',
    },
    {
      q: 'What kind of photos should I upload for the best results?',
      a: 'For the best output, upload clear, well-lit photos where faces are visible. Selfies, group photos, and portrait-style shots all work well. Avoid very low-resolution or heavily filtered images, as these can reduce the quality of the final result.',
    },
    {
      q: 'Can I make AI Santa photos or Santa selfies from normal pictures?',
      a: 'Yes! The Christmas preset includes Santa costume and elf styling options. Upload a normal selfie and PhotoGPT will dress you in Santa\'s iconic red suit, complete with the beard, hat, and festive backdrop — all while preserving your likeness.',
    },
    {
      q: 'Can I create AI Christmas photos for my family, kids or pets?',
      a: 'Absolutely. The Christmas AI Photo Generator works great for family portraits, group shots with kids, and even pet photos. You can generate cozy living-room scenes, snowy outdoor backdrops, or playful elf-workshop setups for the whole family.',
    },
    {
      q: 'How do I turn my AI Christmas photos into AI Christmas card AI?',
      a: 'After generating your Christmas AI photo, you can download the high-resolution image and use it in any card-design tool (Canva, Photoshop, etc.) to add text and layout. PhotoGPT also offers a dedicated Giftcard preset that creates card-style compositions with text-friendly layouts.',
    },
    {
      q: 'How do I write a prompt for the AI Christmas photo generator?',
      a: 'Be specific about the style, setting, and mood. For example: "A cozy living room on Christmas Eve, warm fireplace glowing, large decorated tree, soft bokeh lights, cinematic portrait of a woman in a red knit sweater." The more detail you provide about setting, lighting, and clothing, the better the result.',
    },
  ];

  return (
    <div className="flex h-full w-full flex-col gap-16">
      {/* Hero Section */}
      <section className="relative mt-(--navbar-height) overflow-hidden py-8 md:py-12 xl:py-14">
        <div className="landing-shell grid gap-6 md:gap-8 lg:grid-cols-[0.86fr_1.14fr] lg:items-center">
          <div className="flex max-w-xl flex-col items-start gap-3 md:gap-4">
            <p className="landing-kicker">PhotoGPT preset</p>
            <h1 className="landing-title">
              <span className="flagship-text-gradient">Christmas</span> AI Image Generator
            </h1>
            <p className="landing-body">
              Create Christmas AI photos, festive family visuals, and social-ready holiday content in seconds with a preset built for warm seasonal scenes.
            </p>
            <p className="hidden max-w-xl text-sm leading-relaxed text-foreground/60 sm:block">
              Upload a photo when you want a personalized transformation, or start from a prompt when you need a fresh concept in this visual style.
            </p>
            <Link href="/dashboard/generate" className="landing-primary-cta group mt-2 max-w-full text-wrap no-underline hover:no-underline">
              Start Creating for Free
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-2 md:gap-3 lg:h-[min(560px,calc(100vh-var(--navbar-height)-5rem))] lg:min-h-[430px] lg:grid-cols-[1.15fr_0.85fr] lg:grid-rows-2">
            <div className="aspect-[4/5] overflow-hidden rounded-lg border border-foreground/10 bg-muted/20 lg:col-span-1 lg:row-span-2 lg:aspect-auto">
              <img
                alt="Christmas AI image example 1"
                className="h-full w-full object-cover object-top"
                width={420}
                height={525}
                loading="eager"
                fetchPriority="high"
                src="https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/1130d0a8-88cc-4c93-4ab5-9ec95c1bb500/w=500"
              />
            </div>
            <div className="aspect-[4/5] overflow-hidden rounded-lg border border-foreground/10 bg-muted/20 lg:aspect-auto">
              <img
                alt="Christmas AI image example 2"
                className="h-full w-full object-cover object-top"
                loading="lazy"
                fetchPriority="low"
                decoding="async"
                sizes="(min-width: 420px) 420px, 100vw"
                srcSet="https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/2cc22f70-3a91-451b-e61b-cd9e659db200/fit=contain,w=420,h=525 420w, https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/2cc22f70-3a91-451b-e61b-cd9e659db200/fit=contain,w=640,h=800 640w, https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/2cc22f70-3a91-451b-e61b-cd9e659db200/fit=contain,w=750,h=938 750w, https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/2cc22f70-3a91-451b-e61b-cd9e659db200/fit=contain,w=828,h=1035 828w, https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/2cc22f70-3a91-451b-e61b-cd9e659db200/fit=contain,w=840,h=1050 840w"
                src="https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/2cc22f70-3a91-451b-e61b-cd9e659db200/fit=contain,w=420,h=525"
                style={{
                  objectFit: 'cover',
                  backgroundImage: 'url("https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/2cc22f70-3a91-451b-e61b-cd9e659db200/fit=contain,w=24,h=30")',
                  backgroundSize: 'cover',
                  backgroundRepeat: 'no-repeat',
                  maxWidth: '420px',
                  maxHeight: '525px',
                  aspectRatio: '0.8 / 1',
                  width: '100%',
                }}
              />
            </div>
            <div className="aspect-[4/5] overflow-hidden rounded-lg border border-foreground/10 bg-muted/20 lg:aspect-auto">
              <img
                alt="Christmas AI image example 3"
                className="h-full w-full object-cover object-top"
                loading="lazy"
                fetchPriority="low"
                decoding="async"
                sizes="(min-width: 420px) 420px, 100vw"
                srcSet="https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/cafca2aa-2b85-4ef1-a6d9-03f17efb2400/fit=contain,w=420,h=525 420w, https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/cafca2aa-2b85-4ef1-a6d9-03f17efb2400/fit=contain,w=640,h=800 640w, https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/cafca2aa-2b85-4ef1-a6d9-03f17efb2400/fit=contain,w=750,h=938 750w, https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/cafca2aa-2b85-4ef1-a6d9-03f17efb2400/fit=contain,w=828,h=1035 828w, https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/cafca2aa-2b85-4ef1-a6d9-03f17efb2400/fit=contain,w=840,h=1050 840w"
                src="https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/cafca2aa-2b85-4ef1-a6d9-03f17efb2400/fit=contain,w=420,h=525"
                style={{
                  objectFit: 'cover',
                  backgroundImage: 'url("https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/cafca2aa-2b85-4ef1-a6d9-03f17efb2400/fit=contain,w=24,h=30")',
                  backgroundSize: 'cover',
                  backgroundRepeat: 'no-repeat',
                  maxWidth: '420px',
                  maxHeight: '525px',
                  aspectRatio: '0.8 / 1',
                  width: '100%',
                }}
              />
            </div>
            <div className="aspect-[4/5] overflow-hidden rounded-lg border border-foreground/10 bg-muted/20 lg:hidden">
              <img
                alt="Christmas AI image example 4"
                className="h-full w-full object-cover object-top"
                loading="lazy"
                fetchPriority="low"
                decoding="async"
                sizes="(min-width: 420px) 420px, 100vw"
                srcSet="https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/0f8fa84e-482e-42bb-c78b-2fa58c5d2100/fit=contain,w=420,h=525 420w, https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/0f8fa84e-482e-42bb-c78b-2fa58c5d2100/fit=contain,w=640,h=800 640w, https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/0f8fa84e-482e-42bb-c78b-2fa58c5d2100/fit=contain,w=750,h=938 750w, https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/0f8fa84e-482e-42bb-c78b-2fa58c5d2100/fit=contain,w=828,h=1035 828w, https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/0f8fa84e-482e-42bb-c78b-2fa58c5d2100/fit=contain,w=840,h=1050 840w"
                src="https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/0f8fa84e-482e-42bb-c78b-2fa58c5d2100/fit=contain,w=420,h=525"
                style={{
                  objectFit: 'cover',
                  backgroundImage: 'url("https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/0f8fa84e-482e-42bb-c78b-2fa58c5d2100/fit=contain,w=24,h=30")',
                  backgroundSize: 'cover',
                  backgroundRepeat: 'no-repeat',
                  maxWidth: '420px',
                  maxHeight: '525px',
                  aspectRatio: '0.8 / 1',
                  width: '100%',
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Explore Section */}
      <div className="relative w-full min-h-2xl flex items-center justify-center bg-transparent overflow-hidden p-4 sm:p-6">
        <div className="pointer-events-none absolute inset-0 z-0 select-none">
          <svg className="absolute top-0 left-0 h-auto w-[40%] max-w-125 overflow-hidden text-orange-400 opacity-60" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M-50 50C20 40 120 120 180 100C240 80 300 150 350 120" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            <path d="M-50 100C50 80 150 180 220 150C290 120 380 200 450 160" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="opacity-40" />
          </svg>
          <svg className="absolute right-0 bottom-10 h-auto w-[45%] max-w-150 overflow-hidden text-orange-400 opacity-60" viewBox="0 0 400 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 150C120 130 200 180 300 140C400 100 450 120 500 80" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            <path d="M0 180C100 160 180 220 320 180C460 140 500 160 550 120" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="opacity-40" />
          </svg>
        </div>
        <div className="group relative z-10 flex w-full max-w-4xl min-w-[20rem] flex-col items-center justify-center gap-5 overflow-hidden rounded-3xl bg-[oklch(0.56_0.19_256.16)] px-4 py-6 text-center text-white/90 max-[350px]:max-w-24 sm:px-8 sm:py-8" style={{ backgroundSize: '200% 200%' }}>
          <div
            className="pointer-events-none absolute inset-0 z-0 h-full w-full bg-[url('https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/0fd154c9-b56c-4a1d-db59-7a4390694900/q=100')] opacity-100 mix-blend-lighten brightness-[3]"
            style={{ backgroundSize: '500px 500px' }}
          />
          <div className="relative z-10 flex flex-col items-center gap-3">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">Start Exploring</h2>
            <p className="max-w-2xl text-base text-white/90">Join our Discord community of 1000s of active users, get insights on latest prompt ideas and explore community generations</p>
            <div className="grid grid-cols-2 items-center justify-center gap-2">
              <Link href="/dashboard/generate" className="justify-center whitespace-nowrap transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive has-[>svg]:px-4 flex h-12 items-center gap-2 rounded-full px-5 py-2 text-lg font-medium hover:scale-105 active:scale-95 sm:px-8 sm:py-3 bg-white/80 hover:bg-white/90 focus:hover-bg-white/90 text-black">
                <span className="smooth-underline text-sm sm:text-lg">Generate Images</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right ml-px" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
              <a href="https://discord.gg/HbwcsGpBtK" target="_blank" rel="noopener noreferrer" className="justify-center whitespace-nowrap transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive has-[>svg]:px-4 flex h-12 items-center gap-2 rounded-full px-5 py-2 text-sm font-medium hover:scale-105 active:scale-95 sm:px-8 sm:py-3 sm:text-lg bg-white/80 hover:bg-white/90 focus:hover-bg-white/90 text-black">
                Join Discord
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-up-right ml-px" aria-hidden="true">
                  <path d="M7 7h10v10" />
                  <path d="M7 17 17 7" />
                </svg>
              </a>
              <div className="col-span-2 mx-auto flex justify-around gap-4 self-center justify-self-center">
                <Link href="/dashboard/video-generation" className="text-base font-medium text-white underline underline-offset-4 transition-colors hover:text-white/80">Google Veo 3.1</Link>
                <Link href="/dashboard/video-generation" className="text-base font-medium text-white underline underline-offset-4 transition-colors hover:text-white/80">Seedance 2</Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mood Gallery */}
      <div className="h-full py-8 md:pt-0 md:pb-32">
        <h2 className="mx-auto mb-4 px-2 text-center text-3xl font-bold md:mb-4 md:max-w-5xl md:text-[2.5rem]">Capture Every Christmas Mood</h2>
        <p className="mx-auto my-0 max-w-4xl px-2 text-center text-lg text-foreground/90">Explore Christmas AI photos across cozy home scenes, festive portraits, and holiday storytelling moments. These styles show how PhotoGPT turns everyday photos into polished seasonal visuals.</p>
        <div className="flex flex-wrap justify-center gap-2.5">
          <div className="mt-8 min-h-full">
            <Link href="/community-gallery/media/a1ea3bd5-2be0-4965-3464-f10cb371fd00">
              <div className="flex h-60 w-44 grow rounded-2xl bg-linear-to-tl from-transparent to-foreground/10 p-1 transition-transform duration-200 hover:scale-105 sm:w-44 md:grow-0 lg:min-h-120 lg:w-72">
                <img alt="AI images" className="h-full w-full rounded-xl object-cover object-top lg:h-120" src="https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/a1ea3bd5-2be0-4965-3464-f10cb371fd00/w=440" />
              </div>
            </Link>
            <h4 className="mt-8 text-center text-lg font-semibold text-foreground/90 md:max-w-72">Preparations</h4>
          </div>
          <div className="mt-8 min-h-full">
            <Link href="/community-gallery/media/ad24221b-e5c3-4ad0-d191-65b0a29d9800">
              <div className="flex h-60 w-44 grow rounded-2xl bg-linear-to-tl from-transparent to-foreground/10 p-1 transition-transform duration-200 hover:scale-105 sm:w-44 md:grow-0 lg:min-h-120 lg:w-72">
                <img alt="AI images" className="h-full w-full rounded-xl object-cover object-top lg:h-120" src="https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/ad24221b-e5c3-4ad0-d191-65b0a29d9800/w=440" />
              </div>
            </Link>
            <h4 className="mt-8 text-center text-lg font-semibold text-foreground/90 md:max-w-72">Christmas Eve</h4>
          </div>
          <div className="mt-8 min-h-full">
            <Link href="/community-gallery/media/1749c1c7-288a-45a9-707c-b7df168ff700">
              <div className="flex h-60 w-44 grow rounded-2xl bg-linear-to-tl from-transparent to-foreground/10 p-1 transition-transform duration-200 hover:scale-105 sm:w-44 md:grow-0 lg:min-h-120 lg:w-72">
                <img alt="AI images" className="h-full w-full rounded-xl object-cover object-top lg:h-120" src="https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/1749c1c7-288a-45a9-707c-b7df168ff700/w=440" />
              </div>
            </Link>
            <h4 className="mt-8 text-center text-lg font-semibold text-foreground/90 md:max-w-72">Morning Magic</h4>
          </div>
          <div className="mt-8 min-h-full">
            <Link href="/community-gallery/media/7b95c73e-32c2-405a-602a-b379b6c04300">
              <div className="flex h-60 w-44 grow rounded-2xl bg-linear-to-tl from-transparent to-foreground/10 p-1 transition-transform duration-200 hover:scale-105 sm:w-44 md:grow-0 lg:min-h-120 lg:w-72">
                <img alt="AI images" className="h-full w-full rounded-xl object-cover object-top lg:h-120" src="https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/7b95c73e-32c2-405a-602a-b379b6c04300/w=440" />
              </div>
            </Link>
            <h4 className="mt-8 text-center text-lg font-semibold text-foreground/90 md:max-w-72">Festivities &amp; Relaxation</h4>
          </div>
          <div className="mt-8 min-h-full">
            <Link href="/community-gallery/media/fd04ca54-cbf2-4740-9726-226ff9c0cd00">
              <div className="flex h-60 w-44 grow rounded-2xl bg-linear-to-tl from-transparent to-foreground/10 p-1 transition-transform duration-200 hover:scale-105 sm:w-44 md:grow-0 lg:min-h-120 lg:w-72">
                <img alt="AI images" className="h-full w-full rounded-xl object-cover object-top lg:h-120" src="https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/fd04ca54-cbf2-4740-9726-226ff9c0cd00/w=440" />
              </div>
            </Link>
            <h4 className="mt-8 text-center text-lg font-semibold text-foreground/90 md:max-w-72">Unwinding</h4>
          </div>
        </div>
      </div>

      {/* Feature Sections */}
      <section className="relative flex flex-col items-center justify-center bg-transparent px-4 py-10 md:px-12 md:pb-0">
        <div className="mb-2 md:mb-8">
          <Link href="/community-gallery/christmas">
            <h2 className="mx-auto mb-3 max-w-(--breakpoint-lg) px-4 text-center text-4xl leading-none font-bold tracking-tight md:mb-6 md:text-[2.5rem]">AI Christmas Photos for Every Moment</h2>
          </Link>
          <p className="mx-auto my-0 hidden max-w-4xl px-2 text-center text-lg text-foreground/90 md:flex">Use the AI Christmas photo generator to create YOUR photo in any festive look and capture each moment with studio-finish. Be it family portraits, santa get-up, social content or thoughtful gifts.</p>
        </div>

        {/* Feature 1 */}
        <section className="relative mx-auto my-0 mb-1 flex items-center justify-center sm:mb-12 md:gap-10 lg:max-w-(--breakpoint-xl) flex-col md:flex-row-reverse">
          <div className="relative mt-12 mb-0 flex flex-col items-center justify-center gap-2 text-center md:mt-0 md:w-1/2 md:items-start md:text-left">
            <span className="text-sm text-foreground/80">A Shot With Your Loved Ones</span>
            <Link href="/dashboard/generate" className="flex items-center">
              <h3 className="-mt-1 mb-2 text-3xl leading-tight font-bold tracking-tight text-foreground/90 md:text-4xl">Christmas AI Portraits You’ll Actually Love</h3>
            </Link>
            <p className="text-lg text-pretty text-foreground/90">Start with simple selfies and let AI Christmas Photo Generator build the perfect holiday scene around you. PhotoGPT turns your pictures into warm, realistic AI Christmas portraits with everyone looking their best without booking a studio.</p>
            <div className="mt-4 hidden flex-col gap-2 text-foreground/90 md:flex">
              <div className="flex items-center justify-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle size-2 shrink-0 fill-current" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                </svg>
                <span className="items-center text-lg leading-snug text-pretty">Works with family group shots, couple photos or best-friend selfies</span>
              </div>
              <div className="flex items-center justify-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle size-2 shrink-0 fill-current" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                </svg>
                <span className="items-center text-lg leading-snug text-pretty">Classic living-room vibe with a Christmas tree, lights and presents</span>
              </div>
              <div className="flex items-center justify-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle size-2 shrink-0 fill-current" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                </svg>
                <span className="items-center text-lg leading-snug text-pretty">Natural portrait lighting that feels like a professional photoshoot</span>
              </div>
              <div className="flex items-center justify-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle size-2 shrink-0 fill-current" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                </svg>
                <span className="items-center text-lg leading-snug text-pretty">Ideal for holiday cards, christmas profile photos and framed prints</span>
              </div>
            </div>
            <Link href="/dashboard/generate" className="flex items-center">
              <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive bg-primary text-primary-foreground hover:bg-primary/90 h-9 px-4 py-2 has-[>svg]:px-3 group mt-4">
                Generate Now
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-minus mr-0 -ml-1 w-0 transition-all ease-in-out group-hover:w-4" aria-hidden="true">
                  <path d="M5 12h14" />
                </svg>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-chevron-right -ml-2 size-4 group-hover:-ml-3" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </Link>
          </div>
          <div className="flex h-full justify-center md:w-1/2">
            <div className="flex h-full w-full flex-col-reverse py-8 md:flex-col">
              <div className="mb-2 flex w-full items-end justify-center gap-x-2">
                <Link href="/community-gallery/media/5ee7c18f-6f20-4826-8772-ace966586300" className="aspect-square w-1/2">
                  <img alt="AI christmas images | PhotoGPT AI" className="h-full w-full rounded-xl object-cover object-top" src="https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/5ee7c18f-6f20-4826-8772-ace966586300/w=500" />
                </Link>
                <Link href="/community-gallery/media/57b4be75-6303-4f79-62a9-c9aafc323400" className="aspect-square w-1/2">
                  <img alt="AI christmas images | PhotoGPT AI" className="h-full w-full rounded-xl object-cover object-top" src="https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/57b4be75-6303-4f79-62a9-c9aafc323400/w=500" />
                </Link>
              </div>
              <div className="mb-2 flex items-end justify-center gap-x-2 md:items-end">
                <Link href="/community-gallery/media/5e16e5aa-817c-4919-7dfe-0fab4d543e00" className="aspect-square w-1/2">
                  <img alt="AI images" className="h-full w-full rounded-xl object-cover object-top" src="https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/5e16e5aa-817c-4919-7dfe-0fab4d543e00/w=500" />
                </Link>
                <Link href="/community-gallery/media/e9330c3c-0dd7-487c-1d0c-7b015d897a00" className="aspect-square w-1/2">
                  <img alt="AI images" className="h-full w-full rounded-xl object-cover object-top" src="https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/e9330c3c-0dd7-487c-1d0c-7b015d897a00/w=500" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Feature 2 */}
        <section className="relative mx-auto my-0 mb-1 flex items-center justify-center sm:mb-12 md:gap-10 lg:max-w-(--breakpoint-xl) flex-col md:flex-row">
          <div className="relative mt-12 mb-0 flex flex-col items-center justify-center gap-2 text-center md:mt-0 md:w-1/2 md:items-start md:text-left">
            <span className="text-sm text-foreground/80">Be the Santa of Your Christmas</span>
            <Link href="/dashboard/generate" className="flex items-center">
              <h3 className="-mt-1 mb-2 text-3xl leading-tight font-bold tracking-tight text-foreground/90 md:text-4xl">Your Christmas AI Generator Does It All</h3>
            </Link>
            <p className="text-lg text-pretty text-foreground/90">When you want something more playful than a standard portrait, PhotoGPT can turn your selfies into full AI Santa photos or other character looks. You stay in your regular clothes, your christmas AI handles the costume, setting and styling. It works well with:</p>
            <div className="mt-4 hidden flex-col gap-2 text-foreground/90 md:flex">
              <div className="flex items-center justify-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle size-2 shrink-0 fill-current" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                </svg>
                <span className="items-center text-lg leading-snug text-pretty">AI Santa selfies or even cheerful elf-at-the-workshop scenes</span>
              </div>
              <div className="flex items-center justify-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle size-2 shrink-0 fill-current" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                </svg>
                <span className="items-center text-lg leading-snug text-pretty">Modern twists like city-street winter fashion or glam party looks</span>
              </div>
              <div className="flex items-center justify-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle size-2 shrink-0 fill-current" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                </svg>
                <span className="items-center text-lg leading-snug text-pretty">Detailed outfits, makeup and accessories generated automatically</span>
              </div>
              <div className="flex items-center justify-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle size-2 shrink-0 fill-current" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                </svg>
                <span className="items-center text-lg leading-snug text-pretty">And invitation cards, it being the most common use case of AI Christmas Photo Generator</span>
              </div>
            </div>
            <Link href="/dashboard/generate" className="flex items-center">
              <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive bg-primary text-primary-foreground hover:bg-primary/90 h-9 px-4 py-2 has-[>svg]:px-3 group mt-4">
                Generate Now
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-minus mr-0 -ml-1 w-0 transition-all ease-in-out group-hover:w-4" aria-hidden="true">
                  <path d="M5 12h14" />
                </svg>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-chevron-right -ml-2 size-4 group-hover:-ml-3" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </Link>
          </div>
          <div className="flex h-full justify-center md:w-1/2">
            <div className="flex h-full w-full flex-col-reverse py-8 md:flex-col">
              <div className="mb-2 flex w-full items-end justify-center gap-x-2">
                <Link href="/community-gallery/media/95df6e3a-5b83-487e-00f5-22c71e1caf00" className="aspect-square w-1/2">
                  <img alt="AI christmas images | PhotoGPT AI" className="h-full w-full rounded-xl object-cover object-top" src="https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/95df6e3a-5b83-487e-00f5-22c71e1caf00/w=500" />
                </Link>
                <Link href="/community-gallery/media/520a2a88-cab2-4965-77e9-e85d1c85be00" className="aspect-square w-1/2">
                  <img alt="AI christmas images | PhotoGPT AI" className="h-full w-full rounded-xl object-cover object-top" src="https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/520a2a88-cab2-4965-77e9-e85d1c85be00/w=500" />
                </Link>
              </div>
              <div className="mb-2 flex items-end justify-center gap-x-2 md:items-end">
                <Link href="/community-gallery/media/bada0a4e-2501-4346-2f00-437d7150a600" className="aspect-square w-1/2">
                  <img alt="AI images" className="h-full w-full rounded-xl object-cover object-top" src="https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/bada0a4e-2501-4346-2f00-437d7150a600/w=500" />
                </Link>
                <Link href="/community-gallery/media/fedb9f76-a1a5-4771-1314-320c629d4000" className="aspect-square w-1/2">
                  <img alt="AI images" className="h-full w-full rounded-xl object-cover object-top" src="https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/fedb9f76-a1a5-4771-1314-320c629d4000/w=500" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Feature 3 */}
        <section className="relative mx-auto my-0 mb-1 flex items-center justify-center sm:mb-12 md:gap-10 lg:max-w-(--breakpoint-xl) flex-col md:flex-row-reverse">
          <div className="relative mt-12 mb-0 flex flex-col items-center justify-center gap-2 text-center md:mt-0 md:w-1/2 md:items-start md:text-left">
            <span className="text-sm text-foreground/80">Social Media, Reels &amp; TikTok</span>
            <Link href="/dashboard/generate" className="flex items-center">
              <h3 className="-mt-1 mb-2 text-3xl leading-tight font-bold tracking-tight text-foreground/90 md:text-4xl">AI Christmas Looks for Social Media</h3>
            </Link>
            <p className="text-lg text-pretty text-foreground/90">If you’re posting Reels, TikToks or stories, you need images that look good on a phone screen. PhotoGPT creates vertical, scroll-stopping AI Christmas photos that feel right at home in the AI winter photo trend everyone’s sharing this season.</p>
            <div className="mt-4 hidden flex-col gap-2 text-foreground/90 md:flex">
              <div className="flex items-center justify-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle size-2 shrink-0 fill-current" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                </svg>
                <span className="items-center text-lg leading-snug text-pretty">Cinematic AI Christmas photo trend shots with soft falling snow</span>
              </div>
              <div className="flex items-center justify-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle size-2 shrink-0 fill-current" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                </svg>
                <span className="items-center text-lg leading-snug text-pretty">Street-style portraits amidst giant city Christmas trees and festive lights</span>
              </div>
              <div className="flex items-center justify-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle size-2 shrink-0 fill-current" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                </svg>
                <span className="items-center text-lg leading-snug text-pretty">Clean close-up selfies with creamy bokeh and minimal clutter</span>
              </div>
              <div className="flex items-center justify-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle size-2 shrink-0 fill-current" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                </svg>
                <span className="items-center text-lg leading-snug text-pretty">Sized and styled for Instagram posts, Reel covers, TikTok thumbnails and YouTube banners</span>
              </div>
            </div>
            <Link href="/dashboard/generate" className="flex items-center">
              <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive bg-primary text-primary-foreground hover:bg-primary/90 h-9 px-4 py-2 has-[>svg]:px-3 group mt-4">
                Generate Now
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-minus mr-0 -ml-1 w-0 transition-all ease-in-out group-hover:w-4" aria-hidden="true">
                  <path d="M5 12h14" />
                </svg>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right -ml-2 size-4 group-hover:-ml-3" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </Link>
          </div>
          <div className="flex h-full justify-center md:w-1/2">
            <div className="flex h-full w-full flex-col-reverse py-8 md:flex-col">
              <div className="mb-2 flex w-full items-end justify-center gap-x-2">
                <Link href="/community-gallery/media/aa0f8d53-b1d6-413c-ae41-ff53ae405500" className="aspect-square w-1/2">
                  <img alt="AI christmas images | PhotoGPT AI" className="h-full w-full rounded-xl object-cover object-top" src="https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/aa0f8d53-b1d6-413c-ae41-ff53ae405500/w=500" />
                </Link>
                <Link href="/community-gallery/media/829618b4-4f9b-4f9b-ff59-d8d76a6bef00" className="aspect-square w-1/2">
                  <img alt="AI christmas images | PhotoGPT AI" className="h-full w-full rounded-xl object-cover object-top" src="https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/829618b4-4f9b-4f9b-ff59-d8d76a6bef00/w=500" />
                </Link>
              </div>
              <div className="mb-2 flex items-end justify-center gap-x-2 md:items-end">
                <Link href="/community-gallery/media/f91b9c14-0e7c-4d83-c1d3-303bf71aa400" className="aspect-square w-1/2">
                  <img alt="AI images" className="h-full w-full rounded-xl object-cover object-top" src="https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/f91b9c14-0e7c-4d83-c1d3-303bf71aa400/w=500" />
                </Link>
                <Link href="/community-gallery/media/41b4d3f6-c98d-4315-5471-665bef0c7b00" className="aspect-square w-1/2">
                  <img alt="AI images" className="h-full w-full rounded-xl object-cover object-top" src="https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/41b4d3f6-c98d-4315-5471-665bef0c7b00/w=500" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Feature 4 */}
        <section className="relative mx-auto my-0 mb-1 flex items-center justify-center sm:mb-12 md:gap-10 lg:max-w-(--breakpoint-xl) flex-col md:flex-row">
          <div className="relative mt-12 mb-0 flex flex-col items-center justify-center gap-2 text-center md:mt-0 md:w-1/2 md:items-start md:text-left">
            <span className="text-sm text-foreground/80">Create AI Giftcards in a Few Clicks</span>
            <Link href="/dashboard/generate" className="flex items-center">
              <h3 className="-mt-1 mb-2 text-3xl leading-tight font-bold tracking-tight text-foreground/90 md:text-4xl">Personalize Cards with Christmas AI</h3>
            </Link>
            <div className="p-5 bg-white/5 border border-white/10 rounded-2xl my-2 w-full text-left">
              <p className="text-base text-pretty text-foreground/90 leading-relaxed">
                Once you have your AI Christmas photos, you can reuse them anywhere you’d normally reach for stock photos. Turn them into Christmas card AI images and reuse the same art across invites, gifts and more. The Christmas AI Photo Generator is great for:
              </p>
            </div>
            <div className="mt-4 hidden flex-col gap-2 text-foreground/90 md:flex">
              <div className="flex items-center justify-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle size-2 shrink-0 fill-current" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                </svg>
                <span className="items-center text-lg leading-snug text-pretty">Personalized images for printed cards or digital greetings</span>
              </div>
              <div className="flex items-center justify-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle size-2 shrink-0 fill-current" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                </svg>
                <span className="items-center text-lg leading-snug text-pretty">Matching portraits for each family member</span>
              </div>
              <div className="flex items-center justify-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle size-2 shrink-0 fill-current" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                </svg>
                <span className="items-center text-lg leading-snug text-pretty">Quality images, suitable for photo books or Christmas merch</span>
              </div>
              <div className="flex items-center justify-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle size-2 shrink-0 fill-current" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                </svg>
                <span className="items-center text-lg leading-snug text-pretty">Artwork that already feels like a finished gift card. Jump into our Gift Card AI preset for card-style layouts and text-friendly composition</span>
              </div>
            </div>
            <Link href="/dashboard/generate" className="flex items-center">
              <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive bg-primary text-primary-foreground hover:bg-primary/90 h-9 px-4 py-2 has-[>svg]:px-3 group mt-4">
                Generate Now
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-minus mr-0 -ml-1 w-0 transition-all ease-in-out group-hover:w-4" aria-hidden="true">
                  <path d="M5 12h14" />
                </svg>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-chevron-right -ml-2 size-4 group-hover:-ml-3" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </Link>
          </div>
          <div className="flex h-full justify-center md:w-1/2">
            <div className="flex h-full w-full flex-col-reverse py-8 md:flex-col">
              <div className="mb-2 flex w-full items-end justify-center gap-x-2">
                <Link href="/community-gallery/media/fb873dee-26b4-4cc2-f81b-0c5f6f201200" className="aspect-square w-1/2">
                  <img alt="AI christmas images | PhotoGPT AI" className="h-full w-full rounded-xl object-cover object-top" src="https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/fb873dee-26b4-4cc2-f81b-0c5f6f201200/w=500" />
                </Link>
                <Link href="/community-gallery/media/dd936596-3d03-46e7-2e34-987453d6a400" className="aspect-square w-1/2">
                  <img alt="AI christmas images | PhotoGPT AI" className="h-full w-full rounded-xl object-cover object-top" src="https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/dd936596-3d03-46e7-2e34-987453d6a400/w=500" />
                </Link>
              </div>
              <div className="mb-2 flex items-end justify-center gap-x-2 md:items-end">
                <Link href="/community-gallery/media/a052aeb3-d6f3-472f-df05-e4d9792a6300" className="aspect-square w-1/2">
                  <img alt="AI images" className="h-full w-full rounded-xl object-cover object-top" src="https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/a052aeb3-d6f3-472f-df05-e4d9792a6300/w=500" />
                </Link>
                <Link href="/community-gallery/media/29d5035c-e27a-4ce3-93d6-172119776f00" className="aspect-square w-1/2">
                  <img alt="AI images" className="h-full w-full rounded-xl object-cover object-top" src="https://imagedelivery.net/TkcHhODAR5Y7jFoICvSX0Q/29d5035c-e27a-4ce3-93d6-172119776f00/w=500" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </section>

      {/* FAQ Section */}
      <section id="faqs" className="landing-shell py-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className="landing-kicker mb-2">Preset FAQ</p>
          <h2 className="landing-title">Questions about Christmas AI images</h2>
        </div>
        <div id="faq-accordion" className="mx-auto max-w-(--breakpoint-md) py-8">
          <div data-slot="accordion" data-orientation="vertical">
            {faqData.map((faq, idx) => (
              <ChristmasFAQItem
                key={idx}
                question={faq.q}
                answer={faq.a}
                isOpen={!!openFaqs[idx]}
                onToggle={() => toggleFaq(idx)}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ─────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────
export default function PresetDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const data = PRESET_DATA[slug];
  if (!data) return null;

  if (slug === 'christmas') {
    return (
      <main className={styles.main}>
        <Navbar />
        <ChristmasPresetPage />
        <Footer />
      </main>
    );
  }

  return (
    <main className={styles.main}>
      <Navbar />

      {/* ── Hero ── */}
      <section className={styles.hero} aria-label="Hero">
        <div className={styles.heroContent}>
          <span className={styles.kicker}>{data.presetLabel}</span>
          <h1 className={styles.heroTitle}>
            <span className={styles.titleGradient}>{data.heroTitle}</span>{' '}
            {data.heroTitleHighlight}
          </h1>
          <p className={styles.heroBody}>{data.heroBody}</p>
          <p className={styles.heroSubBody}>{data.heroSubBody}</p>
          <a href="#" className={styles.heroCta} id="hero-cta-btn">
            Start Creating for Free
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg>
          </a>
        </div>

        <div className={styles.heroGrid} aria-hidden="true">
          {/* Large image spans 2 rows */}
          <div className={`${styles.heroImg} ${styles.heroImgLarge}`}>
            <img src={data.heroImages[0].src} alt={data.heroImages[0].alt} width={420} height={560} loading="eager" fetchPriority="high" />
          </div>
          {data.heroImages.slice(1).map((img, i) => (
            <div key={i} className={styles.heroImg}>
              <img src={img.src} alt={img.alt} width={360} height={270} loading={i === 0 ? 'eager' : 'lazy'} />
            </div>
          ))}
        </div>
      </section>

      {/* ── Mood Gallery ── */}
      <section className={styles.moodSection} aria-label="Mood gallery">
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>{data.moodSectionTitle}</h2>
          <p className={styles.sectionSubtitle}>{data.moodSectionSubtitle}</p>
        </div>
        <div className={styles.moodGrid}>
          {data.moods.map((mood) => (
            <a key={mood.label} href={mood.href} className={styles.moodCard}>
              <div className={styles.moodImageBox}>
                <img src={mood.img} alt={mood.label} width={440} loading="lazy" />
              </div>
              <h4 className={styles.moodLabel}>{mood.label}</h4>
            </a>
          ))}
        </div>
      </section>

      {/* ── Explore CTA Banner ── */}
      <div className={styles.exploreBanner}>
        <h2 className={styles.bannerTitle}>{data.bannerTitle}</h2>
        <p className={styles.bannerBody}>{data.bannerBody}</p>
        <div className={styles.bannerButtons}>
          <a href="#" id="banner-generate-btn" className={styles.bannerPrimaryBtn}>
            Generate Images
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </a>
          <a href="#" id="banner-discord-btn" className={styles.bannerSecondaryBtn}>
            Join Discord
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>
          </a>
        </div>
      </div>

      {/* ── AI Photos for Every Moment heading ── */}
      <section className={styles.moodSection} style={{ paddingTop: '0', paddingBottom: '1rem' }}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>AI Christmas Photos for Every Moment</h2>
          <p className={styles.sectionSubtitle}>
            Use the AI Christmas photo generator to create YOUR photo in any festive look and capture each moment with studio-finish quality. Family portraits, Santa looks, social content, or thoughtful gifts — it does it all.
          </p>
        </div>
      </section>

      {/* ── Feature Sections ── */}
      <div className={styles.featuresWrapper}>
        {data.features.map((feat, idx) => (
          <section
            key={idx}
            className={feat.reverse ? styles.featureSectionReverse : styles.featureSection}
            aria-label={feat.title}
          >
            <div className={styles.featureContent}>
              <span className={styles.featureKicker}>{feat.kicker}</span>
              <h3 className={styles.featureTitle}>{feat.title}</h3>
              <p className={styles.featureBody}>{feat.body}</p>
              <ul className={styles.featureBullets} style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {feat.bullets.map((b, bi) => (
                  <li key={bi} className={styles.featureBullet}>
                    <span className={styles.bulletDot} aria-hidden="true" />
                    {b}
                  </li>
                ))}
              </ul>
              <a href="#" id={`feat-btn-${idx}`} className={styles.featureBtn}>
                Generate Now
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
              </a>
            </div>

            <div className={styles.featureImgGrid}>
              {feat.images.map((img, ii) => (
                <a key={ii} href={img.href}>
                  <img src={img.src} alt={img.alt} width={500} loading="lazy" />
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* ── FAQ ── */}
      <section id="faqs" className={styles.faqSection} aria-label="Frequently asked questions">
        <div className={styles.faqHeader}>
          <div className={styles.faqKicker}>Preset FAQ</div>
          <h2 className={styles.faqTitle}>Questions about Christmas AI images</h2>
        </div>
        <div className={styles.faqList} id="faq-accordion">
          {data.faqs.map((faq, fi) => (
            <FAQItem key={fi} item={faq} />
          ))}
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className={styles.ctaSection} aria-label="Call to action">
        <div className={styles.ctaInner}>
          <h2 className={styles.ctaTitle}>{data.ctaTitle}</h2>
          <p className={styles.ctaBody}>{data.ctaBody}</p>
          <div className={styles.ctaButtons}>
            <a href="#" id="cta-start-btn" className={styles.ctaPrimaryBtn}>
              Start for Free
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}