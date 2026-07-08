import Link from 'next/link';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { buildMetadata } from '@/lib/seo';

// noindex: off-topic content (voice-AI/TTS, unrelated to RisePiks' product) — see AI-Search-Report.md
export const metadata: Metadata = buildMetadata({
  title: 'Voice AI Platform Comparisons',
  description: 'Compare Cartesia and ElevenLabs against other voice AI and text-to-speech platforms on latency, quality, and pricing.',
  path: '/comparison',
  noindex: true,
});

// Comparison cards data
const cartesiaComparisons = [
  { slug: 'cartesia-vs-amazon-polly', title: 'Cartesia vs Amazon Polly', competitorName: 'Amazon Polly' },
  { slug: 'cartesia-vs-bland', title: 'Cartesia vs Bland', competitorName: 'Bland' },
  { slug: 'cartesia-vs-deepgram', title: 'Cartesia vs Deepgram', competitorName: 'Deepgram' },
  { slug: 'cartesia-vs-elevenlabs', title: 'Cartesia vs ElevenLabs', competitorName: 'ElevenLabs' },
  { slug: 'cartesia-vs-google-tts', title: 'Cartesia vs Google TTS', competitorName: 'Google TTS' },
  { slug: 'cartesia-vs-hume', title: 'Cartesia vs Hume', competitorName: 'Hume' },
  { slug: 'cartesia-vs-microsoft-azure-tts', title: 'Cartesia vs Microsoft Azure Text-to-Speech', competitorName: 'Microsoft Azure' },
  { slug: 'cartesia-vs-murf-ai', title: 'Cartesia vs Murf AI', competitorName: 'Murf AI' },
  { slug: 'cartesia-vs-openai-speech-to-text', title: 'Cartesia vs OpenAI Speech to Text', competitorName: 'OpenAI' },
  { slug: 'cartesia-vs-playht', title: 'Cartesia vs PlayHT', competitorName: 'PlayHT' },
  { slug: 'cartesia-vs-resemble-ai', title: 'Cartesia vs Resemble AI', competitorName: 'Resemble AI' },
  { slug: 'cartesia-vs-smallest-ai', title: 'Cartesia vs Smallest AI', competitorName: 'Smallest AI' },
  { slug: 'cartesia-vs-typecast', title: 'Cartesia vs Typecast', competitorName: 'Typecast' },
];

const elevenlabsComparisons = [
  { slug: 'elevenlabs-vs-amazon-polly', title: 'ElevenLabs vs Amazon Polly', competitorName: 'Amazon Polly' },
  { slug: 'elevenlabs-vs-deepgram', title: 'ElevenLabs vs Deepgram', competitorName: 'Deepgram' },
  { slug: 'elevenlabs-vs-descript', title: 'ElevenLabs vs Descript', competitorName: 'Descript' },
  { slug: 'elevenlabs-vs-murf-ai', title: 'ElevenLabs vs Murf AI', competitorName: 'Murf AI' },
  { slug: 'elevenlabs-vs-narakeet', title: 'ElevenLabs vs Narakeet', competitorName: 'Narakeet' },
  { slug: 'elevenlabs-vs-openai-speech-to-text', title: 'ElevenLabs vs OpenAI Speech to Text', competitorName: 'OpenAI' },
  { slug: 'elevenlabs-vs-playht', title: 'ElevenLabs vs PlayHT', competitorName: 'PlayHT' },
  { slug: 'elevenlabs-vs-resemble-ai', title: 'ElevenLabs vs Resemble AI', competitorName: 'Resemble AI' },
  { slug: 'elevenlabs-vs-smallest-ai', title: 'ElevenLabs vs Smallest AI', competitorName: 'Smallest AI' },
  { slug: 'elevenlabs-vs-speechify', title: 'ElevenLabs vs Speechify', competitorName: 'Speechify' },
  { slug: 'elevenlabs-vs-typecast', title: 'ElevenLabs vs Typecast', competitorName: 'Typecast' },
];

// Cartesia logo component
function CartesiaLogo() {
  return (
    <svg
      width="90"
      height="83"
      viewBox="0 0 90 83"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-12 w-auto max-w-full md:h-14"
    >
      <path
        d="M89.1256 28.6346V51.252H77.9183L76.4474 49.2161L72.9215 44.3358L70.5208 41.0131L66.4165 35.3331L67.6578 41.0131L69.4514 49.2161L69.8956 51.252L71.245 57.4192L72.9215 65.092L73.0376 65.6225L74.8301 73.8241L76.6237 82.0274H51.3153L49.5216 73.8241L48.6137 69.6692L47.7291 65.6225L45.9355 57.4192L44.5874 51.252L43.2394 57.4192L41.4457 65.6225L40.5122 69.8934L39.6532 73.8241L37.8595 82.0274H12.5021L14.2958 73.8241L16.0393 65.8445V65.8435L16.2042 65.7215L16.339 65.6225L24.3069 59.7214L27.4162 57.4192L32.4095 53.7207L35.7439 51.252H0V28.6346H24.1731L24.3069 28.0255L25.0544 24.6081L26.8469 16.405L28.6406 8.2019L30.4331 0H58.6925L60.485 8.2019L60.8605 9.9186L56.7162 12.9875L52.1007 16.405L48.6137 18.9878L41.0246 24.6081L40.5122 24.987L35.5868 28.6346H89.1256Z"
        fill="currentColor"
      />
    </svg>
  );
}

// ElevenLabs logo placeholder component
function ElevenLabsLogo() {
  return (
    <div className="text-2xl font-bold">ElevenLabs</div>
  );
}

function ComparisonCard({ slug, title, competitorName, primaryLogo }: { slug: string; title: string; competitorName: string; primaryLogo: React.ReactNode }) {
  return (
    <div className="bg-background group transition-all duration-300 hover:bg-muted hover:shadow-xl hover:scale-[1.02]">
      <Link
        href={`/comparison/${slug}`}
        className="flex h-full flex-col items-center gap-6 px-6 py-12 md:px-12 md:py-14"
      >
        <div className="grid w-full grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-6 md:gap-8 transition-all duration-300 group-hover:text-cartesia-verdant">
          <div className="flex h-16 min-w-0 items-center justify-end md:h-20">
            {primaryLogo}
          </div>
          <span className="font-display text-xl leading-none text-muted-foreground/70 md:text-2xl group-hover:text-cartesia-verdant">
            vs
          </span>
          <div className="flex h-16 min-w-0 items-center justify-start md:h-20">
            <div className="flex h-full max-w-full items-center text-foreground">
              <div className="text-lg font-semibold">{competitorName}</div>
            </div>
          </div>
        </div>
        <p className="text-sm leading-tight text-muted-foreground md:text-base transition-all duration-300 group-hover:text-foreground">
          {title}
        </p>
      </Link>
    </div>
  );
}

export default function ComparisonPage() {
  return (
    <main className="overflow-x-clip text-foreground">
      <Navbar />
      
      {/* Hero */}
      <div className="site-cols">
        <div className="col-[content] border-border border-x">
          <div className="px-6 pt-14 pb-10 md:px-12 md:pt-22 md:pb-16 xl:pt-28 grid grid-cols-1 gap-x-16 gap-y-8 xl:grid-cols-[auto_minmax(0,1fr)] xl:items-baseline-last xl:[grid-template-areas:'title_lead'_'actions_actions']">
            <div className="flex flex-col gap-4 xl:w-164 xl:[grid-area:title]">
              <h1 className="font-display font-medium text-foreground text-4xl leading-tight text-balance">
                <span className="text-cartesia-verdant">Explore</span> voice AI platforms.
              </h1>
            </div>
            <div className="space-y-4 text-xl leading-tight text-foreground xl:[grid-area:lead]">
              Side-by-side comparisons across latency, voice quality, cloning,
              and pricing.
            </div>
          </div>
        </div>
      </div>

      {/* Separator */}
      <div className="col-[full] site-cols relative">
        <div
          data-orientation="horizontal"
          role="separator"
          aria-orientation="horizontal"
          data-slot="separator"
          className="bg-border shrink-0 data-horizontal:h-px data-horizontal:w-full data-vertical:w-px data-vertical:self-stretch col-[full] h-10 border-b"
        ></div>
        <div className="col-[content] relative" aria-hidden="true">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute z-2 size-6 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center top-1/2 left-0 -mt-[0.5px] ml-[0.5px]"
          >
            <div className="size-3 bg-border rotate-45"></div>
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute z-2 size-6 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center top-1/2 left-full -mt-[0.5px] -ml-[0.5px]"
          >
            <div className="size-3 bg-border rotate-45"></div>
          </div>
        </div>
      </div>

      {/* Cartesia Comparison Grid */}
      <div className="col-[content] border-border border-x">
        <div className="flex flex-col gap-6 px-6 py-8 md:px-12 md:py-12 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          <div className="flex min-w-0 flex-col gap-3">
            <h2 className="font-display font-medium text-foreground text-2xl leading-tight">
              Cartesia vs. the rest.
            </h2>
            <p className="max-w-xl leading-tight text-muted-foreground">
              How Cartesia's voice AI stacks up across latency, quality, cloning, and pricing.
            </p>
          </div>
        </div>

        <div className="grid gap-px bg-border grid-cols-1 md:grid-cols-2 xl:grid-cols-3 border-t border-border">
          {cartesiaComparisons.map((c) => (
            <ComparisonCard
              key={c.slug}
              slug={c.slug}
              title={c.title}
              competitorName={c.competitorName}
              primaryLogo={<CartesiaLogo />}
            />
          ))}
        </div>
      </div>

      {/* Separator between sections */}
      <div className="col-[full] site-cols relative">
        <div
          data-orientation="horizontal"
          role="separator"
          aria-orientation="horizontal"
          data-slot="separator"
          className="bg-border shrink-0 data-horizontal:h-px data-horizontal:w-full data-vertical:w-px data-vertical:self-stretch col-[full] h-10 border-b"
        ></div>
      </div>

      {/* ElevenLabs Comparison Grid */}
      <div className="col-[content] border-border border-x">
        <div className="flex flex-col gap-6 px-6 py-8 md:px-12 md:py-12 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          <div className="flex min-w-0 flex-col gap-3">
            <h2 className="font-display font-medium text-foreground text-2xl leading-tight">
              ElevenLabs comparisons.
            </h2>
            <p className="max-w-xl leading-tight text-muted-foreground">
              Side-by-side comparisons of ElevenLabs and other voice providers.
            </p>
          </div>
        </div>

        <div className="grid gap-px bg-border grid-cols-1 md:grid-cols-2 xl:grid-cols-3 border-t border-border">
          {elevenlabsComparisons.map((c) => (
            <ComparisonCard
              key={c.slug}
              slug={c.slug}
              title={c.title}
              competitorName={c.competitorName}
              primaryLogo={<ElevenLabsLogo />}
            />
          ))}
        </div>
      </div>

      {/* Alternatives Section */}
      <section className="site-cols">
        <div className="col-[content] border-border border-x py-12 px-6 md:px-12 bg-[#001a15] text-white">
          <h2 className="font-serif text-3xl mb-8 text-[#4ECBA0]">Alternatives</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link href="/comparison/cartesia-vs-amazon-polly" className="text-lg hover:text-[#4ECBA0] transition-colors">
              Cartesia vs Amazon Polly
            </Link>
            <Link href="/comparison/cartesia-vs-elevenlabs" className="text-lg hover:text-[#4ECBA0] transition-colors">
              Cartesia vs ElevenLabs
            </Link>
            <Link href="/comparison/cartesia-vs-playht" className="text-lg hover:text-[#4ECBA0] transition-colors">
              Cartesia vs PlayHT
            </Link>
            <Link href="/comparison/elevenlabs-vs-amazon-polly" className="text-lg hover:text-[#4ECBA0] transition-colors">
              ElevenLabs vs Amazon Polly
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
