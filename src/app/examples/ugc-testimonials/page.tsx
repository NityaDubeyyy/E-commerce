
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import LanguageSelector from '@/components/LanguageSelector';
import { getServerLanguage, getCategoryExamples, getTranslations } from '@/lib/examples';
import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

// Helper to render platform SVGs matching original branding
function getPlatformIcon(platform: string) {
  switch (platform.toLowerCase()) {
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5 text-[#FF0000] flex-shrink-0">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"></path>
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5 text-[#F58529] flex-shrink-0">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"></path>
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5 text-[#1877F2] flex-shrink-0">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path>
        </svg>
      );
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5 text-white flex-shrink-0">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"></path>
        </svg>
      );
    default:
      return null;
  }
}

export const metadata: Metadata = buildMetadata({
  title: 'UGC Testimonials',
  description: 'AI-generated testimonial videos that look like real customers on camera. Use as social proof or ad creative.',
  path: '/examples/ugc-testimonials',
});
export default async function UgcTestimonialsPage() {
  const lang = await getServerLanguage();
  const t = getTranslations(lang);
  const testimonialCards = getCategoryExamples('ugc-testimonials', lang);

  return (
    <main className="min-h-screen bg-zinc-950 text-white flex flex-col">
      <Navbar />
      <LanguageSelector currentLang={lang} />

      {/* Hero Header Section */}
      <section className="mx-auto w-full max-w-5xl px-6 pt-24 pb-8">
        <div className="flex flex-col items-start gap-4">
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-zinc-400 font-medium">
            <span>⭐️</span>
            <span>{testimonialCards.length} {t.categories['ugc-testimonials'].title}</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl max-w-2xl mt-2 leading-[1.1]">{t.categories['ugc-testimonials'].title}</h1>

          {/* Subtitle */}
          <p className="max-w-3xl text-base sm:text-lg leading-relaxed text-zinc-400 mt-2">{t.categories['ugc-testimonials'].desc}</p>
        </div>

        {/* Bento Grid Feature Cards */}
        <div className="grid gap-6 sm:grid-cols-3 mt-12">
          {/* Card 1 */}
          <div className="rounded-2xl border border-white/5 bg-zinc-900/50 p-6 flex flex-col items-start gap-4 hover:border-white/10 transition-colors">
            <div className="rounded-lg bg-zinc-800 p-2.5">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-zinc-300"
              >
                <path d="M12 2a5 5 0 0 0-5 5v3a5 5 0 0 0 10 0V7a5 5 0 0 0-5-5z" />
                <path d="M19 10v1a7 7 0 0 1-14 0v-1" />
                <line x1="12" x2="12" y1="19" y2="22" />
              </svg>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider">Empathetic voices</h3>
              <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
                Render believable actors with sincere, heartfelt vocal tones that build immediate emotional connection.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="rounded-2xl border border-white/5 bg-zinc-900/50 p-6 flex flex-col items-start gap-4 hover:border-white/10 transition-colors">
            <div className="rounded-lg bg-zinc-800 p-2.5">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-zinc-300"
              >
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider">Aspirational home settings</h3>
              <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
                Present reviews in beautifully lit living rooms, bedrooms, or parks that look natural to social feeds.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="rounded-2xl border border-white/5 bg-zinc-900/50 p-6 flex flex-col items-start gap-4 hover:border-white/10 transition-colors">
            <div className="rounded-lg bg-zinc-800 p-2.5">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-zinc-300"
              >
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider">True social proof</h3>
              <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
                Integrate real client quotes and reviews directly into video scripts with natural expressions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Category tabs section (Links back to other categories on the main examples page) */}
      <section className="mt-6 w-full border-y border-white/10">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-6 px-6 py-3">
          <ul className="flex flex-1 items-center gap-x-6 gap-y-1 overflow-x-auto text-sm whitespace-nowrap">
            <li>
              <Link className="inline-flex items-baseline gap-1.5 text-zinc-400 transition-colors hover:text-white" href="/examples/ugc-ads">
                <span>{t.categories['ugc-ads'].title}</span>
                <span className="text-xs text-zinc-600 tabular-nums">241</span>
              </Link>
            </li>
            <li>
              <Link className="inline-flex items-baseline gap-1.5 text-zinc-400 transition-colors hover:text-white" href="/examples/ugc-product-demos">
                <span>{t.categories['ugc-product-demos'].title}</span>
                <span className="text-xs text-zinc-600 tabular-nums">182</span>
              </Link>
            </li>
            <li>
              <Link className="inline-flex items-baseline gap-1.5 text-zinc-400 transition-colors hover:text-white focus-visible:text-white" href="/examples#explainer-videos">
                <span>{t.categories['explainer-videos'].title}</span>
                <span className="text-xs text-zinc-600 tabular-nums">9</span>
              </Link>
            </li>
            <li>
              <Link className="inline-flex items-baseline gap-1.5 text-zinc-400 transition-colors hover:text-white" href="/examples/talking-head-videos">
                <span>{t.categories['talking-head-videos'].title}</span>
                <span className="text-xs text-zinc-600 tabular-nums">2</span>
              </Link>
            </li>
            <li>
              <Link className="inline-flex items-baseline gap-1.5 text-zinc-100 font-semibold" href="/examples/ugc-testimonials">
                <span>{t.categories['ugc-testimonials'].title}</span>
                <span className="text-xs text-zinc-500 tabular-nums">10</span>
              </Link>
            </li>
            <li>
              <Link className="inline-flex items-baseline gap-1.5 text-zinc-400 transition-colors hover:text-white focus-visible:text-white" href="/examples#ugc-educational">
                <span>{t.categories['ugc-educational'].title}</span>
                <span className="text-xs text-zinc-600 tabular-nums">41</span>
              </Link>
            </li>
            <li>
              <Link className="inline-flex items-baseline gap-1.5 text-zinc-400 transition-colors hover:text-white focus-visible:text-white" href="/examples#ugc-videos">
                <span>{t.categories['ugc-videos'].title}</span>
                <span className="text-xs text-zinc-600 tabular-nums">9</span>
              </Link>
            </li>
            <li>
              <Link className="inline-flex items-baseline gap-1.5 text-zinc-400 transition-colors hover:text-white focus-visible:text-white" href="/examples#beauty-ugc-videos">
                <span>{t.categories['beauty-ugc-videos'].title}</span>
                <span className="text-xs text-zinc-600 tabular-nums">4</span>
              </Link>
            </li>
            <li>
              <Link className="inline-flex items-baseline gap-1.5 text-zinc-400 transition-colors hover:text-white focus-visible:text-white" href="/examples#skincare-ugc">
                <span>{t.categories['skincare-ugc'].title}</span>
                <span className="text-xs text-zinc-600 tabular-nums">1</span>
              </Link>
            </li>
          </ul>
          <Link className="group inline-flex items-center gap-1 text-xs font-medium whitespace-nowrap text-zinc-400 transition-colors hover:text-white" href="/examples">
            {t.allCategories}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-arrow-right h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            >
              <path d="M5 12h14"></path>
              <path d="m12 5 7 7-7 7"></path>
            </svg>
          </Link>
        </div>
      </section>

      {/* Showcase Grid (Images only, clicking goes to detail page) */}
      <section className="mx-auto w-full max-w-5xl px-6 pt-16 pb-32">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {testimonialCards.map((card) => (
            <Link
              key={card.id}
              href={`/examples/ugc-testimonials/${card.slug}`}
              className="flex flex-col items-start group"
            >
              {/* Image Container (Image format only) */}
              <div className="relative w-full aspect-[9/16] overflow-hidden rounded-2xl bg-zinc-900 border border-white/5 group-hover:border-white/15 transition-all">
                <img
                  src={card.thumbnail}
                  alt={card.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>

              {/* Text metadata under image */}
              <h3 className="mt-4 text-sm font-medium leading-snug text-white line-clamp-2 min-h-[40px] group-hover:text-zinc-200 transition-colors">
                {card.title}
              </h3>

              <div className="mt-2 flex items-center gap-1.5 text-xs text-zinc-500">
                {getPlatformIcon(card.platform)}
                <span className="capitalize">{card.platform}</span>
                <span>·</span>
                <span>{card.category}</span>
                <span>·</span>
                <span className="tabular-nums">{card.duration}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
