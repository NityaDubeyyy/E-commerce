export interface ExplainerVideoItem {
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

export const explainerVideosData: Record<string, ExplainerVideoItem> = {
  "ai-saas-product-explainer-dashboard": {
    id: 1,
    slug: "ai-saas-product-explainer-dashboard",
    title: "AI SaaS product explainer with dashboard walkthrough",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/explainer-videos/ai-saas-product-explainer-dashboard-thumb.webp",
    platform: "YouTube",
    category: "SaaS",
    duration: "12s",
    aspectRatio: "16:9",
    language: "English (US)",
    description: [
      "This explainer video breaks down a complex AI analytics platform into digestible visual segments, walking viewers through the dashboard interface and key features.",
      "Perfect for B2B SaaS companies, enterprise software vendors, and AI startups looking to simplify their value proposition for decision makers.",
      "The clean motion graphics and professional voiceover establish credibility while maintaining viewer engagement throughout the explanation."
    ],
    prompt: "Explainer video for AI analytics SaaS platform. Clean motion graphics showing dashboard interface with data visualizations. Smooth transitions between feature highlights: real-time analytics, AI predictions, and automated reports. Professional male voiceover, corporate blue color scheme, 16:9 aspect ratio. Dialogue: \"Transform your data into actionable insights with our AI-powered analytics platform. Track performance in real-time, predict trends before they happen, and automate your reporting workflow.\"",
    whyThisWorks: [
      "The structured feature walkthrough helps viewers understand complex software capabilities without overwhelming them with technical jargon.",
      "Motion graphics create visual interest while reinforcing key messages about automation and intelligence.",
      "The professional tone and corporate aesthetic builds trust with B2B buyers who expect polished marketing materials."
    ]
  },
  "fintech-app-onboarding-explainer": {
    id: 2,
    slug: "fintech-app-onboarding-explainer",
    title: "Fintech mobile app onboarding flow explainer",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/explainer-videos/fintech-app-onboarding-explainer-thumb.webp",
    platform: "Instagram",
    category: "Fintech",
    duration: "10s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "This mobile-first explainer demonstrates a fintech app's seamless onboarding process, showing how users can get started in under a minute.",
      "Ideal for neobanks, payment apps, and investment platforms targeting younger demographics who expect frictionless digital experiences.",
      "The vertical format and quick pacing match social media consumption patterns while clearly communicating the app's ease of use."
    ],
    prompt: "Explainer video for fintech mobile app onboarding. Show smartphone mockup with app screens transitioning smoothly: account creation, identity verification, funding options. Gradient purple and green color scheme, floating UI elements, vertical 9:16 format. Female voiceover with friendly tone. Dialogue: \"Open your account in 60 seconds. Just snap your ID, link your bank, and start investing today. No paperwork, no waiting.\"",
    whyThisWorks: [
      "Demonstrating speed and simplicity directly addresses the frustration users feel with traditional banking onboarding processes.",
      "The modern gradient aesthetic appeals to tech-savvy millennials and Gen Z who associate these visuals with innovation.",
      "Showing the actual app flow reduces signup anxiety by letting viewers preview exactly what to expect."
    ]
  },
  "healthcare-platform-patient-journey-explainer": {
    id: 3,
    slug: "healthcare-platform-patient-journey-explainer",
    title: "Healthcare platform patient journey explainer",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/explainer-videos/healthcare-platform-patient-journey-explainer-thumb.webp",
    platform: "Facebook",
    category: "Healthcare",
    duration: "15s",
    aspectRatio: "1:1",
    language: "English (US)",
    description: [
      "This healthcare explainer video illustrates the complete patient journey from appointment booking to follow-up care, emphasizing convenience and accessibility.",
      "Designed for telehealth platforms, hospital networks, and health tech companies looking to build trust with patients hesitant about digital healthcare.",
      "The warm, approachable animation style softens the clinical nature of healthcare while maintaining professionalism."
    ],
    prompt: "Explainer video for healthcare platform showing patient journey. Soft 2D animation with diverse patient characters: booking appointment on phone, video consultation with doctor, receiving prescription notification, scheduling follow-up. Warm teal and coral color palette, calming background music. Square 1:1 format for social feeds. Voiceover: \"Your health journey, simplified. Book appointments, consult with doctors, and manage prescriptions all from one app. Healthcare that comes to you.\"",
    whyThisWorks: [
      "Showing diverse patient characters helps viewers see themselves in the experience, increasing relatability and trust.",
      "The soft animation style creates emotional warmth that helps overcome the cold, clinical associations many have with healthcare technology.",
      "Walking through the complete journey demonstrates comprehensive care rather than isolated features."
    ]
  },
  "ecommerce-shipping-process-explainer": {
    id: 4,
    slug: "ecommerce-shipping-process-explainer",
    title: "E-commerce shipping and fulfillment process explainer",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/explainer-videos/ecommerce-shipping-process-explainer-thumb.webp",
    platform: "TikTok",
    category: "E-commerce",
    duration: "8s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "This fast-paced explainer breaks down the fulfillment process from order placement to doorstep delivery, building customer confidence in shipping reliability.",
      "Perfect for DTC brands, logistics platforms, and e-commerce merchants looking to reduce cart abandonment caused by shipping concerns.",
      "The snappy editing style and clear iconography make complex logistics feel simple and trustworthy."
    ],
    prompt: "Explainer video for e-commerce fulfillment process. Isometric 3D animation showing: order confirmation icon, warehouse package processing, delivery truck route, doorstep delivery. Fast transitions with satisfying motion design. Bold orange and white color scheme, vertical 9:16. Energetic male voiceover: \"From click to doorstep in 48 hours. We pack it, track it, and deliver it with care. Free shipping on orders over $50.\"",
    whyThisWorks: [
      "Visualizing the fulfillment chain demystifies the shipping process and builds confidence that orders will arrive safely.",
      "The 48-hour delivery promise creates urgency while addressing a primary concern in online shopping decisions.",
      "Mentioning free shipping threshold encourages larger cart sizes while feeling like a customer benefit."
    ]
  },
  "cybersecurity-solution-threat-detection-explainer": {
    id: 5,
    slug: "cybersecurity-solution-threat-detection-explainer",
    title: "Cybersecurity threat detection solution explainer",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/explainer-videos/cybersecurity-solution-threat-detection-explainer-thumb.webp",
    platform: "YouTube",
    category: "Cybersecurity",
    duration: "14s",
    aspectRatio: "16:9",
    language: "English (US)",
    description: [
      "This technical explainer video simplifies complex threat detection concepts, showing how the platform identifies and neutralizes cyber threats in real-time.",
      "Built for enterprise security vendors, managed service providers, and IT consultancies pitching to CISOs and security teams.",
      "Dark-themed visuals with tech-forward animations establish authority while making abstract security concepts tangible."
    ],
    prompt: "Explainer video for cybersecurity threat detection platform. Dark interface theme with neon accent highlights. Animated visualization of network traffic, threat identification with red alerts, automated quarantine process, resolved status with green checkmarks. Cinematic transitions, 16:9 widescreen. Authoritative voiceover: \"Detect threats before they strike. Our AI scans millions of signals per second, isolates suspicious activity, and neutralizes attacks automatically. Enterprise protection, zero downtime.\"",
    whyThisWorks: [
      "The dark theme with neon accents aligns with cybersecurity industry aesthetics, signaling expertise to technical buyers.",
      "Showing the threat-to-resolution pipeline demonstrates comprehensive protection rather than just detection capabilities.",
      "Emphasizing automation and zero downtime addresses the key concerns of enterprise security decision makers."
    ]
  },
  "edtech-learning-platform-features-explainer": {
    id: 6,
    slug: "edtech-learning-platform-features-explainer",
    title: "EdTech online learning platform features explainer",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/explainer-videos/edtech-learning-platform-features-explainer-thumb.webp",
    platform: "YouTube",
    category: "Education",
    duration: "11s",
    aspectRatio: "16:9",
    language: "English (US)",
    description: [
      "This educational platform explainer highlights key features like interactive lessons, progress tracking, and personalized learning paths.",
      "Designed for EdTech startups, online course providers, and corporate training platforms looking to showcase their learning experience.",
      "Bright, engaging visuals maintain attention while clearly communicating the platform's unique value propositions."
    ],
    prompt: "Explainer video for online learning platform. Bright, colorful 2D animation with student character navigating through: course library, interactive video lesson, quiz completion with score, progress dashboard, certificate achievement. Cheerful background music, 16:9 format. Encouraging female voiceover: \"Learn at your own pace with interactive courses, real-time feedback, and personalized recommendations. Track your progress and earn certificates that matter.\"",
    whyThisWorks: [
      "Following a student through the complete learning journey helps prospects envision their own success on the platform.",
      "Showing certificates at the end provides tangible proof of outcome and value for career-focused learners.",
      "The bright, encouraging tone makes learning feel accessible and enjoyable rather than intimidating."
    ]
  },
  "real-estate-virtual-tour-explainer": {
    id: 7,
    slug: "real-estate-virtual-tour-explainer",
    title: "Real estate virtual tour platform explainer",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/explainer-videos/real-estate-virtual-tour-explainer-thumb.webp",
    platform: "Facebook",
    category: "Real Estate",
    duration: "10s",
    aspectRatio: "16:9",
    language: "English (US)",
    description: [
      "This real estate tech explainer demonstrates how virtual tours allow buyers to explore properties remotely, saving time for both agents and clients.",
      "Ideal for proptech platforms, real estate agencies, and property management companies looking to modernize their showing process.",
      "Premium visuals and smooth camera movements convey the quality of the virtual tour experience itself."
    ],
    prompt: "Explainer video for real estate virtual tour platform. Cinematic 3D walkthrough of luxury property interior: living room, kitchen, bedroom, outdoor patio. Split screen showing agent and buyer on video call with tour controls. Elegant transitions, warm lighting, 16:9 aspect ratio. Professional voiceover: \"Tour properties from anywhere in the world. Interactive 3D walkthroughs, live agent guidance, and instant scheduling. Find your dream home without leaving yours.\"",
    whyThisWorks: [
      "The cinematic property footage showcases the visual quality buyers can expect from the virtual tour experience.",
      "Showing the split-screen consultation demonstrates the personal service element that sets the platform apart from static listings.",
      "Emphasizing convenience appeals to busy professionals and remote buyers who value time efficiency."
    ]
  },
  "hr-software-employee-management-explainer": {
    id: 8,
    slug: "hr-software-employee-management-explainer",
    title: "HR software employee management suite explainer",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/explainer-videos/hr-software-employee-management-explainer-thumb.webp",
    platform: "YouTube",
    category: "HR Tech",
    duration: "13s",
    aspectRatio: "16:9",
    language: "English (US)",
    description: [
      "This HR software explainer walks through core modules including onboarding, time tracking, performance reviews, and payroll integration.",
      "Created for HR tech vendors, workforce management platforms, and enterprise software companies targeting HR directors and people operations teams.",
      "Clean interface mockups and workflow animations demonstrate ease of use and integration capabilities."
    ],
    prompt: "Explainer video for HR management software suite. Clean flat design showing dashboard modules: employee onboarding checklist, time tracking calendar, performance review forms, payroll processing workflow. Smooth transitions between features, professional blue and gray color scheme, 16:9 format. Confident voiceover: \"Streamline your entire HR workflow in one platform. From onboarding to payroll, automate the busywork so you can focus on your people.\"",
    whyThisWorks: [
      "Showing all modules together communicates comprehensive functionality and reduces concerns about needing multiple tools.",
      "The focus on automation addresses HR professionals' core pain point of being overwhelmed with administrative tasks.",
      "Professional design aesthetic builds confidence that the software will integrate well with existing enterprise systems."
    ]
  },
  "food-delivery-app-ordering-explainer": {
    id: 9,
    slug: "food-delivery-app-ordering-explainer",
    title: "Food delivery app ordering experience explainer",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/explainer-videos/food-delivery-app-ordering-explainer-thumb.webp",
    platform: "TikTok",
    category: "Food & Beverage",
    duration: "8s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "This vibrant explainer showcases the food ordering experience from restaurant browsing to delivery tracking, making viewers hungry to download.",
      "Perfect for food delivery startups, restaurant aggregators, and ghost kitchen platforms competing for market share.",
      "Mouth-watering food visuals combined with sleek app animations create desire while demonstrating functionality."
    ],
    prompt: "Explainer video for food delivery app. Vibrant animation showing: app home screen with restaurant options, menu browsing with dish photos, cart checkout, real-time delivery tracking with driver location. Colorful food imagery, playful bouncy animations, vertical 9:16. Upbeat voiceover: \"Craving something delicious? Browse local favorites, order in seconds, and track your meal all the way to your door. Dinner is just a tap away.\"",
    whyThisWorks: [
      "Appetizing food visuals trigger cravings that motivate immediate app downloads and orders.",
      "Showing the complete flow from discovery to delivery addresses the full user journey and builds confidence in the experience.",
      "The playful animation style differentiates from competitors and creates positive brand associations."
    ]
  }
};
