export interface TalkingHeadVideoItem {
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

export const talkingHeadVideosData: Record<string, TalkingHeadVideoItem> = {
  "ugc-creator-political-satire-comedy-youtube": {
    id: 1,
    slug: "ugc-creator-political-satire-comedy-youtube",
    title: "UGC creator explains political satire comedy on YouTube channel",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/talking-head-videos/ugc-creator-political-satire-comedy-youtube-thumb.webp",
    platform: "YouTube",
    category: "Entertainment",
    duration: "8s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "This talking head ad showcases a comedy creator outlining their approach to political satire and news parody formats for a modern YouTube audience.",
      "Perfect for media platforms, content channels, comedy networks, and video creators seeking to build a subscriber base and drive organic views.",
      "The direct, highly animated front-facing shot holds audience attention, making it perfect for short form comedy highlights."
    ],
    prompt: "UGC creator, charismatic young male comedian with an animated expression, sitting in front of a blue studio wall background, warm ring lighting, vertical aspect ratio. He speaks directly to the camera, gesturing expressively with his hands. Dialogue: \"Political satire isn't about picking sides - it's about exposing the absurdity on all sides. Subscribe for your daily dose of sanity.\"",
    whyThisWorks: [
      "An energetic, expressive delivery hooks casual viewers scrolling through entertainment feeds.",
      "The clean studio backdrop keeps the visual focus entirely on the creator's facial expressions and gestures.",
      "A clear, funny core message helps establish the tone of the channel instantly."
    ]
  },
  "talking-head-coach-explains-medical-science": {
    id: 2,
    slug: "talking-head-coach-explains-medical-science",
    title: "Talking-head coach explains medical science topics",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/talking-head-videos/talking-head-coach-explains-medical-science-thumb.webp",
    platform: "YouTube",
    category: "Health & Fitness",
    duration: "8s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "This educational ad features a health coach explaining complex medical science and diet biology topics in simple, accessible terms.",
      "Great for digital health apps, fitness membership platforms, organic supplements, and wellness coaches aiming to build trust.",
      "Using a neutral home office background adds an authentic, professional yet personal touch to the scientific advice."
    ],
    prompt: "Talking head coach, male in his early 30s wearing a clean grey shirt, sitting in a home office setting, natural soft window light, vertical 9:16 aspect ratio. He speaks directly to the camera with a calm, trustworthy expression. Dialogue: \"Your metabolism isn't broken. You've just been following diet advice that completely ignores how insulin levels function. Let's fix that.\"",
    whyThisWorks: [
      "A hook challenging popular beliefs (\"your metabolism isn't broken\") immediately engages people struggling with weight loss or health goals.",
      "A calm, reassuring vocal style and presentation build professional trust around medical topics.",
      "Focusing on simple biological facts makes the health advice feel practical and trustworthy."
    ]
  }
};
