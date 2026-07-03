export interface UgcVideoItem {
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

export const ugcVideosData: Record<string, UgcVideoItem> = {
  "ugc-creator-announces-animated-youtube-series": {
    id: 1,
    slug: "ugc-creator-announces-animated-youtube-series",
    title: "UGC creator announces new animated series on YouTube",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/ugc-videos/ugc-creator-announces-animated-youtube-series-thumb.webp",
    platform: "YouTube",
    category: "Entertainment",
    duration: "8s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "This entertainment ad showcases an animated content creator announcing a new collaborative YouTube cartoon series.",
      "Designed for animation studios, webcomic platforms, and digital series producers hoping to hook fans.",
      "The relaxed home setup with decorative wall frames fits cleanly into casual entertainment news scroll feeds."
    ],
    prompt: "UGC creator, young woman in early 20s, casual hoodie, sitting in front of a bedroom wall decorated with colorful cartoon posters, warm lighting, vertical. She gestures excitedly to the camera. Dialogue: \"The wait is finally over! Our new animated cartoon series launches this Friday on YouTube. Click the link to watch the teaser!\"",
    whyThisWorks: [
      "A high-energy, excited delivery builds anticipation and curiosity around the launch.",
      "Posters in the bedroom backdrop immediately signal creative and artistic authority.",
      "A direct action hook (\"Click the link to watch the teaser\") drives immediate click-throughs."
    ]
  },
  "ugc-creator-introduces-content-on-tiktok": {
    id: 2,
    slug: "ugc-creator-introduces-content-on-tiktok",
    title: "UGC creator introduces content style on TikTok",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/ugc-videos/ugc-creator-introduces-content-on-tiktok-thumb.webp",
    platform: "TikTok",
    category: "Entertainment",
    duration: "8s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "This social media ad features a lifestyle creator introducing their upload schedule and daily vlog formatting.",
      "Great for influencers, branding agencies, and social software apps wishing to demonstrate feed aesthetics.",
      "A cozy bedroom lighting setup with decorative string lights fits native TikTok visual patterns."
    ],
    prompt: "UGC creator, woman in her mid-20s, casual sweater, sitting in a cozy bedroom corner with fairy lights in the background, soft warm lighting, vertical 9:16. She smiles and waves to the camera. Dialogue: \"Welcome back! From now on, I'll be sharing daily vlogs of my routine, creative hacks, and raw behind-the-scenes. Hit follow to join in!\"",
    whyThisWorks: [
      "Welcome messaging and a direct request (\"Hit follow to join in\") builds rapid community followings.",
      "Cozy fairy lights backdrop creates a relaxed, familiar ambiance native to lifestyle feeds.",
      "A structured preview of upload styles sets clear viewer expectations."
    ]
  },
  "ugc-creator-spiritual-wisdom-outdoors": {
    id: 3,
    slug: "ugc-creator-spiritual-wisdom-outdoors",
    title: "UGC creator shares spiritual wisdom in outdoor nature setting",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/ugc-videos/ugc-creator-spiritual-wisdom-outdoors-thumb.webp",
    platform: "TikTok",
    category: "Lifestyle",
    duration: "8s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "This lifestyle ad shows a yoga or mindfulness instructor sharing meditation and stress management tips.",
      "Perfect for wellness applications, meditation audio books, and organic lifestyle brands.",
      "An outdoor forest background with sunlight coming through the leaves reinforces peace and calm."
    ],
    prompt: "UGC creator, male in late 20s, white linen shirt, sitting cross-legged outdoors in a sunny green forest, soft light filtering through trees, vertical. He speaks with a calm, peaceful expression. Dialogue: \"Anxiety isn't a permanent state of mind. Take a deep breath with me, let's step away from the screen for just 30 seconds.\"",
    whyThisWorks: [
      "A slow, calming voice and physical breathing request immediately slow down active feed scrolling.",
      "Sunny forest backdrop aligns with themes of relief, natural peace, and mental wellness.",
      "Offering a quick 30-second reset lowers barriers to trying the meditation tip."
    ]
  },
  "ugc-creator-gaming-controller-new-channel": {
    id: 4,
    slug: "ugc-creator-gaming-controller-new-channel",
    title: "UGC creator reviews gaming controller for new channel",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/ugc-videos/ugc-creator-gaming-controller-new-channel-thumb.webp",
    platform: "YouTube",
    category: "Entertainment",
    duration: "8s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "This gaming ad showcases a tech creator reviewing an ergonomic console gamepad controller.",
      "Ideal for gaming hardware brands, console accessories, and tech review channels seeking subscribers.",
      "Led strip lights in the background match gamer room aesthetics, signaling technical authority."
    ],
    prompt: "UGC creator, young gamer male in his early 20s, wearing gaming headphones, sitting in front of a desk with glowing purple LED strip lights, holding a black controller, vertical 9:16. Dialogue: \"This new custom controller has zero input lag and rear paddles that actually feel clicky. Full review is live on my channel!\"",
    whyThisWorks: [
      "Focusing on hardware features like \"zero input lag\" addresses core enthusiast requirements.",
      "Purple LED lighting matches gamer culture aesthetics, creating instant recognition.",
      "Prompting a visit to the channel drives targeted subscriber search actions."
    ]
  }
};
