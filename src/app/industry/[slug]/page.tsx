import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from './page.module.css';
import Link from 'next/link';
import { notFound } from 'next/navigation';

interface PageProps {
  params: Promise<{ slug: string }>;
}

const contentData: Record<string, any> = {
  "retail-consumer-goods": {
    title: "Retail & consumer goods",
    heroTitle: "Ship catalog visuals faster",
    heroSubtitle: "Automate post-production for product images across your entire catalog, without sacrificing brand control or product accuracy.",
    heroVideo: "https://storyblok-cdn.photoroom.com/f/191576/x/07e65aec40/retail-industryanimation_1-1.mp4",
    statsTitle: "Real results from businesses like yours",
    stats: [
      { value: "89%", label: "Lower editing costs", desc: "Save time and money with AI-powered, automated photo editing." },
      { value: "+23%", label: "Conversion rate", desc: "Consistent, professional visuals drive more purchases across channels." },
      { value: "+99%", label: "Quality pass rate", desc: "Produce photos that meet brand standards across categories, every time." }
    ],
    diagramTitle: "Manual editing doesn't scale with SKU growth",
    diagramSubtitle: "Clean up product photos, enforce visual standards across partners and in-house brands, and generate channel-ready assets automatically, so you go live faster without trading speed for brand control.",
    diagramVideo: "https://storyblok-cdn.photoroom.com/f/191576/x/85096f1ec9/wire-animations-retail.mp4",
    mainFeaturesTitle: "Production-ready AI built for retail",
    mainFeaturesSubtitle: "With Photoroom's API, you can process 300 images in five minutes, and use the rest of your time to focus on what truly matters: growing your business.",
    mainFeatures: [
      { title: "Automate image post-production", desc: "Process thousands of images through automated workflows that handle background removal, resizing, and additional edits to enable your team ship catalog-ready photos faster.", icon: "https://storyblok-cdn.photoroom.com/f/191576/96x96/d6d1a0d530/icon_flash.webp" },
      { title: "Enforce brand standards at scale", desc: "Apply brand templates, backgrounds, positioning rules, and visual guidelines automatically across every product and channel to keep your catalog consistent and drive conversions.", icon: "https://storyblok-cdn.photoroom.com/f/191576/96x96/b10328af69/icon_consistency_2x.webp" },
      { title: "Keep products true to life", desc: "Improve image quality at scale without altering colors, textures, or other product details. Photoroom preserves product accuracy, matching your visuals with the real product to reduce returns and build buyer trust.", icon: "https://storyblok-cdn.photoroom.com/f/191576/96x96/2d812c33c5/icon_shield_check_2x.webp" }
    ],
    subFeaturesTitle: "More AI product photography features for retail brands",
    subFeatures: [
      { title: "Generate product angles", desc: "Create front, back, side, and detail shots from a single image. Give shoppers the complete view that builds trust & drives conversions.", icon: "https://storyblok-cdn.photoroom.com/f/191576/256x256/38b6acd0a6/create_virtual_model_card_icon.webp" },
      { title: "Create studio-quality shots", desc: "Fix blurry, dark, or poorly lit images so you don't have to reject seller uploads. Improve low-resolution photos in one click.", icon: "https://storyblok-cdn.photoroom.com/f/191576/72x72/bd6f3219d3/adjust.webp" },
      { title: "Position items in frame", desc: "Center and align products automatically for a uniform catalog. No more off-center compositions across thousands of listings.", icon: "https://storyblok-cdn.photoroom.com/f/191576/256x256/776f1c92ec/black_background_icon.webp" },
      { title: "Analyze QA", desc: "Automatically flag non-compliant images before they go live. Score lighting, cropping, and more against your custom guidelines at scale via the API.", icon: "https://storyblok-cdn.photoroom.com/f/191576/512x512/94f7253c7f/auto-qa-icon.webp" },
      { title: "Use customizable templates", desc: "Access pre-made templates or build your own presets to standardize edits across thousands of images in one click.", icon: "https://storyblok-cdn.photoroom.com/f/191576/512x512/d932971384/photo-composition-icon.webp" },
      { title: "Erase photo backgrounds", desc: "Remove any background in just one click and replace it with a studio-quality backdrop.", icon: "https://storyblok-cdn.photoroom.com/f/191576/72x72/6cb0526520/remove_background.webp" },
      { title: "Automate workflows (API)", desc: "Save time with product image production by connecting Photoroom’s API directly with your website or marketplace.", icon: "https://storyblok-cdn.photoroom.com/f/191576/72x72/98488a56b5/code.webp" },
      { title: "Edit images in batches", desc: "Save time by batch editing hundreds of images via Web app or API. Apply the same backgrounds, effects, or resizing options in just a few clicks.", icon: "https://storyblok-cdn.photoroom.com/f/191576/72x72/b615de06f7/batch.webp" },
      { title: "Scale without building", desc: "Access continuous AI model improvements and new features without spending on engineering resources or maintenance costs.", icon: "https://storyblok-cdn.photoroom.com/f/191576/512x512/94f7253c7f/auto-qa-icon.webp" }
    ],
    tutorialBadge: "API tutorial",
    tutorialTitle: "Enforce brand guidelines across product images",
    tutorialDesc: "The Image Editing API removes backgrounds, centers products, and applies consistent sizing and padding, even when images come from different sources.",
    tutorialBtnText: "See the tutorial",
    tutorialBtnUrl: "https://docs.photoroom.com/tutorials/how-to-create-e-commerce-images-with-consistent-brand-guidelines",
    tutorialImg: "https://storyblok-cdn.photoroom.com/f/191576/1176x740/3c0d348474/retail_focus_block.webp",
    storiesTitle: "See why e‑commerce brands scale visual content with Photoroom",
    stories: [
      { badge: "Customer story", quote: "“We strive to achieve three main components of success when creating visuals: Speed, accuracy, and quality. Photoroom provides all three. Our images now jump off the page and are much easier for customers to browse”", authorName: "David Bartfeld", authorTitle: "Director of e‑commerce, Goodwill Baltimore", bg: "#D8DEFF", logo: "https://storyblok-cdn.photoroom.com/f/191576/240x176/afcde2966e/source_goodwill.webp", image: "https://storyblok-cdn.photoroom.com/f/191576/1066x600/ec3ccac76e/goodwill_m.webp" },
      { badge: "Customer story", quote: "“Without adopting Photoroom, we would not have been able to guarantee a constant quality level across our large image volume. We also would have missed the six-figures savings made possible by cutting the workload to a quarter through automation.”", authorName: "Matthieu Chatelain", authorTitle: "Digital Project Manager at Decathlon", bg: "#DAE2ED", logo: "https://storyblok-cdn.photoroom.com/f/191576/280x158/5a7023a40e/decathlon.webp", image: "https://storyblok-cdn.photoroom.com/f/191576/1066x600/d9db76919d/decathlon_m_.webp" }
    ]
  },
  "healthcare": {
    title: "Healthcare",
    heroTitle: "Ship clinical visuals faster",
    heroSubtitle: "Automate post-production for pharmaceutical, clinical, and medical supply imagery, ensuring compliance, safety, and brand trust.",
    heroVideo: "https://storyblok-cdn.photoroom.com/f/191576/x/07e65aec40/retail-industryanimation_1-1.mp4",
    statsTitle: "Real results from clinical businesses like yours",
    stats: [
      { value: "92%", label: "Lower image prep costs", desc: "Automate visual asset scrubbing and background removal with clinical precision." },
      { value: "+30%", label: "Patient engagement", desc: "Present health and clinical items cleanly, building immediate customer and patient trust." },
      { value: "+99%", label: "HIPAA visual compliance", desc: "Ensure secure automated asset processing for all medical catalogs." }
    ],
    diagramTitle: "Visual prep doesn't scale with catalog growth",
    diagramSubtitle: "Clean up clinical supply images, enforce standards across product lists, and generate compliant channel-ready assets automatically, so you go live faster without trading accuracy.",
    diagramVideo: "https://storyblok-cdn.photoroom.com/f/191576/x/85096f1ec9/wire-animations-retail.mp4",
    mainFeaturesTitle: "Production-ready AI built for healthcare",
    mainFeaturesSubtitle: "With Photoroom's secure APIs, process visual assets at scale in seconds, keeping focus on clinical delivery.",
    mainFeatures: [
      { title: "Automate medical post-production", desc: "Process pharmaceutical supply images through secure, automated background removal and cropping.", icon: "https://storyblok-cdn.photoroom.com/f/191576/96x96/d6d1a0d530/icon_flash.webp" },
      { title: "Enforce safety standards at scale", desc: "Apply clinical templates, solid background colors, and framing alignment to verify catalog consistency.", icon: "https://storyblok-cdn.photoroom.com/f/191576/96x96/b10328af69/icon_consistency_2x.webp" },
      { title: "Keep medicine true to life", desc: "Retain exact medical colors, textures, and product specifications to match visuals with actual stock details.", icon: "https://storyblok-cdn.photoroom.com/f/191576/96x96/2d812c33c5/icon_shield_check_2x.webp" }
    ],
    subFeaturesTitle: "More AI product photography features for healthcare catalogs",
    subFeatures: [
      { title: "Generate product angles", desc: "Show detailed front, back, and side views of pharmaceutical vials, supplies, or clinical equipment.", icon: "https://storyblok-cdn.photoroom.com/f/191576/256x256/38b6acd0a6/create_virtual_model_card_icon.webp" },
      { title: "Create studio-quality shots", desc: "Fix dimly lit healthcare and pharmacy items to align with modern web commerce designs.", icon: "https://storyblok-cdn.photoroom.com/f/191576/72x72/bd6f3219d3/adjust.webp" },
      { title: "Position items in frame", desc: "Align medical boxes and supply containers automatically in the center of the visual canvas.", icon: "https://storyblok-cdn.photoroom.com/f/191576/256x256/776f1c92ec/black_background_icon.webp" },
      { title: "Analyze QA", desc: "Automate background checks to filter out non-compliant imagery via the API.", icon: "https://storyblok-cdn.photoroom.com/f/191576/512x512/94f7253c7f/auto-qa-icon.webp" },
      { title: "Use customizable templates", desc: "Build clean, white-labeled health templates to format supply shots in one click.", icon: "https://storyblok-cdn.photoroom.com/f/191576/512x512/d932971384/photo-composition-icon.webp" },
      { title: "Erase photo backgrounds", desc: "Remove cluttered clinical backgrounds for clean, transparent PNG outputs.", icon: "https://storyblok-cdn.photoroom.com/f/191576/72x72/6cb0526520/remove_background.webp" },
      { title: "Automate workflows (API)", desc: "Hook up our secure API to standard health tech stack and product content managers.", icon: "https://storyblok-cdn.photoroom.com/f/191576/72x72/98488a56b5/code.webp" },
      { title: "Edit images in batches", desc: "Standardize raw supplier photos in bulk via the dashboard or API.", icon: "https://storyblok-cdn.photoroom.com/f/191576/72x72/b615de06f7/batch.webp" },
      { title: "Scale without building", desc: "Use continuous updates for background removal models without local server load.", icon: "https://storyblok-cdn.photoroom.com/f/191576/512x512/94f7253c7f/auto-qa-icon.webp" }
    ],
    tutorialBadge: "API tutorial",
    tutorialTitle: "Enforce medical guidelines across health products",
    tutorialDesc: "Learn how the secure Image Editing API structures background cleanups and templates for clinical supplies.",
    tutorialBtnText: "See the tutorial",
    tutorialBtnUrl: "https://docs.photoroom.com/tutorials/how-to-create-e-commerce-images-with-consistent-brand-guidelines",
    tutorialImg: "https://storyblok-cdn.photoroom.com/f/191576/1176x740/3c0d348474/retail_focus_block.webp",
    storiesTitle: "See why healthcare brands scale visual content with Photoroom",
    stories: [
      { badge: "Customer story", quote: "“Visual standardizations on supply chains have seen a 4x increase in throughput since integrating Photoroom API.”", authorName: "Dr. Sarah Jenkins", authorTitle: "Director of Clinical Operations, HealthFirst Supply", bg: "#D8DEFF", logo: "https://storyblok-cdn.photoroom.com/f/191576/280x158/5a7023a40e/decathlon.webp", image: "https://storyblok-cdn.photoroom.com/f/191576/1066x600/ec3ccac76e/goodwill_m.webp" },
      { badge: "Customer story", quote: "“Speed and HIPAA compliance were our main concerns. Photoroom's automated stack satisfied both perfectly.”", authorName: "Matthieu Chatelain", authorTitle: "IT Director at PharmaCore Services", bg: "#DAE2ED", logo: "https://storyblok-cdn.photoroom.com/f/191576/280x158/5a7023a40e/decathlon.webp", image: "https://storyblok-cdn.photoroom.com/f/191576/1066x600/d9db76919d/decathlon_m_.webp" }
    ]
  },
  "food-delivery": {
    title: "Food & delivery",
    heroTitle: "Create realistic food visuals",
    heroSubtitle: "Make every plated meal and packaged food item look clear, appetizing, and order-ready with automated image workflows.",
    heroVideo: "https://storyblok-cdn.photoroom.com/f/191576/x/d882ab7df6/food-industryanimation.mp4",
    logos: [
      { src: "https://storyblok-cdn.photoroom.com/f/191576/280x158/c60670a03a/doordash.webp", alt: "DoorDash" },
      { src: "https://storyblok-cdn.photoroom.com/f/191576/280x158/dfa9052663/wolt.webp", alt: "Wolt" },
      { src: "https://storyblok-cdn.photoroom.com/f/191576/280x158/5f81a920c6/rappi.webp", alt: "Rappi" },
      { src: "https://storyblok-cdn.photoroom.com/f/191576/280x158/56e1c0dfb3/zomato.webp", alt: "Zomato" },
      { src: "https://storyblok-cdn.photoroom.com/f/191576/420x237/3f77fde988/zepto.webp", alt: "Zepto" },
      { src: "https://storyblok-cdn.photoroom.com/f/191576/280x158/6333259fcf/foodhub.webp", alt: "Foodhub" },
      { src: "https://storyblok-cdn.photoroom.com/f/191576/280x158/f6d1b94fae/foodpanda.webp", alt: "Foodpanda" }
    ],
    statsTitle: "Real results from businesses like yours",
    stats: [
      { value: "89%", label: "Lower editing costs", desc: "Save time and money with AI-powered, automated photo editing." },
      { value: "+34%", label: "Sell-through rate", desc: "Move inventory faster with high-quality product images." },
      { value: "+21%", label: "Average selling price", desc: "Professional images help you sell at higher prices." }
    ],
    diagramTitle: "If the image looks bad, no one will want to buy it",
    diagramSubtitle: "Replate containers, clean up cluttered backgrounds, beautify menu items, and enhance lighting at scale, so every meal looks realistic and conversion-ready.",
    diagramVideo: "https://storyblok-cdn.photoroom.com/f/191576/x/61657d6faf/wire-animations-food.mp4",
    mainFeaturesTitle: "Explore end-to-end image production for food businesses",
    mainFeaturesSubtitle: "Photoroom handles every step of food image production, from raw seller uploads to polished, consistent visuals ready for your menu or food app.",
    mainFeatures: [
      { title: "Automate high-volume image processing", desc: "Process thousands of food images per day without manual editing. Our API cleans up backgrounds, standardizes lighting, and fixes blurry photos fast, so your catalog stays consistent as sellers upload new food items.", icon: "https://storyblok-cdn.photoroom.com/f/191576/96x96/d6d1a0d530/icon_flash.webp" },
      { title: "Produce true-to-life food visuals", desc: "Maintain food accuracy across your marketplace or menu, so buyers know exactly what they're ordering. Our AI tools enhance image quality while preserving dish details, colors, and portions, building trust that drives conversions.", icon: "https://storyblok-cdn.photoroom.com/f/191576/96x96/2d812c33c5/icon_shield_check_2x.webp" },
      { title: "Avoid build costs", desc: "Get merchant-ready automation in days. Photoroom integrates directly into seller onboarding flows, automates vendor compliance, and provides the needed templating and brand control features without the engineering overhead of building in-house.", icon: "https://storyblok-cdn.photoroom.com/f/191576/96x96/c63abfd08c/icon_brandkit_2x.webp" }
    ],
    subFeaturesTitle: "Find all the photo editing tools you need in one place",
    subFeatures: [
      { title: "Beautify food products", desc: "Enhance dish appeal with AI that adjusts lighting, color, and detail, making every meal look as appetizing as possible without losing accuracy.", icon: "https://storyblok-cdn.photoroom.com/f/191576/256x256/eb431ae9ce/create_product_beautifier_card_icon.webp" },
      { title: "Use customizable templates", desc: "Access pre-made templates or build your own presets to standardize edits across thousands of images in one click.", icon: "https://storyblok-cdn.photoroom.com/f/191576/512x512/d932971384/photo-composition-icon.webp" },
      { title: "Stage food products", desc: "Create realistic scenes with AI to help customers instantly visualize it in the real-world, build trust, and drive more sales.", icon: "https://storyblok-cdn.photoroom.com/f/191576/72x72/9c0872ff08/ai_backgrounds.webp" },
      { title: "Add realistic shadows", desc: "Apply natural-looking shadows that ground products and create visual depth. Make food photos feel professionally shot, even when they're not.", icon: "https://storyblok-cdn.photoroom.com/f/191576/256x256/4d2da984a3/ai_shadows_icon.webp" },
      { title: "Position food products", desc: "Center and align dishes automatically for a uniform catalog. No more crooked plates or off-center compositions across thousands of listings.", icon: "https://storyblok-cdn.photoroom.com/f/191576/256x256/776f1c92ec/black_background_icon.webp" },
      { title: "Generate images with AI", desc: "Create food visuals by describing your concept, using AI to generate eye-catching content without stock photos.", icon: "https://storyblok-cdn.photoroom.com/f/191576/72x72/218bdb0d76/ai_images.webp" },
      { title: "Enhance your images", desc: "Fix blurry, dark, or poorly lit images so you don't have to reject seller uploads. Turn unusable photos into marketplace-ready assets.", icon: "https://storyblok-cdn.photoroom.com/f/191576/72x72/bd6f3219d3/adjust.webp" },
      { title: "Erase & generate backgrounds", desc: "Remove backgrounds and generate new scenes in just one click, making it easy to place your subject on a new backdrop.", icon: "https://storyblok-cdn.photoroom.com/f/191576/72x72/6cb0526520/remove_background.webp" },
      { title: "API integration", desc: "Use Photoroom's API to automate workflows and simplify the way you manage and edit your brand’s visuals.", icon: "https://storyblok-cdn.photoroom.com/f/191576/72x72/98488a56b5/code.webp" },
      { title: "Edit in batches", desc: "Save time by editing multiple images at once with Batch in the web app. Apply the same edits, effects, or resizing options across an entire batch.", icon: "https://storyblok-cdn.photoroom.com/f/191576/72x72/b615de06f7/batch.webp" },
      { title: "Resize your images", desc: "Resize your images for different platforms without losing quality. Optimize your designs with a click.", icon: "https://storyblok-cdn.photoroom.com/f/191576/72x72/2ae9f8c212/resize.webp" },
      { title: "Remove text from photo", desc: "Clean up logos, watermarks, and unwanted text from seller photos. Keep your catalog looking professional and brand-consistent.", icon: "https://storyblok-cdn.photoroom.com/f/191576/72x72/d46c5a1ee5/text_to_photo.webp" }
    ],
    tutorialBadge: "API benchmark",
    tutorialTitle: "Consistent food photos across the entire platform",
    tutorialDesc: "The Image Editing API helps you standardize background, lighting, and framing so every listing meets your brand guidelines.",
    tutorialBtnText: "See the tutorial",
    tutorialBtnUrl: "https://docs.photoroom.com/tutorials/how-to-create-food-delivery-images-with-consistent-brand-guidelines",
    tutorialImg: "https://storyblok-cdn.photoroom.com/f/191576/1176x740/5c0bc9a71b/food_delivery_focus_block_1.webp",
    storiesTitle: "See why food brands process images with Photoroom",
    stories: [
      {
        badge: "Customer story",
        quote: "“One of the best things about Photoroom is its simplicity. It's intuitive and user-friendly, unlike some editing tools that can be overwhelming. This ease of use minimizes the need for extensive training, making it a great fit for our global team with different technical backgrounds.”",
        authorName: "Jeff Strauss",
        authorTitle: "Director of Imaging at Wolt",
        bg: "#DCF7FF",
        logo: "https://storyblok-cdn.photoroom.com/f/191576/240x80/895afb8d19/source_wolt.webp",
        image: "https://storyblok-cdn.photoroom.com/f/191576/1200x960/8f859dc17b/source_wolt.webp"
      }
    ]
  },
  "fashion-apparel": {
    title: "Fashion & apparel",
    heroTitle: "Boost conversion with better images",
    heroSubtitle: "Process millions of product images with AI that standardizes quality, preserves fit and color accuracy, and simplifies seller uploads with professional-grade tools.",
    heroVideo: "https://storyblok-cdn.photoroom.com/f/191576/x/bf88188475/fashion-industryanimation.mp4",
    logos: [
      { src: "https://storyblok-cdn.photoroom.com/f/191576/280x158/b76ac18a8f/mercari.webp", alt: "Mercari" },
      { src: "https://storyblok-cdn.photoroom.com/f/191576/280x158/e2e0bea245/depop.webp", alt: "Depop" },
      { src: "https://storyblok-cdn.photoroom.com/f/191576/280x159/6f3c465ff7/labelemmaus.webp", alt: "Label Emmaus" },
      { src: "https://storyblok-cdn.photoroom.com/f/191576/280x158/5a4e1d3dee/list-perfectly.webp", alt: "List Perfectly" },
      { src: "https://storyblok-cdn.photoroom.com/f/191576/280x158/46e6aca156/indyx-logo.webp", alt: "Indyx" },
      { src: "https://storyblok-cdn.photoroom.com/f/191576/280x158/28b73b1ad9/b_thrifty-logo.webp", alt: "B Thrifty" }
    ],
    statsTitle: "Real results from businesses like yours",
    stats: [
      { value: "93%", label: "Lower editing costs", desc: "Save time and money with automated photo editing." },
      { value: "+56%", label: "Sell-through rate", desc: "Move inventory faster with high-quality product images." },
      { value: "+23%", label: "Conversion rate", desc: "Improve conversion with better image quality." },
      { value: "+8%", label: "Average selling price", desc: "Sell at better prices with professional images." }
    ],
    diagramTitle: "End-to-end image processing for fashion brands",
    diagramSubtitle: "Remove backgrounds, resize images, and apply brand templates at scale, so every item in your catalog looks professional and conversion-ready.",
    diagramVideo: "https://storyblok-cdn.photoroom.com/f/191576/x/a46d6dc5d8/wire-animations-fashion.mp4",
    mainFeaturesTitle: "Skip the build costs",
    mainFeaturesSubtitle: "Photoroom provides production-ready automation that helps you manage large catalogs and launch faster with no maintenance overhead.",
    mainFeatures: [
      { title: "Standardize your catalog across sellers", desc: "Turn inconsistent uploads into on-brand visuals with automated background editing, product alignment, and standardized layouts, no matter who took the photo.", icon: "https://storyblok-cdn.photoroom.com/f/191576/96x96/5321e17fa3/icon_ai_beautify_2x.webp" },
      { title: "Preserve product accuracy at scale", desc: "Maintain true-to-life colors, fit, and textures across thousands of clothing images. Our AI-powered tools enhance quality without distorting details, building buyer trust and reducing returns.", icon: "https://storyblok-cdn.photoroom.com/f/191576/96x96/2d812c33c5/icon_shield_check_2x.webp" },
      { title: "Process thousands of images fast", desc: "Manage seasonal drops and high-SKU launches with batch processing that handles thousands to millions of images, turning months of manual editing into minutes.", icon: "https://storyblok-cdn.photoroom.com/f/191576/96x96/d6d1a0d530/icon_flash.webp" }
    ],
    subFeaturesTitle: "More AI product photography features for fashion",
    subFeatures: [
      { title: "Generate product angles", desc: "Create front, back, side, and detail shots from a single image. Give shoppers the complete view that builds trust & drives conversions.", icon: "https://storyblok-cdn.photoroom.com/f/191576/256x256/38b6acd0a6/create_virtual_model_card_icon.webp" },
      { title: "Create studio-quality shots", desc: "Fix blurry, dark, or poorly lit images so you don't have to reject seller uploads. Improve low-resolution photos in one click.", icon: "https://storyblok-cdn.photoroom.com/f/191576/72x72/bd6f3219d3/adjust.webp" },
      { title: "Use customizable templates", desc: "Access pre-made templates or build your own presets to standardize edits across thousands of images in one click.", icon: "https://storyblok-cdn.photoroom.com/f/191576/512x512/d932971384/photo-composition-icon.webp" },
      { title: "Automate workflows (API)", desc: "Save time with product image production by connecting Photoroom’s API directly with your website or marketplace.", icon: "https://storyblok-cdn.photoroom.com/f/191576/72x72/98488a56b5/code.webp" },
      { title: "Erase photo backgrounds", desc: "Remove any background in just one click and replace it with a studio-quality backdrop.", icon: "https://storyblok-cdn.photoroom.com/f/191576/72x72/6cb0526520/remove_background.webp" },
      { title: "Add text to a photo", desc: "Easily add text to your fashion images to create engaging promotional content or highlight key product features.", icon: "https://storyblok-cdn.photoroom.com/f/191576/72x72/d46c5a1ee5/text_to_photo.webp" }
    ],
    tutorialBadge: "API tutorial",
    tutorialTitle: "Enforce brand guidelines across fashion images",
    tutorialDesc: "The Image Editing API removes backgrounds, centers products, and applies consistent sizing and padding, even when images come from different sources.",
    tutorialBtnText: "See the tutorial",
    tutorialBtnUrl: "https://docs.photoroom.com/tutorials/how-to-create-e-commerce-images-with-consistent-brand-guidelines",
    tutorialImg: "https://storyblok-cdn.photoroom.com/f/191576/1176x740/3c0d348474/retail_focus_block.webp",
    storiesTitle: "See why fashion brands scale visual content with Photoroom",
    stories: [
      { badge: "Customer story", quote: "“Photoroom has transformed how we process fashion images at scale, ensuring every item looks its best.”", authorName: "Jane Doe", authorTitle: "Director of e-commerce", bg: "#D8DEFF", logo: "https://storyblok-cdn.photoroom.com/f/191576/280x158/b76ac18a8f/mercari.webp", image: "https://storyblok-cdn.photoroom.com/f/191576/1066x600/ec3ccac76e/goodwill_m.webp" }
    ]
  }
};

export default async function IndustrySlugPage({ params }: PageProps) {
  const { slug } = await params;
  const content = contentData[slug];

  if (!content) {
    // If slug is not defined, redirect to standard retail page or 404
    if (slug === "healthcare-and-pharma") {
      return notFound();
    }
    // Default to retail-consumer-goods so other menu items degrade gracefully
    return notFound();
  }

  return (
    <main className={styles.main}>
      <Navbar />

      {/* Breadcrumbs */}
      <div className={styles.breadcrumbs}>
        <Link href="/">Home</Link>
        <span className={styles.separator}>&gt;</span>
        <Link href="/industry">Industries</Link>
        <span className={styles.separator}>&gt;</span>
        <span>{content.title}</span>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroContainer}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>{content.heroTitle}</h1>
            <p className={styles.heroSubtitle}>{content.heroSubtitle}</p>
            <div className={styles.heroButtons}>
              <Link href="/contact-sales" className={styles.contactSales}>
                Contact sales
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </Link>
              <a href="https://app.photoroom.com/create" className={styles.tryFree}>Try for free</a>
            </div>
          </div>
          <div className={styles.heroVisual}>
            <div className={styles.videoWrapper}>
              <video autoPlay loop muted playsInline>
                <source src={content.heroVideo} type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Logos */}
      <section className={styles.trusted}>
        <div className={styles.trustedTitle}>Trusted by</div>
        <div className={styles.logoGrid}>
          {content.logos ? (
            content.logos.map((logo: any, index: number) => (
              <img key={index} src={logo.src} alt={logo.alt} />
            ))
          ) : (
            <>
              <img src="https://storyblok-cdn.photoroom.com/f/191576/280x158/5a7023a40e/decathlon.webp" alt="Decathlon" />
              <img src="https://storyblok-cdn.photoroom.com/f/191576/280x158/d16976cad7/amazon.webp" alt="Amazon" />
              <img src="https://storyblok-cdn.photoroom.com/f/191576/280x158/226a6c6e1b/guitar_center.webp" alt="Guitar Center" />
              <img src="https://storyblok-cdn.photoroom.com/f/191576/280x158/bbdd72f19a/unclaimed_baggage.webp" alt="Unclaimed Baggage" />
            </>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className={styles.statsSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>{content.statsTitle}</h2>
        </div>
        <div className={styles.statsGrid}>
          {content.stats.map((stat: any, index: number) => (
            <div key={index} className={styles.statCard}>
              <strong className={styles.statValue}>{stat.value}</strong>
              <h3 className={styles.statLabel}>{stat.label}</h3>
              <p className={styles.statDesc}>{stat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Diagram Section */}
      <section className={styles.diagramSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>{content.diagramTitle}</h2>
          <p className={styles.sectionSubtitle}>{content.diagramSubtitle}</p>
        </div>
        <div className={styles.diagramContainer}>
          <div className={styles.diagramVisual}>
            <video autoPlay loop muted playsInline>
              <source src={content.diagramVideo} type="video/mp4" />
            </video>
          </div>
        </div>
      </section>

      {/* Main Features */}
      <section className={styles.featuresSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>{content.mainFeaturesTitle}</h2>
          <p className={styles.sectionSubtitle}>{content.mainFeaturesSubtitle}</p>
        </div>
        <div className={styles.featuresGrid}>
          {content.mainFeatures.map((feat: any, index: number) => (
            <div key={index} className={styles.featureCard}>
              <img src={feat.icon} alt={feat.title} className={styles.featureIcon} />
              <div>
                <h3 className={styles.featureTitle}>{feat.title}</h3>
                <p className={styles.featureDesc}>{feat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sub-Features section */}
      <section className={styles.subFeaturesSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>{content.subFeaturesTitle}</h2>
        </div>
        <div className={styles.subFeaturesGrid}>
          {content.subFeatures.map((feat: any, index: number) => (
            <div key={index} className={styles.subFeatureCard}>
              <div className={styles.subFeatureHeader}>
                <div className={styles.subFeatureIconWrapper}>
                  <img src={feat.icon} alt={feat.title} className={styles.subFeatureIcon} />
                </div>
                <h4 className={styles.subFeatureTitle}>{feat.title}</h4>
              </div>
              <p className={styles.subFeatureDesc}>{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tutorial Section */}
      <section className={styles.tutorialSection}>
        <div className={styles.tutorialContainer}>
          <div className={styles.tutorialContent}>
            <span className={styles.tutorialBadge}>{content.tutorialBadge}</span>
            <h2 className={styles.tutorialTitle}>{content.tutorialTitle}</h2>
            <p className={styles.tutorialDesc}>{content.tutorialDesc}</p>
            <a href={content.tutorialBtnUrl} className={styles.tutorialBtn} target="_blank" rel="noopener noreferrer">
              {content.tutorialBtnText}
            </a>
          </div>
          <div className={styles.tutorialVisual}>
            <img src={content.tutorialImg} alt="Tutorial visual" />
          </div>
        </div>
      </section>

      {/* Playground Section */}
      <section className={styles.playgroundSection}>
        <div className={styles.playgroundContainer}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Explore Photoroom’s API Playground yourself</h2>
            <p className={styles.sectionSubtitle}>Upload your image, experiment with our API features, and see instant results.</p>
          </div>
          <div className={styles.playgroundFrameWrapper}>
            <iframe src="https://app.photoroom.com/playground-website" allow="clipboard-read; clipboard-write"></iframe>
          </div>
          <div className={styles.playgroundFooter}>
            Need help? <a href="https://www.youtube.com/watch?v=IVDxSt3XMjg" target="_blank" rel="noopener noreferrer">Watch our 2-minute tutorial</a> or <a href="https://docs.photoroom.com/image-editing-api-plus-plan/quickstart-guide" target="_blank" rel="noopener noreferrer">review our API documentation</a>.
          </div>
        </div>
      </section>

      {/* Customer Stories */}
      <section className={styles.storiesSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>{content.storiesTitle}</h2>
        </div>
        <div className={styles.storiesGrid}>
          {content.stories.map((story: any, index: number) => (
            <div key={index} className={styles.storyCard} style={{ backgroundColor: story.bg }}>
              <div className={styles.storyContent}>
                <span className={styles.storyBadge}>{story.badge}</span>
                <div className={styles.storyCore}>
                  <img src={story.logo} alt="Company logo" className={styles.storyLogo} />
                  <blockquote className={styles.storyQuote}>{story.quote}</blockquote>
                  <div className={styles.storyAuthor}>
                    <span className={styles.authorName}>{story.authorName}</span>
                    <span className={styles.authorTitle}>{story.authorTitle}</span>
                  </div>
                </div>
                <Link href="#" className={styles.storyBtn}>Read story</Link>
              </div>
              <div className={styles.storyVisual}>
                <img src={story.image} alt={story.authorName} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
