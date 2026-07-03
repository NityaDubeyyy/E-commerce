export interface UgcAdItem {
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

export const ugcAdsData: Record<string, UgcAdItem> = {
  "ugc-creator-explains-social-selling-service": {
    id: 1,
    slug: "ugc-creator-explains-social-selling-service",
    title: "UGC creator explains social selling service benefits from office desk",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/ugc-ads/ugc-creator-explains-social-selling-service-thumb.webp",
    platform: "YouTube",
    category: "SaaS",
    duration: "8s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "A business offers a specialized service that helps companies with their online social engagement and lead generation efforts. They create and manage professional online personas to interact authentically within specific industry segments.",
      "This service is ideal for B2B companies struggling to maintain a consistent and effective social selling presence, especially those whose sales teams are too busy with core responsibilities. It targets businesses looking for warm leads and genuine connections rather than cold outreach.",
      "The video format is effective because it allows for a direct, relatable explanation of a complex service. A UGC creator can convey trustworthiness and expertise, making the solution feel accessible and understandable to potential clients."
    ],
    prompt: "UGC creator, mid-30s woman with professional attire, sitting at a modern desk with a laptop open, bright office lighting, filmed with iPhone front camera, chest-up medium shot. She looks directly at the camera with a confident, engaging smile and gestures subtly with her hands. Dialogue: \"Your sales team can't effectively engage on social media for sales? Ours can. We get you real engagement and interest, not just cold outreach.\" She nods confidently at the end. No music, No logo, no text on screen.",
    whyThisWorks: [
      "The hook of a UGC creator directly addressing a common business challenge immediately grabs attention. The relatable scenario of a sales team struggling with social selling resonates with the target audience, making the viewer feel understood.",
      "The visual choice of a professional yet approachable setting, like an office desk with a laptop, enhances the credibility of the message. The chest-up shot and direct eye contact create a personal connection, making the information feel more trustworthy and less like a traditional advertisement. Subtle hand gestures add to the natural, conversational tone.",
      "This video is well-suited for platforms like YouTube because it provides a clear, concise explanation of a service. The direct address and problem-solution format are effective for educating potential clients and driving interest, encouraging them to learn more about how the service can benefit their business."
    ]
  },
  "ugc-creator-explains-ai-business-efficiency": {
    id: 2,
    slug: "ugc-creator-explains-ai-business-efficiency",
    title: "UGC creator gestures subtly, explaining AI for business efficiency",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/ugc-ads/ugc-creator-explains-ai-business-efficiency-thumb.webp",
    platform: "Instagram",
    category: "Professional Services",
    duration: "8s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "This video features a UGC creator explaining the strategic benefits of integrating artificial intelligence into day-to-day business operations. It aims to demystify AI tools and showcase how they optimize overall operational workflows.",
      "The solution is targeted at business managers, small agency owners, and operations directors looking to scale productivity. By highlighting tangible time savings, it addresses the universal pain point of manual bottlenecks.",
      "A vertical format combined with natural lighting makes this ad highly native to social feeds. The presentation feels like a peer-to-peer recommendation rather than a pushy corporate pitch."
    ],
    prompt: "UGC creator, attractive female in her late 20s wearing a light blue professional shirt, clean indoor office setting, warm natural light through window, high quality 4k phone video, vertical 9:16 aspect ratio. She smiles warmly, gesturing subtly, and explains how AI automates mundane operations to boost overall team productivity. Dialogue: \"Think AI is just a trend? Think again. We integrate automated AI systems directly into your existing workflow to save you 20 hours a week.\"",
    whyThisWorks: [
      "Starting with a clarifying question hooks viewers who may be skeptical of AI hype, drawing them in to hear the direct counter-argument.",
      "Promising a specific, quantifiable benefit (\"save you 20 hours a week\") gives the pitch concrete value and makes the return on investment immediately clear.",
      "The warm natural window light and high-quality phone capture mirror authentic content that users expect in their social feeds, reducing ad fatigue."
    ]
  },
  "ugc-creator-market-intelligence-gulf-capital": {
    id: 3,
    slug: "ugc-creator-market-intelligence-gulf-capital",
    title: "UGC creator explains market intelligence for Gulf capital raises",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/ugc-ads/ugc-creator-market-intelligence-gulf-capital-thumb.webp",
    platform: "Instagram",
    category: "Professional Services",
    duration: "8s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "This example highlights how specialized research and localized market insights facilitate funding rounds in the GCC. The speaker addresses the critical gap between international startup models and regional investor expectations.",
      "The content caters directly to high-growth startup founders, investment teams, and business consultants aiming to expand or secure funding in the Middle East region.",
      "Using a professional, corporate backdrop of skyscrapers helps establish authority and industry trust immediately, matching the premium standards of capital markets."
    ],
    prompt: "UGC creator, professional male in his early 30s, crisp blue dress shirt, modern corporate office background with skyscrapers seen through window, clean lighting, vertical aspect ratio, shot on iPhone 15. He speaks confidently about capital markets and investment structures in the Gulf region. Dialogue: \"Raising capital in the Gulf region requires deep local market intelligence. We connect top-tier founders with active regional investors seamlessly.\"",
    whyThisWorks: [
      "Positioning local knowledge as a prerequisite for success immediately establishes the service's high niche value and relevance.",
      "The modern corporate backdrop functions as visual proof of the speaker's industry status, matching the standard of professional finance advice.",
      "Focusing on the connection between founders and active regional investors outlines a simple, direct solution to a challenging process."
    ]
  },
  "ugc-creator-explains-customer-growth-strategy": {
    id: 4,
    slug: "ugc-creator-explains-customer-growth-strategy",
    title: "UGC creator explains customer growth strategy at modern desk",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/ugc-ads/ugc-creator-explains-customer-growth-strategy-thumb.webp",
    platform: "Instagram",
    category: "Ecommerce",
    duration: "8s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "This ad explains how ecommerce brands can escape the trap of rising acquisition costs. The creator highlights the importance of customer retention and smart automated marketing models over basic paid traffic.",
      "Designed specifically for retail brands, direct-to-consumer store owners, and growth marketers looking to increase their customer lifetime value (LTV).",
      "Filmed in a relaxed, minimalist home studio, the style matches the aesthetic of successful independent ecommerce merchants, cultivating immediate rapport."
    ],
    prompt: "UGC creator, woman in her early 30s wearing a comfortable green sweater, sitting in a bright modern studio apartment, minimalist design, soft ring light, vertical aspect ratio. She holds a tablet and walks the viewer through an ecommerce scale-up strategy. Dialogue: \"If your ecommerce brand has hit a growth ceiling, you don't need more ads. You need a retention model that drives repeat purchases automatically.\"",
    whyThisWorks: [
      "Addressing the universal ecommerce pain point (\"growth ceiling\" and expensive ads) hooks target store owners who are experiencing high acquisition costs.",
      "The visual of the creator using a tablet mimics a direct tutorial or training session, encouraging viewers to keep watching for actionable tips.",
      "The casual home-studio atmosphere feels authentic, positioning the host as a helpful peer offering genuine operational advice."
    ]
  },
  "ugc-creator-explains-comprehensive-insurance": {
    id: 5,
    slug: "ugc-creator-explains-comprehensive-insurance",
    title: "UGC creator explains comprehensive insurance solutions from an office desk",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/explainer-videos/ugc-creator-explains-custom-software-solutions-thumb.webp",
    platform: "Instagram",
    category: "Fintech Apps",
    duration: "8s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "An explainer focusing on how modern mobile software makes searching for insurance clear and user-friendly. The presenter breaks down the old frustrations of insurance policies into accessible solutions.",
      "This approach is perfect for fintech startups, insurance tech platforms, and digital brokers trying to appeal to younger consumers or busy professionals.",
      "A clean office desk setting combined with friendly, positive delivery turns what is traditionally a boring topic into a fast, engaging digital product pitch."
    ],
    prompt: "UGC creator, friendly professional male in mid-30s, sitting at office desk, bright background, vertical video, clear high-definition audio. He explains the complexity of insurance structures and how a simplified fintech app makes coverage accessible. Dialogue: \"Insurance policies don't have to be a maze of fine print. Our app puts comprehensive coverage options in the palm of your hand in 5 minutes.\"",
    whyThisWorks: [
      "Contrasting the typical frustration of insurance (\"maze of fine print\") with a clear, fast solution captures immediate interest.",
      "The \"5 minutes\" time constraint makes the application process feel frictionless and easy to start right away.",
      "The speaker's bright, confident presentation style helps lower the barrier of entry for complex financial decisions."
    ]
  },
  "real-estate-agent-modern-apartment-entrance": {
    id: 6,
    slug: "real-estate-agent-modern-apartment-entrance",
    title: "Real-estate agent gestures to modern apartment building entrance",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/explainer-videos/real-estate-credit-insurance-explainer-thumb.webp",
    platform: "Facebook",
    category: "Real Estate",
    duration: "8s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "This outdoor property ad showcases modern residential apartments while outlining custom mortgage and home loan solutions. It connects premium architecture with affordable financing options.",
      "Ideal for property developers, local real estate firms, and mortgage brokers looking to capture the attention of prospective first-time homebuyers.",
      "Filmed in a sunny outdoor setting, the bright visual backdrop of premium glass and steel panels acts as a powerful aspirational hook."
    ],
    prompt: "Real estate agent, professional female in early 30s, smart casual business dress, standing outdoors in front of a sleek modern luxury residential building entrance, sunny afternoon lighting, cinematic hand-held vertical look. She gestures to the building while explaining home loan rates. Dialogue: \"Looking to unlock your dream home? Let us walk you through rates that actually fit your monthly budget, with zero hidden fees.\"",
    whyThisWorks: [
      "Using the exterior of a beautiful modern apartment building immediately draws in people looking for home-buying inspiration.",
      "The focus on transparent rates with \"zero hidden fees\" addresses the primary concern of home buyers who fear unexpected transaction costs.",
      "A hand-held, outdoor look feels dynamic, active, and keeps the presentation highly conversational."
    ]
  },
  "ugc-creator-speaks-confidentially-ai-sales": {
    id: 7,
    slug: "ugc-creator-speaks-confidentially-ai-sales",
    title: "UGC creator speaks confidently about AI boosting sales",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/ugc-educational/explainer-instructor-business-viability-reports-thumb.webp",
    platform: "TikTok",
    category: "Marketing Agency",
    duration: "8s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "This example highlights how automated outbound sales models outperform old cold outreach strategies. The speaker uses a casual, insider tone to recommend a software transformation.",
      "Aimed at agency owners, B2B sales development reps, and marketing teams looking to automate their lead pipeline.",
      "Showing real-time charts on dual monitors in the background subtly implies data-driven success, building authority without relying on text banners."
    ],
    prompt: "UGC creator, male in late 20s, casual blue shirt, sitting in front of dual computer monitors showing real-time analytics charts and graphs, warm interior home office lighting, vertical 9:16 crop. He addresses the viewer directly about scaling outbound sales with AI engines. Dialogue: \"We replaced our outbound sales team with an AI lead generation system. Sales immediately climbed by 40% in just 30 days.\"",
    whyThisWorks: [
      "Sharing a personal case study (\"We replaced our team...\") frames the product as a proven, highly successful solution rather than just theory.",
      "Listing direct metrics (\"climbed by 40% in just 30 days\") acts as powerful social proof that triggers commercial curiosity.",
      "Active monitors showing analytics charts provide subtle background cues of data-backed authority."
    ]
  },
  "ugc-creator-explains-video-production-services": {
    id: 8,
    slug: "ugc-creator-explains-video-production-services",
    title: "UGC creator explains video production services in modern office",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/explainer-videos/hr-solutions-explainer-video-professional-services-thumb.webp",
    platform: "TikTok",
    category: "Marketing Agency",
    duration: "8s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "This creative agency ad addresses brands who are struggling to produce video content at scale. It offers outsourced editing as a way to maintain content output.",
      "Highly relevant for social media managers, branding directors, and content publishers looking to scale up their vertical video pipeline.",
      "A vibrant co-working background conveys creative energy and collaboration, which matches the agency profile perfectly."
    ],
    prompt: "UGC creator, male in mid-20s, wearing light blue shirt, standing in a contemporary open-plan co-working space with floor-to-ceiling glass windows, soft daylight. He explains custom video editing packages for brands. Dialogue: \"If your brand needs high-converting video edits but you don't have the in-house creative bench, our editors have got you covered.\"",
    whyThisWorks: [
      "Identifying the primary challenge (\"don't have the in-house creative bench\") instantly segments and engages qualified business leads.",
      "Offering a clear outsourcing solution makes the scaling process feel manageable and stress-free for branding managers.",
      "The modern glass-walled co-working layout communicates scale, professionalism, and creative capabilities."
    ]
  },
  "ugc-creator-holds-paper-roll-warehouse": {
    id: 9,
    slug: "ugc-creator-holds-paper-roll-warehouse",
    title: "UGC creator holds up paper roll in warehouse aisle",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/ugc-product-demos/ugc-creator-anatomical-mens-underwear-demo-thumb.webp",
    platform: "Instagram",
    category: "B2B Industrial Supplies",
    duration: "8s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "This B2B ad targets merchants struggling with shipping delays and supply chain logjams. The host stands inside a distribution center to show stock readiness.",
      "Targets supply managers, warehouse directors, and ecommerce operators who rely on reliable packaging partners.",
      "Filmed in a warehouse setting, the physical inventory in the background serves as direct visual proof of stock availability."
    ],
    prompt: "UGC creator, man in his early 30s, casual wear, standing in a warehouse aisle with industrial shelving in the background, holding a roll of paper packaging material. Natural warehouse lighting, vertical frame. Dialogue: \"Struggling to find reliable packaging suppliers that ship next-day? We keep all custom sizes fully stocked and ready to go.\"",
    whyThisWorks: [
      "Addressing supplier reliability and shipping speeds hits a major logistics pain point for active sellers.",
      "The host holding the product roll directly demonstrates the tactile reality of the supplies they keep in stock.",
      "The warehouse backdrop conveys immediate operational credibility, confirming that the vendor has local inventory ready to ship."
    ]
  },
  "ugc-creator-explains-video-design-services": {
    id: 10,
    slug: "ugc-creator-explains-video-design-services",
    title: "UGC creator explains video design services at a desk",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/ugc-product-demos/ugc-creator-explains-website-development-benefits-thumb.webp",
    platform: "TikTok",
    category: "SaaS",
    duration: "8s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "This SaaS tool ad outlines how pre-built templates remove the tedious overhead of starting video designs from scratch. The presenter emphasizes efficiency and speed.",
      "Perfect for digital designers, social media editors, and marketing teams who need to generate multiple creative directions quickly.",
      "A creative desk space layout with architectural sketchpads sets a professional design context that resonates with design leaders."
    ],
    prompt: "UGC creator, male in late 20s, dark t-shirt, sitting at a creative workspace desk with layout sketchpads and dual screens visible, warm background light, vertical. He explains how AI video templates save designers hundreds of hours. Dialogue: \"Designing video ads from scratch is dead. Use these pre-built, high-converting templates and ship in minutes.\"",
    whyThisWorks: [
      "A controversial hook (\"Designing video ads from scratch is dead\") prompts immediate user interest and curiosity.",
      "Presenting a transition from hours of work to \"ship in minutes\" promises a highly attractive efficiency boost.",
      "The creative studio background appeals to designers by mirroring a premium workspace environment."
    ]
  },
  "ugc-creator-shares-game-designs": {
    id: 11,
    slug: "ugc-creator-shares-game-designs",
    title: "UGC creator shares new game designs and book platform",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/ugc-videos/ugc-creator-gaming-controller-new-channel-thumb.webp",
    platform: "YouTube",
    category: "Content Creator",
    duration: "8s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "An ad highlighting a marketplace platform for digital creators, game assets, and book covers. The presenter speaks from a gamer setup, addressing the creator community.",
      "Geared towards indie game developers, digital illustrators, and book authors looking to monetize their creations or find affordable assets.",
      "The classic gamer RGB lighting setup appeals directly to digital creators, fitting naturally into their social media feeds."
    ],
    prompt: "UGC creator, enthusiastic male gamer in early 20s, sitting in a gaming chair, RGB neon background lights, holding a controller, clear audio. He reviews an online library app for creators. Dialogue: \"I found this platform that lets creators share game assets and book designs with zero commission fees.\"",
    whyThisWorks: [
      "The value hook (\"zero commission fees\") speaks directly to independent creators who want to keep more of their revenue.",
      "The gamer aesthetic is highly optimized to capture the attention of digital builders and gamers.",
      "The casual \"I found this platform\" approach frames the recommendation as a friendly tip rather than a hard sell."
    ]
  },
  "ugc-creator-promotes-media-platform": {
    id: 12,
    slug: "ugc-creator-promotes-media-platform",
    title: "UGC creator promotes media platform with engaging smile",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/ugc-videos/ugc-creator-announces-animated-youtube-series-thumb.webp",
    platform: "YouTube",
    category: "Content Creator",
    duration: "8s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "This showcase focuses on a media distribution platform built specifically for artists. The presenter calls out typical payment grievances creators face on major hosting platforms.",
      "Aims to convert independent animators, voice talent, and video editors to join a new syndication ecosystem.",
      "Using a desk microphone setup positions the speaker as an active podcaster or creator, building immediate credibility."
    ],
    prompt: "UGC creator, male in late 20s, sitting in front of a desk microphone, clean acoustic setup background, bright studio lighting, vertical frame. He speaks about a new media platform for distributing independent animated shorts. Dialogue: \"If you're an indie animator looking for a platform that respects your copyright and pays creators fairly, check this out.\"",
    whyThisWorks: [
      "Directly addressing issues of copyright and fair pay aligns with core concerns of the creative community.",
      "The microphone and studio lighting establish a high quality, professional content production tone.",
      "The call to action (\"check this out\") is natural, encouraging direct conversion without being overly pushy."
    ]
  },
  "ugc-creator-winks-cocktail-shaker": {
    id: 13,
    slug: "ugc-creator-winks-cocktail-shaker",
    title: "UGC creator winks, holding a cocktail shaker in a modern kitchen",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/beauty-ugc-videos/ugc-creator-hair-care-product-demo-bathroom-thumb.webp",
    platform: "Instagram",
    category: "Travel & Hospitality",
    duration: "8s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "This hospitality ad targets foodies and home mixology fans. The host showcases how premium mixers elevate basic drinks, using a clean kitchen setting.",
      "Ideal for organic food brands, premium beverage makers, and lifestyle hospitality groups looking to drive digital sales.",
      "The kitchen setting evokes domestic warmth and cleanliness, creating an ideal showcase for food and beverage products."
    ],
    prompt: "UGC creator, charismatic male in late 20s, holding a silver cocktail shaker in a modern kitchen setup with marble countertops, warm cozy lighting, vertical video. He winks and shares a secret cocktail recipe. Dialogue: \"The secret to a perfect summer cocktail isn't the alcohol - it's the premium organic mixers. Here's how to make one.\"",
    whyThisWorks: [
      "A hook that challenges standard assumptions (\"isn't the alcohol - it's the mixers\") encourages viewers to keep watching.",
      "The kitchen backdrop acts as natural context for home food preparation, adding credibility to the recipe.",
      "An engaging presentation style with a wink adds personality and makes the video memorable."
    ]
  },
  "ugc-creator-promotes-educational-courses": {
    id: 14,
    slug: "ugc-creator-promotes-educational-courses",
    title: "UGC creator enthusiastically promotes educational courses to viewers",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/ugc-educational/ugc-creator-medical-board-exam-prep-tips-thumb.webp",
    platform: "TikTok",
    category: "Education",
    duration: "8s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "This ad promotes an online training app or course platform. The instructor uses a classroom backdrop to present online tools as a solution to long hours of text study.",
      "Perfect for EdTech startups, online course creators, and university programs looking to attract modern students.",
      "The classroom setting serves as a visual signal for academic topics, reinforcing the education theme of the ad."
    ],
    prompt: "UGC creator, male in early 30s, classroom setting with a blackboard in the background, bright white lighting, vertical. He explains how to prepare for board exams efficiently using online study modules. Dialogue: \"Stop cramming textbooks for 12 hours. These micro-lessons will help you master the key exam concepts in under a week.\"",
    whyThisWorks: [
      "Telling students to stop doing something they hate (\"cramming textbooks\") immediately grabs their attention.",
      "Promising a faster path to success (\"under a week\") makes the training app feel highly effective and valuable.",
      "A blackboard backdrop instantly indicates the educational nature of the content to the viewer."
    ]
  },
  "ugc-creator-smiles-boat-diving": {
    id: 15,
    slug: "ugc-creator-smiles-boat-diving",
    title: "UGC creator smiles on boat, promotes diving adventures",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/ugc-product-demos/ugc-creator-simulated-surf-experience-events-thumb.webp",
    platform: "TikTok",
    category: "Travel & Hospitality",
    duration: "8s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "A travel ad featuring a review of a marine excursion. The host speaks from the deck of a boat, creating an aspirational setting for holiday bookings.",
      "Aimed at tour operators, diving schools, and travel booking apps looking to attract adventurous vacationers.",
      "Filmed in a sunny outdoor setting with a boat deck and ocean backdrop, the visuals act as a strong hook for travel enthusiasts."
    ],
    prompt: "UGC creator, fit male in late 20s, wearing swimwear, sitting on the deck of a boat under bright midday sun, ocean in the background, vertical action-camera look. He shares details of a marine diving excursion. Dialogue: \"This was hands down the best diving package I've ever booked. We swam with sea turtles and explored deep reef caves!\"",
    whyThisWorks: [
      "The boat deck and sunny ocean backdrop immediately appeal to people planning their next vacation.",
      "Using enthusiastic praise (\"best diving package I've ever booked\") acts as powerful, authentic word-of-mouth social proof.",
      "The vertical action-camera style makes the adventure feel close and immediate, encouraging travel bookings."
    ]
  },
  "ugc-creator-smiles-promotes-online-store": {
    id: 16,
    slug: "ugc-creator-smiles-promotes-online-store",
    title: "UGC creator smiles and promotes an online store for unique finds",
    thumbnail: "https://nfveejwqdwexfyxrfwin.supabase.co/storage/v1/object/public/examples-videos/ugc-videos/ugc-creator-introduces-content-on-tiktok-thumb.webp",
    platform: "Instagram",
    category: "Ecommerce",
    duration: "8s",
    aspectRatio: "9:16",
    language: "English (US)",
    description: [
      "This shopping ad highlights a platform for vintage clothing and unique items. The host recommends the service by focusing on global shipping options.",
      "Perfect for fashion marketplaces, dropshipping companies, and retail brands looking to highlight their catalog and global shipping.",
      "A modern wardrobe background sets a styling context that fits the vintage fashion topic of the ad."
    ],
    prompt: "UGC creator, stylish male in mid-20s, in front of a modern wardrobe or shelves with decorative plants, natural indoor window lighting, vertical. He smiles and presents an online shopping app. Dialogue: \"I found this app that curates unique vintage apparel from independent makers, and it ships globally for free.\"",
    whyThisWorks: [
      "The visual of a wardrobe suggests apparel topics, capturing fashion fans early.",
      "A double offer (\"unique vintage apparel\" and \"ships globally for free\") makes the platform highly attractive.",
      "A conversational approach makes the app recommendation feel like a trusted tip from a friend."
    ]
  }
};
