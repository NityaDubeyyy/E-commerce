export interface BeautyUgcItem {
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

export const beautyUgcData: Record<string, BeautyUgcItem> = {
  "ugc-creator-waterproof-beauty-kit-demo": {
    id: 1,
    slug: "ugc-creator-waterproof-beauty-kit-demo",
    title: "UGC creator waterproof beauty kit demo",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/beauty-ugc-videos/ugc-creator-waterproof-beauty-kit-demo-thumb.webp",
    platform: "Instagram",
    category: "Beauty & Cosmetics",
    duration: "8s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "This beauty ad showcases a creator demonstrating the longevity and water-resistance of a premium eyeliner cosmetics kit.",
      "Perfect for cosmetics brands, makeup startups, and waterproof beauty product lines aiming to drive sales.",
      "Filmed with soft, close-up lighting, it clearly shows makeup texture, detail, and quality."
    ],
    prompt: "UGC beauty creator, woman in her late 20s with detailed makeup, applying waterproof eyeliner in front of a clean vanity mirror, bright ring lighting, vertical. Close-up on eyes. Dialogue: \"I sprayed water all over my face and this eyeliner didn't smudge even a single bit. Look at these lines!\"",
    whyThisWorks: [
      "Water-spray testing acts as a powerful visual hook that instantly proves product performance.",
      "The vanity mirror setting provides natural environment cues for daily makeup application.",
      "Close-up eye camera work highlights product detail, color richness, and precision application."
    ]
  },
  "ugc-creator-hair-care-product-demo-bathroom": {
    id: 2,
    slug: "ugc-creator-hair-care-product-demo-bathroom",
    title: "UGC creator hair care product demo bathroom",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/beauty-ugc-videos/ugc-creator-hair-care-product-demo-bathroom-thumb.webp",
    platform: "Instagram",
    category: "Beauty & Cosmetics",
    duration: "8s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "This hair care ad features a creator demonstrating application of a nourishing hair oil or serum in a modern bathroom.",
      "Ideal for hair care brands, hair oil retailers, and premium salon product lines wishing to show oil application.",
      "The modern, well-lit bathroom background reinforces concepts of hydration, health, and cleanliness."
    ],
    prompt: "UGC hair creator, woman in her late 20s with long shiny hair, standing in a bright modern bathroom, applying hair oil to the ends of her hair, vertical aspect ratio. Dialogue: \"My split ends were completely out of control. Just three drops of this oil makes my hair feel so soft and glossy.\"",
    whyThisWorks: [
      "Addressing hair problems like split ends hooks viewers struggling with frizzy or dry hair.",
      "Showing the creator applying oil to long, shiny hair acts as immediate visual confirmation of product performance.",
      "A bright bathroom setting conveys hygiene, wellness, and self-care routines."
    ]
  },
  "ugc-creator-korean-cleansing-balm-review": {
    id: 3,
    slug: "ugc-creator-korean-cleansing-balm-review",
    title: "UGC creator Korean cleansing balm review",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/beauty-ugc-videos/ugc-creator-korean-cleansing-balm-review-thumb.webp",
    platform: "Instagram",
    category: "Beauty & Cosmetics",
    duration: "8s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "This cosmetics review showcases a creator melting away heavy mascara and makeup using a cleansing balm.",
      "Designed for Korean skincare lines, organic skincare brands, and daily facial cleanser lines.",
      "Filmed with macro close-ups, it visually proves how quickly the balm breaks down tough cosmetic layers."
    ],
    prompt: "UGC skincare creator, woman in her mid-20s, applying a scoop of Korean cleansing balm to her face, massaging it gently as makeup dissolves, warm bathroom lighting, vertical. Dialogue: \"Watch how this cleansing balm melts away my waterproof mascara in literally 10 seconds. No scrubbing required!\"",
    whyThisWorks: [
      "Demonstrating the product melting away tough mascara acts as instant visual evidence of performance.",
      "Positioning it as \"no scrubbing required\" targets a major user pain point regarding skin irritation.",
      "Macro camera work shows the balm's luxurious texture transforming into a milky emulsion."
    ]
  },
  "ugc-creator-natural-skincare-testimonial": {
    id: 4,
    slug: "ugc-creator-natural-skincare-testimonial",
    title: "UGC creator natural skincare testimonial",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/beauty-ugc-videos/ugc-creator-natural-skincare-testimonial-thumb.webp",
    platform: "Instagram",
    category: "Beauty & Cosmetics",
    duration: "8s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "This beauty testimonial features a creator sharing skin texture and glow improvements after using organic skincare.",
      "Perfect for organic beauty brands, vegan skincare lines, and dermatologist-backed clinical product lines.",
      "Bright natural daylight highlights real skin clarity and glow, conveying authentic results."
    ],
    prompt: "UGC creator, woman in her early 30s with healthy glowing skin, sitting near a window with soft natural daylight, smiling at the camera, vertical 9:16. Dialogue: \"I stopped using harsh chemicals and switched to this natural botanical serum. My skin texture has never been this smooth!\"",
    whyThisWorks: [
      "Promoting \"natural botanical\" solutions appeals to clean beauty and vegan wellness buyers.",
      "Soft natural daylight provides the best lighting to highlight skin texture and clarity.",
      "A personal review format makes the creator's recommendation feel honest and trustworthy."
    ]
  }
};
