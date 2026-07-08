import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

// noindex: off-topic content (voice-AI/TTS, unrelated to RisePiks' product) — see AI-Search-Report.md
import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Comparing Cartesia and Amazon Polly Voice Models',
  description: 'Cartesia offers ultra-fast voice generation at 40ms latency, ultra-realistic voices with no hallucinations, and infinite character limits. In contrast, the...',
  path: '/comparison/cartesia-vs-amazon-polly',
  noindex: true,
});

export default function ComparisonPage() {
  return (
    <main className="bg-[#fafafa] text-[#1a1a1a] overflow-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="site-cols">
        <div className="col-[content] border-border border-x py-16 px-6 md:px-12">
          <div className="grid grid-cols-1 xl:grid-cols-[1fr_1fr] gap-12 items-center">
            <div className="space-y-8">
              <h1 className="font-serif text-4xl md:text-5xl leading-tight text-[#1a1a1a]">
                Comparing Cartesia and Amazon Polly Voice Models
              </h1>
              <p className="text-xl md:text-2xl text-[#333]">
                Comparing Cartesia and Amazon Polly Voice Models. Discover the differences in features, pricing, and performance.
              </p>
              <div className="flex gap-4">
                <button className="px-5 py-3 bg-[#004d3c] text-white rounded-lg font-semibold hover:bg-[#003d2c] transition-colors">
                  Try Cartesia
                </button>
                <button className="px-5 py-3 bg-transparent border border-[#d4d4d4] text-[#1a1a1a] rounded-lg font-semibold hover:bg-[#f0f0f0] transition-colors">
                  Talk to Sales
                </button>
              </div>
            </div>
            <div className="flex flex-col items-center justify-center gap-8 py-12">
              <div className="flex items-center justify-center">
                <svg width="200" height="80" viewBox="0 0 90 83" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M89.1256 28.6346V51.252H77.9183L76.4474 49.2161L72.9215 44.3358L70.5208 41.0131L66.4165 35.3331L67.6578 41.0131L69.4514 49.2161L69.8956 51.252L71.245 57.4192L72.9215 65.092L73.0376 65.6225L74.8301 73.8241L76.6237 82.0274H51.3153L49.5216 73.8241L48.6137 69.6692L47.7291 65.6225L45.9355 57.4192L44.5874 51.252L43.2394 57.4192L41.4457 65.6225L40.5122 69.8934L39.6532 73.8241L37.8595 82.0274H12.5021L14.2958 73.8241L16.0393 65.8445V65.8435L16.2042 65.7215L16.339 65.6225L24.3069 59.7214L27.4162 57.4192L32.4095 53.7207L35.7439 51.252H0V28.6346H24.1731L24.3069 28.0255L25.0544 24.6081L26.8469 16.405L28.6406 8.2019L30.4331 0H58.6925L60.485 8.2019L60.8605 9.9186L56.7162 12.9875L52.1007 16.405L48.6137 18.9878L41.0246 24.6081L40.5122 24.987L35.5868 28.6346H89.1256Z" fill="#004d3c"/>
                </svg>
              </div>
              <span className="font-serif text-3xl text-[#888]">VS</span>
              <div className="flex items-center justify-center">
                <div className="bg-white border border-gray-200 rounded-xl p-4">
                  <svg width="120" height="100" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="45" fill="none" stroke="#ccc" strokeWidth="2"/>
                    <path d="M50 20 L70 50 L50 80 L30 50 Z" fill="#0066cc"/>
                    <path d="M45 35 Q50 40 55 35 Q50 50 55 65 Q50 60 45 65 Q50 50 45 35" fill="white"/>
                  </svg>
                  <p className="text-xs text-center text-gray-500 mt-2">Amazon Polly</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="site-cols">
        <div className="col-[content] border-border border-x py-12 px-6 md:px-12">
          <div className="max-w-4xl">
            <h2 className="font-serif text-3xl mb-4">Comparing Cartesia and Amazon Polly Voice Models</h2>
            <p className="text-lg text-[#555] leading-relaxed">
              Cartesia offers ultra-fast voice generation at 40ms latency, ultra-realistic voices with no hallucinations, and infinite character limits. In contrast, the other option has a higher latency and limited character requests.
            </p>
          </div>
        </div>
      </section>

      {/* Feature Comparison Table */}
      <section className="site-cols">
        <div className="col-[content] border-border border-x">
          <div className="grid grid-cols-3">
            <div className="border-r border-gray-200"></div>
            <div className="flex items-center justify-center py-8 border-r border-gray-200">
              <svg width="200" height="80" viewBox="0 0 90 83" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M89.1256 28.6346V51.252H77.9183L76.4474 49.2161L72.9215 44.3358L70.5208 41.0131L66.4165 35.3331L67.6578 41.0131L69.4514 49.2161L69.8956 51.252L71.245 57.4192L72.9215 65.092L73.0376 65.6225L74.8301 73.8241L76.6237 82.0274H51.3153L49.5216 73.8241L48.6137 69.6692L47.7291 65.6225L45.9355 57.4192L44.5874 51.252L43.2394 57.4192L41.4457 65.6225L40.5122 69.8934L39.6532 73.8241L37.8595 82.0274H12.5021L14.2958 73.8241L16.0393 65.8445V65.8435L16.2042 65.7215L16.339 65.6225L24.3069 59.7214L27.4162 57.4192L32.4095 53.7207L35.7439 51.252H0V28.6346H24.1731L24.3069 28.0255L25.0544 24.6081L26.8469 16.405L28.6406 8.2019L30.4331 0H58.6925L60.485 8.2019L60.8605 9.9186L56.7162 12.9875L52.1007 16.405L48.6137 18.9878L41.0246 24.6081L40.5122 24.987L35.5868 28.6346H89.1256Z" fill="#004d3c"/>
              </svg>
            </div>
            <div className="flex items-center justify-center py-8">
              <div className="bg-white border border-gray-200 rounded-lg p-2">
                <svg width="80" height="70" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="#ccc" strokeWidth="2"/>
                  <path d="M50 20 L70 50 L50 80 L30 50 Z" fill="#0066cc"/>
                </svg>
                <p className="text-xs text-center text-gray-500 mt-1">Amazon Polly</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200">
            {/* Row: Latency */}
            <div className="grid grid-cols-3 border-b border-gray-200">
              <div className="px-8 py-6 border-r border-gray-200 font-semibold text-[#1a1a1a]">Latency</div>
              <div className="px-8 py-6 border-r border-gray-200 text-[#1a1a1a]">40ms for the Sonic Turbo model, 90ms for the Sonic 2 model</div>
              <div className="px-8 py-6 text-[#555]">100ms - 500ms + network time</div>
            </div>
            {/* Row: Voice Quality */}
            <div className="grid grid-cols-3 border-b border-gray-200 bg-[#f5f5f5]">
              <div className="px-8 py-6 border-r border-gray-200 font-semibold text-[#1a1a1a]">Voice Quality</div>
              <div className="px-8 py-6 border-r border-gray-200 text-[#1a1a1a]">Consistently rated as more natural, expressive, and realistic in blinded human evaluations</div>
              <div className="px-8 py-6 text-[#555]">Less depth and reliability ratings in human evals</div>
            </div>
            {/* Row: Character Limits */}
            <div className="grid grid-cols-3 border-b border-gray-200">
              <div className="px-8 py-6 border-r border-gray-200 font-semibold text-[#1a1a1a]">Character Limits</div>
              <div className="px-8 py-6 border-r border-gray-200 text-[#1a1a1a]">Infinite request length</div>
              <div className="px-8 py-6 text-[#555]">Limited character count for longer texts</div>
            </div>
            {/* Row: Instant Cloning */}
            <div className="grid grid-cols-3 border-b border-gray-200 bg-[#f5f5f5]">
              <div className="px-8 py-6 border-r border-gray-200 font-semibold text-[#1a1a1a]">Instant Cloning</div>
              <div className="px-8 py-6 border-r border-gray-200 text-[#1a1a1a]">Requires 3 seconds of audio</div>
              <div className="px-8 py-6 text-[#555]">Not supported</div>
            </div>
            {/* Row: Professional Voice Cloning */}
            <div className="grid grid-cols-3 border-b border-gray-200">
              <div className="px-8 py-6 border-r border-gray-200 font-semibold text-[#1a1a1a]">Professional Voice Cloning</div>
              <div className="px-8 py-6 border-r border-gray-200 text-[#1a1a1a]">Requires 30 minutes of audio</div>
              <div className="px-8 py-6 text-[#555]">Not supported</div>
            </div>
            {/* Row: Pronunciation Accuracy */}
            <div className="grid grid-cols-3 border-b border-gray-200 bg-[#f5f5f5]">
              <div className="px-8 py-6 border-r border-gray-200 font-semibold text-[#1a1a1a]">Pronunciation Accuracy</div>
              <div className="px-8 py-6 border-r border-gray-200 text-[#1a1a1a]">IPA support with strong contextual understanding</div>
              <div className="px-8 py-6 text-[#555]">IPA support, isolated pronunciation</div>
            </div>
            {/* Row: Voice Customizations */}
            <div className="grid grid-cols-3 border-b border-gray-200">
              <div className="px-8 py-6 border-r border-gray-200 font-semibold text-[#1a1a1a]">Voice Customizations</div>
              <div className="px-8 py-6 border-r border-gray-200 text-[#1a1a1a]">Slider control for speed and emotion + synthetic voice mixing and design</div>
              <div className="px-8 py-6 text-[#555]">Stability, similarity, and style exaggeration controls</div>
            </div>
            {/* Row: Telephony Optimization */}
            <div className="grid grid-cols-3 border-b border-gray-200 bg-[#f5f5f5]">
              <div className="px-8 py-6 border-r border-gray-200 font-semibold text-[#1a1a1a]">Telephony Optimization</div>
              <div className="px-8 py-6 border-r border-gray-200 text-[#1a1a1a]">8kHz audio, telephony optimized voices</div>
              <div className="px-8 py-6 text-[#555]">8kHz audio</div>
            </div>
            {/* Row: Flexible deployments */}
            <div className="grid grid-cols-3 border-b border-gray-200">
              <div className="px-8 py-6 border-r border-gray-200 font-semibold text-[#1a1a1a]">Flexible deployments</div>
              <div className="px-8 py-6 border-r border-gray-200 text-[#1a1a1a]">Supports both on-prem and on-device deployments</div>
              <div className="px-8 py-6 text-[#555]">No on-device or on-prem support</div>
            </div>
            {/* Row: Languages Supported */}
            <div className="grid grid-cols-3">
              <div className="px-8 py-6 border-r border-gray-200 font-semibold text-[#1a1a1a]">Languages Supported</div>
              <div className="px-8 py-6 border-r border-gray-200 text-[#1a1a1a]">15 languages with extensive dialect coverage</div>
              <div className="px-8 py-6 text-[#555]">29</div>
            </div>
          </div>
        </div>
      </section>

      {/* Cartesia Capabilities Section */}
      <section className="site-cols">
        <div className="col-[content] border-border border-x py-12 px-6 md:px-12">
          <h2 className="font-serif text-3xl mb-12">Cartesia - Advanced AI Voice Capabilities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="border-r border-gray-200 px-6 py-8">
              <h3 className="font-serif text-2xl mb-4">Low Latency Performance</h3>
              <p className="text-[#555]">
                Cartesia's Sonic model boasts a low latency of 135ms, ensuring real-time interactions.
              </p>
            </div>
            <div className="border-r border-gray-200 px-6 py-8">
              <h3 className="font-serif text-2xl mb-4">High-Quality Voice Cloning</h3>
              <p className="text-[#555]">
                Instantly clone voices with just 3 seconds of audio, delivering high-fidelity results.
              </p>
            </div>
            <div className="border-r border-gray-200 px-6 py-8">
              <h3 className="font-serif text-2xl mb-4">Ultra-Realistic Voices</h3>
              <p className="text-[#555]">
                Cartesia provides lifelike voices that are nearly indistinguishable from human speech.
              </p>
            </div>
            <div className="px-6 py-8">
              <h3 className="font-serif text-2xl mb-4">Enterprise Ready</h3>
              <p className="text-[#555]">
                Enterprise-grade reliability with 99.9% uptime, SOC2 compliance, and full on-premises support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Voice Quality Comparison */}
      <section className="site-cols">
        <div className="col-[content] border-border border-x py-12 px-6 md:px-12">
          <h2 className="font-serif text-3xl mb-6">How they stack up</h2>
        </div>
      </section>

      <section className="site-cols">
        <div className="col-[content] border-border border-x py-12 px-6 md:px-12">
          <div className="max-w-4xl">
            <h3 className="font-serif text-3xl mb-6">Voice Quality Comparison</h3>
            <p className="text-lg text-[#333] leading-relaxed">
              In evaluating voice quality, Cartesia consistently outperforms Amazon Polly. Cartesia's Sonic model has received a score of 4.7 in independent evaluations, while Amazon Polly scored 4.38. This difference highlights Cartesia's superior naturalness and emotional sensitivity in voice output. Furthermore, Cartesia's voices are designed to be nearly indistinguishable from human speech, providing a more engaging experience for users. This commitment to quality makes Cartesia a preferred choice for applications requiring lifelike voice interactions.
            </p>
          </div>
        </div>
      </section>

      {/* Latency Performance */}
      <section className="site-cols">
        <div className="col-[content] border-border border-x py-12 px-6 md:px-12">
          <div className="max-w-4xl">
            <h3 className="font-serif text-3xl mb-6">Latency Performance Test</h3>
            <p className="text-lg text-[#333] leading-relaxed">
              Latency is crucial for real-time applications. Cartesia measures latency using the Time to First Audio (TTFA) metric, achieving a remarkable TTFA of 199 ms. In comparison, Amazon Polly's latency is significantly higher, at 300 ms. This efficiency is due to Cartesia's innovative State Space Models (SSMs), which optimize performance far beyond traditional transformer architectures. The low latency of Cartesia's Sonic model ensures that users experience seamless interactions, making it ideal for applications like customer support and gaming.
            </p>
          </div>
        </div>
      </section>

      {/* Hallucination Rate */}
      <section className="site-cols">
        <div className="col-[content] border-border border-x py-12 px-6 md:px-12 bg-[#f8f8f8]">
          <div className="max-w-4xl">
            <h3 className="font-serif text-3xl mb-6">Hallucination Rate Analysis</h3>
            <p className="text-lg text-[#333] leading-relaxed">
              Cartesia stands out with its no hallucination feature, ensuring that voice outputs are accurate and authentic. This is achieved through advanced AI voice cloning technology that eliminates errors and maintains clarity. In contrast, Amazon Polly may experience occasional inaccuracies in voice generation. Cartesia's commitment to delivering crystal-clear audio enhances user trust and satisfaction, making it a reliable choice for applications that require high fidelity in voice outputs.
            </p>
          </div>
        </div>
      </section>

      {/* Voice Cloning Showdown */}
      <section className="site-cols">
        <div className="col-[content] border-border border-x py-12 px-6 md:px-12">
          <div className="max-w-4xl">
            <h3 className="font-serif text-3xl mb-6">Voice Cloning Showdown</h3>
            <p className="text-lg text-[#333] leading-relaxed">
              When it comes to voice cloning, Cartesia excels with its ability to create an instant clone from just 3 seconds of audio. In contrast, Amazon Polly has restrictions on cloning capabilities, requiring longer audio samples. Cartesia's advanced embedding technology ensures high-quality voice replication, maintaining accents and voice quality even in noisy conditions. Additionally, Cartesia's voice mixing and design features provide a wider variety of voices, making it a superior choice for diverse applications.
            </p>
          </div>
        </div>
      </section>

      {/* Voice Design Controllability */}
      <section className="site-cols">
        <div className="col-[content] border-border border-x py-12 px-6 md:px-12 bg-[#f8f8f8]">
          <div className="max-w-4xl">
            <h3 className="font-serif text-3xl mb-6">Voice Design Controllability</h3>
            <p className="text-lg text-[#333] leading-relaxed">
              Cartesia offers unique voice design controllability features, including emotion and speed modulation, allowing users to create refined voice adjustments that sound natural. This capability enables users to localize voices to match different accents, enhancing the overall user experience. In contrast, Amazon Polly provides limited control options, focusing mainly on stability and similarity without the nuanced adjustments available in Cartesia's offerings. This flexibility makes Cartesia a more versatile tool for developers and content creators.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Comparison */}
      <section className="site-cols">
        <div className="col-[content] border-border border-x py-12 px-6 md:px-12">
          <h2 className="font-serif text-3xl mb-12">Pricing Comparison for Cartesia and Amazon Polly</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="border-r border-gray-200">
              <div className="px-8 py-6 border-b border-gray-200">
                <svg width="200" height="80" viewBox="0 0 90 83" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M89.1256 28.6346V51.252H77.9183L76.4474 49.2161L72.9215 44.3358L70.5208 41.0131L66.4165 35.3331L67.6578 41.0131L69.4514 49.2161L69.8956 51.252L71.245 57.4192L72.9215 65.092L73.0376 65.6225L74.8301 73.8241L76.6237 82.0274H51.3153L49.5216 73.8241L48.6137 69.6692L47.7291 65.6225L45.9355 57.4192L44.5874 51.252L43.2394 57.4192L41.4457 65.6225L40.5122 69.8934L39.6532 73.8241L37.8595 82.0274H12.5021L14.2958 73.8241L16.0393 65.8445V65.8435L16.2042 65.7215L16.339 65.6225L24.3069 59.7214L27.4162 57.4192L32.4095 53.7207L35.7439 51.252H0V28.6346H24.1731L24.3069 28.0255L25.0544 24.6081L26.8469 16.405L28.6406 8.2019L30.4331 0H58.6925L60.485 8.2019L60.8605 9.9186L56.7162 12.9875L52.1007 16.405L48.6137 18.9878L41.0246 24.6081L40.5122 24.987L35.5868 28.6346H89.1256Z" fill="#004d3c"/>
                </svg>
              </div>
              <div className="px-8 py-6 border-b border-gray-200 text-[#1a1a1a] font-medium">Free - $0 per month with 20K free credits</div>
              <div className="px-8 py-6 border-b border-gray-200 text-[#1a1a1a] font-medium">Pro - $5 per month with 100K credits</div>
              <div className="px-8 py-6 border-b border-gray-200 text-[#1a1a1a] font-medium">Startup - $49 per month with 1.25M credits</div>
              <div className="px-8 py-6 border-b border-gray-200 text-[#1a1a1a] font-medium">Scale - $299 per month with 8M credits</div>
              <div className="px-8 py-6 text-[#1a1a1a] font-medium">Enterprise - trusted by Fortune 500 companies</div>
            </div>
            <div>
              <div className="px-8 py-6 border-b border-gray-200 flex items-center">
                <div className="bg-white border border-gray-200 rounded-lg p-2">
                  <svg width="60" height="60" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="45" fill="none" stroke="#ccc" strokeWidth="2"/>
                    <path d="M50 20 L70 50 L50 80 L30 50 Z" fill="#0066cc"/>
                  </svg>
                </div>
              </div>
              <div className="px-8 py-6 border-b border-gray-200 text-[#555]">Standard voices priced at $4.00 per 1 million characters</div>
              <div className="px-8 py-6 border-b border-gray-200 text-[#555]">Neural voices priced at $16.00 per 1 million characters</div>
              <div className="px-8 py-6 border-b border-gray-200 text-[#555]">Long-Form voices priced at $100.00 per 1 million characters</div>
              <div className="px-8 py-6 border-b border-gray-200 text-[#555]">Generative voices priced at $30 per 1 million characters</div>
              <div className="px-8 py-6 text-[#555]">Custom pricing based on usage and requirements</div>
            </div>
          </div>
        </div>
      </section>      {/* Alternatives Section */}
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
