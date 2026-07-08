import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { talkingHeadVideosData } from '../data';
import LanguageSelector from '@/components/LanguageSelector';
import { getServerLanguage, getExampleItem, getCategoryExamples, getTranslations } from '@/lib/examples';
import CopyPromptButton from '@/components/CopyPromptButton';
import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Generate static routes for the 2 talking head video detail pages
export async function generateStaticParams() {
  return Object.keys(talkingHeadVideosData).map((slug) => ({
    slug,
  }));
}
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getExampleItem('talking-head-videos', slug, 'en');
  if (!item) return {};
  return buildMetadata({
    title: item.title,
    description: (item.description[0] || item.title).slice(0, 155),
    path: `/examples/talking-head-videos/${slug}`,
    image: item.thumbnail,
  });
}

// Helper to render platform SVGs matching original branding
function getPlatformIcon(platform: string) {
  switch (platform.toLowerCase()) {
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 fill-current text-white">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"></path>
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 fill-current text-white">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"></path>
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 fill-current text-white">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path>
        </svg>
      );
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 fill-current text-white">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"></path>
        </svg>
      );
    default:
      return null;
  }
}

// Small platform icon helper for the bottom section
function getPlatformIconSmall(platform: string) {
  switch (platform.toLowerCase()) {
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-3 w-3 text-zinc-400">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"></path>
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-3 w-3 text-zinc-400">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"></path>
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-3 w-3 text-zinc-400">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path>
        </svg>
      );
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-3 w-3 text-zinc-400">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"></path>
        </svg>
      );
    default:
      return null;
  }
}

export default async function TalkingHeadVideoDetailPage({ params, searchParams }: PageProps & { searchParams: Promise<{ lang?: string }> }) {
  const { slug } = await params;
  const lang = await getServerLanguage();
  const t = getTranslations(lang);
  const ad = getExampleItem('talking-head-videos', slug, lang);

  if (!ad) {
    notFound();
  }

  // Get other Talking Head Videos for the bottom "More examples" section
  const moreVideos = getCategoryExamples('talking-head-videos', lang)
    .filter((item) => item.slug !== slug)
    .slice(0, 6);

  return (
    <main className="min-h-screen bg-zinc-950 text-white flex flex-col">
      <Navbar />
      <LanguageSelector currentLang={lang} />

      {/* Breadcrumb Navigation */}
      <nav className="mx-auto w-full max-w-5xl px-6 pt-24 pb-4" aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs text-zinc-500">
          <li className="flex items-center gap-1.5">
            <Link className="transition-colors hover:text-white" aria-label="Home" href="/">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3.5 w-3.5"
                aria-hidden="true"
              >
                <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
                <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              </svg>
            </Link>
          </li>
          <li className="flex items-center gap-1.5">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5 text-zinc-700"
              aria-hidden="true"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
            <Link className="transition-colors hover:text-white" href="/examples">{t.examplesBreadcrumb}</Link>
          </li>
          <li className="flex items-center gap-1.5">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5 text-zinc-700"
              aria-hidden="true"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
            <Link className="transition-colors hover:text-white" href="/examples/talking-head-videos">{t.categories['talking-head-videos'].title}</Link>
          </li>
          <li className="flex items-center gap-1.5">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5 text-zinc-700"
              aria-hidden="true"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
            <span className="line-clamp-1 font-medium text-zinc-300">
              {ad.title}
            </span>
          </li>
        </ol>
      </nav>

      {/* Main Details Section */}
      <div className="mx-auto w-full max-w-5xl px-6 pt-2 pb-24">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,340px)_1fr] lg:gap-16">
          
          {/* Left Column - Image Card (Static format) */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/20 shadow-xl">
              
              {/* Background gradient effects */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage:
                      'radial-gradient(60% 80% at 15% 0%, rgba(251, 146, 60, 0.15), transparent 70%), radial-gradient(50% 60% at 85% 30%, rgba(244, 63, 94, 0.1), transparent 70%)',
                  }}
                ></div>
              </div>

              {/* Card Container */}
              <div className="relative p-6 sm:p-8">
                <div className="mx-auto w-full max-w-[200px]">
                  <div className="overflow-hidden rounded-xl bg-black border border-white/10 shadow-lg">
                    <div className="relative w-full aspect-[9/16] overflow-hidden">
                      <img
                        src={ad.thumbnail}
                        alt={ad.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                  
                  {/* Metadata Row */}
                  <div className="mt-6 flex items-center justify-between gap-3 text-xs text-zinc-400 tabular-nums">
                    <span className="truncate">
                      <span className="text-zinc-200">{ad.duration}</span>
                      <span className="mx-2 text-zinc-600" aria-hidden="true">·</span>
                      0 views
                    </span>
                    
                    {/* Thumbs row */}
                    <div className="flex items-center gap-1.5">
                      <button className="flex items-center gap-1 hover:text-zinc-200 transition-colors">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-3.5 w-3.5"
                        >
                          <path d="M7 10v12" />
                          <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
                        </svg>
                        <span>0</span>
                      </button>
                      <button className="hover:text-zinc-200 transition-colors">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-3.5 w-3.5"
                        >
                          <path d="M17 14V2" />
                          <path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Text Details */}
          <article className="min-w-0">
            <h1 className="text-2xl leading-[1.2] font-semibold tracking-tight text-white sm:text-3xl lg:text-4xl">
              {ad.title}{' '}
              <span className="text-zinc-500 font-normal">
                {t.madeFor}{' '}
                <span className="inline-flex items-center gap-1 rounded bg-zinc-800 px-2 py-0.5 text-xs text-white align-middle font-medium border border-white/5">
                  {ad.category}
                </span>
                , {t.optimizedFor}{' '}
                <span className="inline-flex items-center gap-1 rounded bg-zinc-800 px-2 py-0.5 text-xs text-white align-middle font-medium border border-white/5">
                  {getPlatformIcon(ad.platform)}
                  <span>{ad.platform}</span>
                </span>{' '}
                in{' '}
                <span className="inline-flex items-center gap-1 rounded bg-zinc-800 px-2 py-0.5 text-xs text-white align-middle font-medium border border-white/5">
                  {ad.aspectRatio}
                </span>{' '}
                · {t.voicedIn}{' '}
                <span className="inline-flex items-center gap-1 rounded bg-zinc-800 px-2 py-0.5 text-xs text-white align-middle font-medium border border-white/5">
                  🇺🇸 {ad.language}
                </span>
              </span>
            </h1>

            {/* Description Paragraphs */}
            <div className="mt-8 space-y-6">
              {ad.description.map((paragraph, index) => (
                <p key={index} className="max-w-prose text-base leading-relaxed text-zinc-300">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Prompt Box */}
            <section className="mt-12">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-zinc-400"
                >
                  <path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72" />
                  <path d="m14 7 3 3" />
                  <path d="M5 6v4" />
                  <path d="M19 14v4" />
                  <path d="M10 2v2" />
                  <path d="M7 8H3" />
                  <path d="M21 16h-4" />
                  <path d="M11 3H9" />
                </svg>
                {t.thePrompt}
              </h2>

              <div className="overflow-hidden rounded-xl border border-white/10 bg-zinc-900/50 shadow-md">
                {/* Header of prompt container */}
                <div className="flex items-center justify-between gap-4 border-b border-white/5 bg-zinc-900/80 px-4 py-2.5">
                  <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-zinc-500"
                    >
                      <path d="M12 19h8" />
                      <path d="m4 17 6-6-6-6" />
                    </svg>
                    <span className="font-mono">prompt.txt</span>
                    <span className="text-zinc-600" aria-hidden="true">·</span>
                    <span className="tabular-nums">{ad.prompt.split(' ').length} {t.wordsCount}</span>
                  </div>
                  
                  {/* Shared prompt copier */}
                  <CopyPromptButton prompt={ad.prompt} />
                </div>
                
                {/* Visual prompt string */}
                <pre className="px-5 py-4 font-mono text-sm leading-relaxed break-words whitespace-pre-wrap text-zinc-200">
                  <code>{ad.prompt}</code>
                </pre>
              </div>
            </section>

            {/* Why This Works Section */}
            <section className="mt-12">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-zinc-400"
                >
                  <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
                  <path d="M20 2v4" />
                  <path d="M22 4h-4" />
                  <circle cx="4" cy="20" r="2" />
                </svg>
                {t.whyThisWorks}
              </h2>
              <div className="space-y-6">
                {ad.whyThisWorks.map((paragraph, index) => (
                  <p key={index} className="max-w-prose text-base leading-relaxed text-zinc-300">
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>

            {/* Recreate CTA Banner */}
            <section className="relative mt-16 overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/40">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage:
                      'radial-gradient(60% 80% at 15% 0%, rgba(251, 146, 60, 0.15), transparent 70%), radial-gradient(50% 60% at 85% 30%, rgba(244, 63, 94, 0.1), transparent 70%)',
                  }}
                ></div>
              </div>
              <div className="relative p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
                <div>
                  <h2 className="text-xl font-semibold text-white">{t.shipOneLikeThis}</h2>
                  <p className="mt-2 max-w-md text-sm text-zinc-300">
                    {t.shipOneDesc}
                  </p>
                </div>
                <Link
                  className="group inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-medium text-black transition-colors hover:bg-zinc-200 focus-visible:outline-none"
                  href="/login"
                >
                  {t.recreateThisVideo}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    <path d="M7 17 17 7" />
                    <path d="M7 7h10v10" />
                  </svg>
                </Link>
              </div>
            </section>

            <p className="mt-12 text-xs text-zinc-600">{t.lastUpdated}</p>
          </article>
        </div>
      </div>

      {/* Bottom showcase section showing other talking head videos */}
      <section className="mx-auto w-full max-w-5xl border-t border-white/5 px-6 pt-16 pb-24">
        <h2 className="mb-8 text-lg font-semibold text-white">{t.moreUgcTitle} {t.categories['talking-head-videos'].title} {t.moreUgcSuffix}</h2>
        <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {moreVideos.map((item) => (
            <Link key={item.id} className="group block" href={`/examples/talking-head-videos/${item.slug}`}>
              <div className="overflow-hidden rounded-xl bg-zinc-900 border border-white/5 transition-all group-hover:border-white/15">
                <div className="relative w-full aspect-[9/16] overflow-hidden">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="pt-3">
                <h3 className="line-clamp-2 text-xs font-medium leading-snug text-white group-hover:text-zinc-200 transition-colors">
                  {item.title}
                </h3>
                <div className="mt-2 flex items-center gap-1 text-[10px] text-zinc-500">
                  {getPlatformIconSmall(item.platform)}
                  <span className="capitalize">{item.platform}</span>
                  <span>·</span>
                  <span>{item.category}</span>
                  <span>·</span>
                  <span>{item.duration}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
