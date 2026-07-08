// Extracted from page.tsx so both the (server) page and sitemap.ts can read
// preset slugs/metadata without pulling in client component code.
// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────
export interface FAQItem {
  q: string;
  a: string;
}

export interface MoodItem {
  label: string;
  img: string;
  href: string;
}

export interface FeatureSection {
  kicker: string;
  title: string;
  body: string;
  bullets: string[];
  images: { src: string; alt: string; href: string }[];
  reverse?: boolean;
}

export interface PresetData {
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
export const PRESET_DATA: Record<string, PresetData> = {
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
