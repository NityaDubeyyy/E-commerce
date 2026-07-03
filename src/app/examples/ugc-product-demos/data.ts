export interface UgcProductDemoItem {
  id: number;
  slug: string;
  title: string;
  thumbnail: string;
  platform: string;
  category: string;
  duration: string;
  aspectRatio: string;
  language: string;
  description: string[];
  prompt: string;
  whyThisWorks: string[];
}

export const ugcProductDemosData: Record<string, UgcProductDemoItem> = {
  "ugc-creator-beauty-product-demo-bathroom": {
    id: 1,
    slug: "ugc-creator-beauty-product-demo-bathroom",
    title: "UGC creator beauty product demo in modern bathroom",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/ugc-product-demos/ugc-creator-beauty-product-demo-bathroom-thumb.webp",
    platform: "Instagram",
    category: "Beauty & Cosmetics",
    duration: "8s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "This product demo ad showcases a UGC creator applying a luxury face cream in a bright, modern bathroom setting. It highlights the smooth texture and easy application of the cosmetic product.",
      "Ideal for skincare startups, cosmetics retailers, and beauty brands looking to demonstrate product texture and application methods in a natural consumer environment.",
      "The vertical phone-video style fits seamlessly into Instagram Stories and Reels, conveying a personal recommendation vibe rather than a corporate ad."
    ],
    prompt: "UGC creator, woman in her late 20s with glowing skin, in a bright modern bathroom with marble countertops and a mirror. She gently applies a face cream to her cheek, smiling at the camera. Soft natural lighting, vertical 9:16 aspect ratio, captured on iPhone. Dialogue: \"I've been using this new moisturizer for a week, and my skin has never felt this hydrated. The texture is so lightweight!\"",
    whyThisWorks: [
      "The bright, clean bathroom setting aligns perfectly with the skincare product, visually reinforcing the theme of cleanliness and beauty.",
      "Showing the actual product application creates trust and demonstrates the texture and absorption of the cream in real-time.",
      "The direct address format feels personal and authentic, mirroring organic skincare routines shared by creators online."
    ]
  },
  "ugc-creator-explains-website-development-benefits": {
    id: 2,
    slug: "ugc-creator-explains-website-development-benefits",
    title: "UGC creator explains website development benefits",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/ugc-product-demos/ugc-creator-explains-website-development-benefits-thumb.webp",
    platform: "YouTube",
    category: "SaaS",
    duration: "8s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "This SaaS demo ad features a tech creator explaining how a website building tool saves development hours and simplifies design layouts.",
      "Designed for software startups, no-code platforms, and digital agencies aiming to convert founders and designers.",
      "Filmed at a creative desk setup, it builds direct authority with visual workspace cues like blueprint papers and layouts."
    ],
    prompt: "UGC creator, male in late 20s, casual wear, sitting at a desk with design drafts and blueprints visible. He points towards a computer screen off-camera while explaining the software benefits. Warm workspace lighting, vertical aspect ratio. Dialogue: \"Stop wasting thousands on web development. This tool lets you launch a beautiful, high-converting site in under an hour.\"",
    whyThisWorks: [
      "Calling out a major expense pain point (\"wasting thousands on web development\") immediately hooks small business owners and startup founders.",
      "The creative workspace setup provides subtle visual cues of design expertise and technical authority.",
      "The simple problem-solution presentation highlights immediate efficiency gains and ease of use."
    ]
  },
  "ugc-creator-anatomical-mens-underwear-demo": {
    id: 3,
    slug: "ugc-creator-anatomical-mens-underwear-demo",
    title: "UGC creator demonstrates anatomical fit of mens underwear",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/ugc-product-demos/ugc-creator-anatomical-mens-underwear-demo-thumb.webp",
    platform: "TikTok",
    category: "Apparel",
    duration: "8s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "This apparel ad highlights the comfort and anatomical fit of premium mens underwear. The creator stands in front of a packaging shelf to explain fabric quality.",
      "Caters directly to premium apparel brands, athleisure labels, and lifestyle subscription boxes looking to show fabric details.",
      "A vertical format combined with casual presentation makes it native to TikTok feeds, lowering ad fatigue."
    ],
    prompt: "UGC creator, man in his early 30s, casual t-shirt, standing in a modern dressing room setting, holding a pair of mens boxer briefs. He demonstrates the stretch and soft texture of the fabric. Vertical 9:16 aspect ratio. Dialogue: \"These are hands down the most comfortable briefs I've ever worn. The anatomical fit keeps everything in place with zero chafing.\"",
    whyThisWorks: [
      "Addressing comfort and chafing directly targets the core pain points buyers face when choosing activewear and underwear.",
      "The creator showing the fabric stretch acts as visual proof of the premium, lightweight material.",
      "A direct, conversational review format mirrors authentic recommendations that drive high engagement on TikTok."
    ]
  },
  "ugc-creator-simulated-surf-experience-events": {
    id: 4,
    slug: "ugc-creator-simulated-surf-experience-events",
    title: "UGC creator reviews simulated surf experience event booking",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/ugc-product-demos/ugc-creator-simulated-surf-experience-events-thumb.webp",
    platform: "Facebook",
    category: "Entertainment",
    duration: "8s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "This entertainment ad showcases a review of a simulated surf event booking, highlighting the thrill and convenience of scheduling online.",
      "Ideal for hospitality platforms, virtual reality lounges, and adventure booking services looking to drive activity sign-ups.",
      "Bright sunlit backdrop of a boat deck evokes a sense of travel and activity, acting as an aspirational hook."
    ],
    prompt: "UGC creator, fit male in late 20s, smiling, sitting on a boat deck under bright daylight, holding a phone showing a booking confirmation. Ocean waves in the background, vertical aspect ratio. Dialogue: \"I just booked a simulated surf session for this weekend. The app took less than a minute, and the experience looks unreal!\"",
    whyThisWorks: [
      "The boat deck and ocean visuals immediately capture the attention of active lifestyle and adventure enthusiasts.",
      "Showing the booking confirmation screen demonstrates the ease and convenience of the platform.",
      "Enthusiastic tone and personal validation make the simulated event feel highly appealing and easy to try."
    ]
  }
};
