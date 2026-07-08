import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import styles from './page.module.css';
import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';

// noindex: this page mixes copy lifted from Photoroom (hero, card descriptions)
// with an unrelated "VIDEO AI ME" tool's case study and testimonials — none of
// it is about RisePiks. Needs an original rewrite before re-indexing.
// See AI-Search-Report.md.
export const metadata: Metadata = buildMetadata({
  title: 'Industries',
  description: 'See how retail, food, fashion, and other industries use RisePiks for AI product photography.',
  path: '/industry',
  noindex: true,
});

const industries = [
  {
    title: "Retail & consumer goods",
    description: "See how to speed up image production, create consistent visuals, avoid costly manual workflows, and go to market faster with Photoroom's API.",
    imageUrl: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=400&q=80",
    alt: "Desk Lamp",
    slug: "retail-consumer-goods"
  },
  {
    title: "Food & delivery",
    description: "Optimize Restaurant Images. Enhance food visuals for delivery apps with sharp items and authentic backgrounds.",
    imageUrl: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80",
    alt: "Salad Bowl",
    slug: "food-delivery"
  },
  {
    title: "Fashion & apparel",
    description: "See how clothing and apparel brands and resellers use Photoroom.",
    imageUrl: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=400&q=80",
    alt: "Striped Shirt",
    slug: "fashion-apparel"
  },
  {
    title: "Marketplaces",
    description: "Process seller uploads instantly. Standardize photos across thousands of listings without slowing down your marketplace.",
    imageUrl: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=400&q=80",
    alt: "Headphones",
    slug: "marketplaces"
  },
  {
    title: "Tech & SaaS",
    description: "See how to automate image processing, scale visual consistency, deliver high-quality imagery, and drive platform adoption with Photoroom's API.",
    imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80",
    alt: "Canvas Duffel Bag",
    slug: "tech-saas"
  },
  {
    title: "Automotive",
    description: "Process vehicle images at scale. Remove backgrounds, correct reflections or glares, and standardize listings across your marketplace with Photoroom's API.",
    imageUrl: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=400&q=80",
    alt: "Black SUV",
    slug: "automotive"
  },
  {
    title: "Home & furniture",
    description: "See how furniture brands and antiques sellers use Photoroom.",
    imageUrl: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=400&q=80",
    alt: "Yellow Chair",
    slug: "home-furniture"
  },
  {
    title: "Beauty",
    description: "Design beautiful cosmetic product photos, add realistic shadows and resize your images easily. Try it now!",
    imageUrl: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=400&q=80",
    alt: "Red Lipstick",
    slug: "beauty"
  },
  {
    title: "Jewelry & accessories",
    description: "See how jewelry brands use Photoroom to grow their business.",
    imageUrl: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=400&q=80",
    alt: "Beaded Bracelet",
    slug: "jewelry-accessories"
  },
  {
    title: "Entertainment",
    description: "See how film and entertainment companies like Warner Bros. and Netflix use Photoroom to go viral.",
    imageUrl: "https://images.unsplash.com/photo-1578496479914-7ef3b0193be3?auto=format&fit=crop&w=400&q=80",
    alt: "Popcorn Bucket",
    slug: "entertainment"
  },
  {
    title: "Non Profit",
    description: "Create visuals that serve your mission with Photoroom's free AI-powered photo-editing tools, trusted by leading nonprofits like Goodwill and British Red Cross.",
    imageUrl: "https://images.unsplash.com/photo-1559251606-c623743a6d76?auto=format&fit=crop&w=400&q=80",
    alt: "Teddy Bear",
    slug: "non-profit"
  }
];

export default function IndustryPage() {
  return (
    <main className={styles.main}>
      <Navbar />

      {/* Hero Section */}
      <section className={styles.hero}>
        <span className={styles.badge}>Industries</span>
        <h1 className={styles.title}>Photo-editing for every business</h1>
        <p className={styles.subtitle}>
          From international fashion brands to homegrown candlemakers, Photoroom's got the right photo-editing solution for every business to grow.
        </p>
      </section>

      {/* Cards Grid */}
      <section className={styles.cardsGrid}>
        {industries.map((industry, index) => (
          <Link key={index} href={`/industry/${industry.slug}`} className={styles.card}>
            <div className={styles.imageContainer}>
              <img src={industry.imageUrl} alt={industry.alt} loading="lazy" />
            </div>
            <div className={styles.content}>
              <h3 className={styles.cardTitle}>{industry.title}</h3>
              <p className={styles.cardDescription}>{industry.description}</p>
            </div>
          </Link>
        ))}
      </section>

      {/* Why it works Section */}
      <section className="bg-white px-6 py-16" aria-labelledby="beliefs-heading">
        <div className="mx-auto max-w-5xl">
          <p className="mb-10 text-[10px] font-medium tracking-[0.2em] text-gray-400 uppercase">Why it works</p>
          <div className="divide-y divide-gray-100">
            <article className="grid grid-cols-1 gap-3 py-8 first:pt-0 md:grid-cols-12 md:gap-6">
              <div className="md:col-span-1">
                <span className="text-[11px] font-medium text-gray-300 tabular-nums">01</span>
              </div>
              <div className="md:col-span-4">
                <h3 className="text-base leading-snug font-semibold tracking-tight text-black">Restaurants with video get 35% more online orders</h3>
              </div>
              <div className="md:col-span-7">
                <p className="text-sm leading-relaxed text-gray-500">Menu items with video on delivery platforms outperform photo-only listings. A presenter describing your signature dish creates desire that a static image cannot match.</p>
                <p className="mt-3 text-[11px] font-medium tracking-wide text-black">See it in action →</p>
              </div>
            </article>
            <article className="grid grid-cols-1 gap-3 py-8 first:pt-0 md:grid-cols-12 md:gap-6">
              <div className="md:col-span-1">
                <span className="text-[11px] font-medium text-gray-300 tabular-nums">02</span>
              </div>
              <div className="md:col-span-4">
                <h3 className="text-base leading-snug font-semibold tracking-tight text-black">Location promos bring locals through the door</h3>
              </div>
              <div className="md:col-span-7">
                <p className="text-sm leading-relaxed text-gray-500">A 30-second video of your ambiance, menu highlights, and chef introduction posted on Instagram or Google brings curious locals in. Video converts "I should try that place" into an actual reservation.</p>
                <p className="mt-3 text-[11px] font-medium tracking-wide text-black">Hear from customers →</p>
              </div>
            </article>
            <article className="grid grid-cols-1 gap-3 py-8 first:pt-0 md:grid-cols-12 md:gap-6">
              <div className="md:col-span-1">
                <span className="text-[11px] font-medium text-gray-300 tabular-nums">03</span>
              </div>
              <div className="md:col-span-4">
                <h3 className="text-base leading-snug font-semibold tracking-tight text-black">Seasonal menus and specials sell better with video</h3>
              </div>
              <div className="md:col-span-7">
                <p className="text-sm leading-relaxed text-gray-500">Limited-time offers create urgency. Video amplifies it. A presenter describing your weekend special with enthusiasm drives more orders than a text post ever will.</p>
                <p className="mt-3 text-[11px] font-medium tracking-wide text-black">See real results →</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* The Problem Section */}
      <section className="bg-black px-6 py-20 text-white" aria-labelledby="problem-heading">
        <div className="mx-auto max-w-5xl">
          <p className="mb-4 text-[10px] font-medium tracking-[0.2em] text-gray-400 uppercase">The Problem</p>
          <h2 id="problem-heading" className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-12">
            Food &amp; Restaurant video production is broken
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 rounded-2xl border border-zinc-800 bg-[#051611] overflow-hidden divide-y md:divide-y-0 md:divide-x divide-zinc-800">
            {/* Column 1 */}
            <div className="p-8 flex flex-col gap-4">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#c6ff00]">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              <h3 className="text-lg font-semibold text-white">Kitchen hours leave no time for marketing</h3>
              <p className="text-sm leading-relaxed text-zinc-400">
                Between prep, service, and cleanup, there is no window for filming. AI creates promotional content from a menu description you type on your phone between rushes.
              </p>
            </div>
            
            {/* Column 2 */}
            <div className="p-8 flex flex-col gap-4">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#c6ff00]">
                <line x1="12" y1="1" x2="12" y2="23" />
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
              <h3 className="text-lg font-semibold text-white">Food photography is expensive - food videography more so</h3>
              <p className="text-sm leading-relaxed text-zinc-400">
                A professional food video shoot costs $1,000-3,000. That is a week of ingredient costs for most restaurants. AI creates presenter-led promos at a fraction of the price.
              </p>
            </div>
            
            {/* Column 3 */}
            <div className="p-8 flex flex-col gap-4">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#c6ff00]">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              <h3 className="text-lg font-semibold text-white">Your menu changes but your marketing does not</h3>
              <p className="text-sm leading-relaxed text-zinc-400">
                Seasonal specials, weekend features, new items - your menu evolves faster than your content. AI creates fresh promotional videos as fast as you write the specials board.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="bg-white px-6 py-20 border-t border-gray-100" aria-labelledby="how-it-works-heading">
        <div className="mx-auto max-w-5xl">
          <p className="mb-4 text-[10px] font-medium tracking-[0.2em] text-gray-400 uppercase">How it works</p>
          <h2 id="how-it-works-heading" className="text-3xl md:text-4xl font-bold tracking-tight text-black mb-12">
            How Food &amp; Restaurant teams create video
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 rounded-2xl border border-gray-200 bg-[#FCFCFD] overflow-hidden divide-y md:divide-y-0 md:divide-x divide-gray-200">
            {/* Step 1 */}
            <div className="p-8 flex flex-col gap-4">
              <div className="flex justify-between items-baseline">
                <span className="text-5xl font-extralight text-gray-200 leading-none">1</span>
                <span className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">30 seconds</span>
              </div>
              <h3 className="text-lg font-semibold text-black mt-2">Pick a presenter</h3>
              <p className="text-sm leading-relaxed text-gray-500">
                Choose an enthusiastic AI presenter. Think of them as your brand ambassador who never takes a day off.
              </p>
            </div>
            
            {/* Step 2 */}
            <div className="p-8 flex flex-col gap-4">
              <div className="flex justify-between items-baseline">
                <span className="text-5xl font-extralight text-gray-200 leading-none">2</span>
                <span className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">2 minutes</span>
              </div>
              <h3 className="text-lg font-semibold text-black mt-2">Describe your offering</h3>
              <p className="text-sm leading-relaxed text-gray-500">
                Menu highlight, seasonal special, location story, or delivery promo. Write it like you would describe it to a first-time guest.
              </p>
            </div>
            
            {/* Step 3 */}
            <div className="p-8 flex flex-col gap-4">
              <div className="flex justify-between items-baseline">
                <span className="text-5xl font-extralight text-gray-200 leading-none">3</span>
                <span className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">5 minutes</span>
              </div>
              <h3 className="text-lg font-semibold text-black mt-2">Post and fill seats</h3>
              <p className="text-sm leading-relaxed text-gray-500">
                Share on Instagram, upload to Google Business, or add to your delivery platform listing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Case Study Section */}
      <section className="bg-white px-6 py-20 border-t border-gray-100" aria-labelledby="case-study-heading">
        <div className="mx-auto max-w-5xl">
          <p className="mb-4 text-[10px] font-medium tracking-[0.2em] text-gray-400 uppercase">Case Study</p>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <h2 id="case-study-heading" className="text-3xl md:text-4xl font-bold tracking-tight text-black leading-tight">
                How Deejo achieved 2x ROAS with AI-generated UGC ads
              </h2>
              <p className="text-sm leading-relaxed text-gray-600">
                Deejo, a premium knife manufacturer, used VIDEOAI.ME to create dozens of UGC-style ads for TikTok and Meta without hiring influencers or filming sessions. The result: 2x improvement in ROAS and 50% reduction in creative production time.
              </p>
              <Link href="#" className="inline-flex items-center gap-1 text-sm font-semibold text-black hover:underline mt-2">
                Get results like Deejo
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </Link>
            </div>
            
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 lg:pt-0">
              <div className="border-l-2 border-black pl-4 py-2">
                <div className="text-3xl font-bold text-black tracking-tight">2x</div>
                <div className="text-[11px] text-gray-500 mt-1 font-medium leading-snug">ROAS improvement</div>
              </div>
              <div className="border-l-2 border-black pl-4 py-2">
                <div className="text-3xl font-bold text-black tracking-tight">50%</div>
                <div className="text-[11px] text-gray-500 mt-1 font-medium leading-snug">faster production</div>
              </div>
              <div className="border-l-2 border-black pl-4 py-2">
                <div className="text-3xl font-bold text-black tracking-tight">12</div>
                <div className="text-[11px] text-gray-500 mt-1 font-medium leading-snug">videos per week</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-black px-6 py-24 text-white" aria-labelledby="testimonials-heading">
        <div className="mx-auto max-w-5xl">
          <h2 id="testimonials-heading" className="text-center text-2xl md:text-3xl font-semibold max-w-3xl mx-auto mb-16 leading-snug text-white">
            Join hundreds of founders and marketers creating ads and native viral videos with AI
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Quote 1 */}
            <div className="bg-[#051611] border border-zinc-800 rounded-2xl p-6 flex flex-col justify-between gap-6 hover:border-zinc-700 transition-colors">
              <p className="text-sm text-zinc-300 leading-relaxed">
                "I watched it for a while and only found out it's AI after I read the tweet. This is awesome - the quality is indistinguishable from real footage."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#132E26] flex items-center justify-center text-white text-xs font-bold border border-white/5">
                  Y
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-white">Yogesh</h4>
                  <p className="text-[10px] text-zinc-500">Founder, Promptmonito...</p>
                </div>
              </div>
            </div>
            
            {/* Quote 2 */}
            <div className="bg-[#051611] border border-zinc-800 rounded-2xl p-6 flex flex-col justify-between gap-6 hover:border-zinc-700 transition-colors">
              <p className="text-sm text-zinc-300 leading-relaxed">
                "Thanks to VIDEO AI ME, we have months of content ready to be published! Video editing is really pro and the quality is great."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#132E26] flex items-center justify-center text-white text-xs font-bold border border-white/5">
                  B
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-white">Bart Ziem</h4>
                  <p className="text-[10px] text-zinc-500">Founder, Adeagle</p>
                </div>
              </div>
            </div>
            
            {/* Quote 3 */}
            <div className="bg-[#051611] border border-zinc-800 rounded-2xl p-6 flex flex-col justify-between gap-6 hover:border-zinc-700 transition-colors">
              <p className="text-sm text-zinc-300 leading-relaxed">
                "VIDEO AI ME delivered the video on time. Good quality. Thank you!"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#132E26] flex items-center justify-center text-white text-xs font-bold border border-white/5">
                  D
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-white">Dylan Fournier</h4>
                  <p className="text-[10px] text-zinc-500">Co-founder, Arcads</p>
                </div>
              </div>
            </div>
            
            {/* Quote 4 */}
            <div className="bg-[#051611] border border-zinc-800 rounded-2xl p-6 flex flex-col justify-between gap-6 hover:border-zinc-700 transition-colors">
              <p className="text-sm text-zinc-300 leading-relaxed">
                "I was really surprised with the results. The quality of the videos is really good, and VIDEO AI ME delivers exactly what they promise. Would 10/10 recommend it!"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#132E26] flex items-center justify-center text-white text-xs font-bold border border-white/5">
                  I
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-white">Iron Brands</h4>
                  <p className="text-[10px] text-zinc-500">Co-founder, Simple Analytics</p>
                </div>
              </div>
            </div>
            
            {/* Quote 5 */}
            <div className="bg-[#051611] border border-zinc-800 rounded-2xl p-6 flex flex-col justify-between gap-6 hover:border-zinc-700 transition-colors">
              <p className="text-sm text-zinc-300 leading-relaxed">
                "This video is actually awesome."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#132E26] flex items-center justify-center text-white text-xs font-bold border border-white/5">
                  D
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-white">Davis</h4>
                  <p className="text-[10px] text-zinc-500">Founder, Youform &amp; On...</p>
                </div>
              </div>
            </div>
            
            {/* Quote 6 */}
            <div className="bg-[#051611] border border-zinc-800 rounded-2xl p-6 flex flex-col justify-between gap-6 hover:border-zinc-700 transition-colors">
              <p className="text-sm text-zinc-300 leading-relaxed">
                "Awesome. Thank you."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#132E26] flex items-center justify-center text-white text-xs font-bold border border-white/5">
                  B
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-white">Bhanu</h4>
                  <p className="text-[10px] text-zinc-500">Founder, SiteGPT</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-white px-6 py-20 text-black border-t border-gray-100" aria-labelledby="faq-heading">
        <div className="mx-auto max-w-3xl">
          <p className="mb-10 text-[10px] font-medium tracking-[0.2em] text-gray-400 uppercase">FAQ</p>
          <div className="divide-y divide-gray-200">
            {/* FAQ 1 */}
            <details className="py-6 group" open>
              <summary className="w-full flex justify-between items-center text-left focus:outline-none cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <span className="text-base font-semibold tracking-tight text-black">Can AI video replace food photography?</span>
                <span className="text-lg font-light text-gray-400 w-5 text-right group-open:hidden">+</span>
                <span className="text-lg font-light text-gray-400 w-5 text-right hidden group-open:inline">×</span>
              </summary>
              <p className="mt-4 text-sm leading-relaxed text-gray-500">
                No - AI creates presenter-led talking videos, not food beauty shots. Use it alongside your existing food photos. The presenter describes your dishes while your photos show them. Together, they convert better than either alone.
              </p>
            </details>

            {/* FAQ 2 */}
            <details className="py-6 group">
              <summary className="w-full flex justify-between items-center text-left focus:outline-none cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <span className="text-base font-semibold tracking-tight text-black">How do restaurants use AI video?</span>
                <span className="text-lg font-light text-gray-400 w-5 text-right group-open:hidden">+</span>
                <span className="text-lg font-light text-gray-400 w-5 text-right hidden group-open:inline">×</span>
              </summary>
              <p className="mt-4 text-sm leading-relaxed text-gray-500">
                Restaurants use AI video to create social media promotions, chef introduction videos, highlight weekend specials, and display visual menu item descriptions on delivery platforms to increase conversions.
              </p>
            </details>

            {/* FAQ 3 */}
            <details className="py-6 group">
              <summary className="w-full flex justify-between items-center text-left focus:outline-none cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <span className="text-base font-semibold tracking-tight text-black">Can I create a video for each menu item?</span>
                <span className="text-lg font-light text-gray-400 w-5 text-right group-open:hidden">+</span>
                <span className="text-lg font-light text-gray-400 w-5 text-right hidden group-open:inline">×</span>
              </summary>
              <p className="mt-4 text-sm leading-relaxed text-gray-500">
                Yes, you can generate short, presenter-led videos for each of your key menu items. Just paste the description, select a presenter, and generate the video in minutes.
              </p>
            </details>

            {/* FAQ 4 */}
            <details className="py-6 group">
              <summary className="w-full flex justify-between items-center text-left focus:outline-none cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <span className="text-base font-semibold tracking-tight text-black">Does this work for food trucks and pop-ups?</span>
                <span className="text-lg font-light text-gray-400 w-5 text-right group-open:hidden">+</span>
                <span className="text-lg font-light text-gray-400 w-5 text-right hidden group-open:inline">×</span>
              </summary>
              <p className="mt-4 text-sm leading-relaxed text-gray-500">
                Absolutely. Since food trucks and pop-ups have changing locations and weekly specials, AI video allows you to generate location announcements and menu highlights on the fly without any filming equipment.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.ctaContainer}>
        <div className={styles.ctaWrapper}>
          {/* Vertical Ribbed Pattern Stripes */}
          <div className={styles.ctaStripes}>
            {Array.from({ length: 14 }).map((_, i) => (
              <div key={i} className={styles.stripe} style={{ opacity: 0.04 + (i % 3) * 0.03 }} />
            ))}
          </div>

          <div className={styles.ctaContent}>
            <h2 className={styles.ctaTitle}>Start selling at first sight</h2>
            <p className={styles.ctaSubtitle}>Get listing-ready product visuals in seconds.</p>
            <div className={styles.ctaButtons}>
              <button className={styles.primaryCta}>
                Start free trial
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>
              <button className={styles.secondaryCta}>Contact sales</button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
