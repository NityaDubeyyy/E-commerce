export interface UgcTestimonialItem {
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

export const ugcTestimonialsData: Record<string, UgcTestimonialItem> = {
  "ugc-creator-student-tutoring-uae-exams": {
    id: 1,
    slug: "ugc-creator-student-tutoring-uae-exams",
    title: "UGC creator describes student tutoring benefits for UAE board exams",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/ugc-testimonials/ugc-creator-student-tutoring-uae-exams-thumb.webp",
    platform: "Instagram",
    category: "Education",
    duration: "8s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "This testimonial ad features a creator discussing how custom tutoring services helped their child prepare for board exams in the UAE.",
      "Perfect for tutoring services, educational apps, and test prep companies targeting parents in the Gulf region.",
      "The warm natural home setting conveys sincerity and trust, making the testimonial feel highly authentic."
    ],
    prompt: "UGC creator, mother in her late 30s, casual wear, sitting on a sofa in a modern bright living room, warm daylight, vertical aspect ratio. She speaks with a warm and relieved expression about her child's exam success. Dialogue: \"I was so stressed about my son's UAE board exams. But this online tutoring program turned everything around in just three weeks!\"",
    whyThisWorks: [
      "Relieving parental stress is a powerful emotional hook that resonates with parents looking for academic help.",
      "Focusing on the specific outcome (\"UAE board exams success\") targets a highly qualified audience segment.",
      "A home living room background makes the recommendation feel honest and sincere."
    ]
  },
  "ugc-creator-mental-health-addiction-recovery-support": {
    id: 2,
    slug: "ugc-creator-mental-health-addiction-recovery-support",
    title: "UGC creator describes mental health and addiction recovery support",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/ugc-testimonials/ugc-creator-mental-health-addiction-recovery-support-thumb.webp",
    platform: "TikTok",
    category: "Mental Health",
    duration: "8s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "This sensitive testimonial highlights the value of online mental health counseling and recovery support platforms.",
      "Ideal for wellness apps, mental health clinics, and support platforms looking to present their services with empathy.",
      "Filmed with soft interior lighting, the close-up shot focuses on direct eye contact to build trust."
    ],
    prompt: "UGC creator, woman in her mid-20s, simple casual dress, sitting in a cozy bedroom corner with soft warm lighting, vertical 9:16 aspect ratio, high quality phone camera look. She speaks softly with a sincere, hopeful expression. Dialogue: \"If you're struggling in silence, please know you don't have to. This online support platform gave me a safe space when I needed it most.\"",
    whyThisWorks: [
      "A highly empathetic hook (\"struggling in silence\") connects deeply with viewers facing emotional challenges.",
      "Soft, warm bedroom lighting matches the cozy, safe space theme of the counseling service.",
      "The creator's sincere, hopeful delivery builds high relational trust and credibility."
    ]
  },
  "ugc-creator-bedding-testimonial-sleep-well": {
    id: 3,
    slug: "ugc-creator-bedding-testimonial-sleep-well",
    title: "UGC creator describes bedding testimonial for better sleep",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/ugc-testimonials/ugc-creator-bedding-testimonial-sleep-well-thumb.webp",
    platform: "Instagram",
    category: "Home Decor",
    duration: "8s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "This lifestyle testimonial reviews a premium bamboo sheet set, highlighting sleep quality improvements.",
      "Perfect for home decor brands, organic bedding manufacturers, and DTC mattress labels seeking to drive e-commerce sales.",
      "Filmed in a beautifully decorated bedroom, it presents an aspirational yet accessible home aesthetic."
    ],
    prompt: "UGC creator, female in her late 20s, relaxed home wear, sitting on a bed with white linen sheets in a sunlit bedroom, minimalist decor, vertical aspect ratio. She smiles and touches the sheets to show softness. Dialogue: \"I used to toss and turn all night. These bamboo sheets are so soft and cooling, I'm finally sleeping through the night.\"",
    whyThisWorks: [
      "Targeting the issue of restless sleep appeals to a large audience of tired consumers looking for comfort solutions.",
      "The creator touching the sheets acts as tactile proof of the fabric's soft texture and quality.",
      "The sunlit bedroom setting reinforces the themes of morning comfort, rest, and premium sleep."
    ]
  },
  "ugc-testimonial-recovery-support-park-bench": {
    id: 4,
    slug: "ugc-testimonial-recovery-support-park-bench",
    title: "UGC creator describes recovery support testimonial from park bench",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/ugc-testimonial-recovery-support-park-bench-thumb.webp",
    platform: "Instagram",
    category: "Health & Fitness",
    duration: "8s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "This outdoor fitness testimonial shares a review of a physical recovery program that helped the creator return to active running.",
      "Designed for physical therapy clinics, recovery gear brands, and fitness programs looking to showcase real performance recovery.",
      "An outdoor park setting visually reinforces the theme of returning to nature and active running."
    ],
    prompt: "UGC creator, active male in his early 30s in athletic wear, sitting on a wooden bench in a sunny green park, natural outdoor lighting, vertical. He speaks confidently and happily about his fitness recovery. Dialogue: \"After my knee injury, I thought my running days were over. This recovery program guided me back to my first 5k pain-free!\"",
    whyThisWorks: [
      "Sharing a comeback story (\"thought my running days were over\") creates an inspiring emotional hook.",
      "The park setting provides immediate context of health, activity, and running environments.",
      "Focusing on the specific result of running a \"5k pain-free\" makes the program's value clear."
    ]
  }
};
