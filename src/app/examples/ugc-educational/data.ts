export interface UgcEducationalItem {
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

export const ugcEducationalData: Record<string, UgcEducationalItem> = {
  "ugc-creator-medical-board-exam-prep-tips": {
    id: 1,
    slug: "ugc-creator-medical-board-exam-prep-tips",
    title: "UGC creator explains medical board exam prep tips in classroom",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/ugc-educational/ugc-creator-medical-board-exam-prep-tips-thumb.webp",
    platform: "TikTok",
    category: "Education",
    duration: "8s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "This educational ad showcases a medical student or tutor giving tips on how to prepare for board exams efficiently.",
      "Perfect for exam prep companies, medical licensing platforms, and academic institutions looking to drive courses sales.",
      "A classroom blackboard backdrop reinforces the academic theme and communicates study expertise."
    ],
    prompt: "UGC creator, male in early 30s, classroom setting with a blackboard in the background, bright white lighting, vertical. He explains how to prepare for board exams efficiently using online study modules. Dialogue: \"Stop cramming textbooks for 12 hours. These micro-lessons will help you master the key exam concepts in under a week.\"",
    whyThisWorks: [
      "Starting with a counter-intuitive study tip immediately engages stressed medical students.",
      "The classroom blackboard background adds immediate educational context and visual trust.",
      "Promising a fast concept mastery (\"in under a week\") is highly appealing for busy students."
    ]
  },
  "explainer-instructor-business-viability-reports": {
    id: 2,
    slug: "explainer-instructor-business-viability-reports",
    title: "Explainer instructor teaches business viability reports",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/ugc-educational/explainer-instructor-business-viability-reports-thumb.webp",
    platform: "YouTube",
    category: "Business & Finance",
    duration: "8s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "This professional ad features an instructor explaining business viability calculations and analytics reporting systems.",
      "Ideal for business analytics tools, SaaS planning dashboards, and professional finance consulting packages.",
      "A dual monitor background showing active charts communicates solid data expertise and business authority."
    ],
    prompt: "UGC creator, male in late 20s, casual blue shirt, sitting in front of dual computer monitors showing real-time analytics charts and graphs, warm interior home office lighting, vertical 9:16 crop. He addresses the viewer directly about scaling outbound sales with AI engines. Dialogue: \"We replaced our outbound sales team with an AI lead generation system. Sales immediately climbed by 40% in just 30 days.\"",
    whyThisWorks: [
      "Focusing on real metric improvements provides immediate commercial value for business owners.",
      "Active monitors showing analytics charts provide subtle background cues of data-backed authority.",
      "A simple problem-solution format explains complex business systems in simple terms."
    ]
  },
  "ugc-creator-environmental-stewardship-tiktok-es": {
    id: 3,
    slug: "ugc-creator-environmental-stewardship-tiktok-es",
    title: "UGC creator explains environmental stewardship in Spanish",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/ugc-educational/ugc-creator-environmental-stewardship-tiktok-es-thumb.webp",
    platform: "TikTok",
    category: "Education",
    duration: "8s",
    aspectRatio: "9:16",
    language: "Spanish",
    description: [
      "This Spanish-voiced educational ad features a creator outlining environmental stewardship tips and sustainable lifestyles.",
      "Perfect for eco-friendly brands, green energy platforms, and non-profits aiming to reach Spanish-speaking demographics.",
      "Filmed with warm green outdoor backgrounds, it visually reinforces the environmental themes."
    ],
    prompt: "UGC creator, male in late 20s, standing outdoors in front of lush green trees, natural sunlight, vertical aspect ratio. He explains environmental practices in fluent Spanish with a warm smile. Dialogue: \"¿Quieres reducir tu huella de carbono de forma sencilla? Aquí tienes tres hábitos diarios que marcarán la diferencia hoy mismo.\"",
    whyThisWorks: [
      "Lush outdoor nature backdrop reinforces the sustainable theme and eco-friendly focus.",
      "Spanish dialogue connects directly with target Spanish-speaking markets with cultural relevance.",
      "Offering three simple daily habits makes sustainability feel achievable and easy to start."
    ]
  },
  "ugc-creator-explains-womens-health-services": {
    id: 4,
    slug: "ugc-creator-explains-womens-health-services",
    title: "UGC creator explains womens health services in office space",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/ugc-educational/ugc-creator-explains-womens-health-services-thumb.webp",
    platform: "Instagram",
    category: "Professional Services",
    duration: "8s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "This health services ad outlines online consulting options for women's wellness and professional clinic appointments.",
      "Caters directly to telemedicine brands, medical apps, and wellness centers seeking to onboard clients.",
      "A bright, professional clinic office environment conveys clinical trust, safety, and expertise."
    ],
    prompt: "UGC creator, female wellness advisor in early 30s, smart casual wear, sitting in a bright modern medical clinic office, soft ring lighting, vertical aspect ratio. She speaks with a professional and friendly tone. Dialogue: \"Telemedicine makes consulting with women's health specialists convenient and private. Book your initial consultation in 2 minutes.\"",
    whyThisWorks: [
      "Telemedicine convenience addresses the primary friction of taking time off for doctor visits.",
      "A professional clinic office background reinforces clinical safety, privacy, and medical trust.",
      "A direct \"book in 2 minutes\" call to action drives immediate conversion with low friction."
    ]
  }
};
