export interface SkincareUgcItem {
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

export const skincareUgcData: Record<string, SkincareUgcItem> = {
  "ugc-creator-skincare-serum-review": {
    id: 1,
    slug: "ugc-creator-skincare-serum-review",
    title: "UGC creator skincare serum review",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/skincare-ugc/ugc-creator-skincare-serum-review-thumb.webp",
    platform: "Instagram",
    category: "Skincare",
    duration: "8s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "This skincare ad features a creator reviewing a premium face serum, demonstrating its texture, application, and immediate glow.",
      "Ideal for skincare DTC startups, cosmetic retail brands, and luxury serum labels seeking authentic customer validation.",
      "Filmed in a sunlit bathroom vanity setup, it looks native to Instagram Stories and Reels feed structures."
    ],
    prompt: "UGC skincare creator, woman in her late 20s, wearing a white towel wrap, applying a dropper of hyaluronic acid serum to her cheek in a sunlit bathroom, vertical. Close-up on clean glowing skin. Dialogue: \"My skin has literally never been this smooth. This serum melts in instantly and leaves the perfect glass-skin finish. You need this!\"",
    whyThisWorks: [
      "Showing the actual dropper application creates high product authenticity and trust.",
      "Sunlit vanity backdrop highlights skin clarity and the serum's dewy glow perfectly.",
      "Using popular terms like \"glass-skin finish\" immediately hooks beauty-focused social scrollers."
    ]
  }
};
