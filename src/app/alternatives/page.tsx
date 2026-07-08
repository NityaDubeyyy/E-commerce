import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { buildMetadata } from '@/lib/seo';

// noindex: off-topic content (voice-AI/TTS, unrelated to RisePiks' product) — see AI-Search-Report.md
export const metadata: Metadata = buildMetadata({
  title: 'The 4 Best Voice AI Alternatives for Realistic Conversations (2026)',
  description:
    'Cartesia makes you build ultra-realistic voice AI at 40ms latency. This guide compares the four best voice AI alternatives: Cartesia, ElevenLabs, PlayHT, and Deepgram.',
  path: '/alternatives',
  noindex: true,
});

export default function AlternativesPage() {
  return (
    <main className="min-h-screen bg-[#f9f9f7] text-[#1a1a1a]">
      <Navbar />
      
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Left Column */}
          <div className="flex-1">
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-8 leading-tight">
              The 4 Best Voice AI Alternatives for Realistic Conversations (2026)
            </h1>
            
            {/* Author and Date */}
            <div className="flex items-center gap-4 mb-8 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-blue-500 flex items-center justify-center text-white font-bold">
                R
              </div>
              <div className="text-sm text-gray-600">
                RisePiks Team · Last updated Jul 4, 2026
              </div>
              <div className="ml-auto flex items-center gap-2 text-sm text-gray-500">
                <span>Summarize with:</span>
                <button className="px-3 py-1 bg-gray-100 rounded-full flex items-center gap-2 hover:bg-gray-200 transition-colors">
                  <span>🌐</span> ChatGPT
                </button>
                <button className="px-3 py-1 bg-gray-100 rounded-full flex items-center gap-2 hover:bg-gray-200 transition-colors">
                  <span>🗼</span> Perplexity
                </button>
              </div>
            </div>

            {/* Hero Image Placeholder */}
            <div className="w-full h-80 bg-gradient-to-b from-white to-[#c6f3eb] rounded-2xl mb-8 flex flex-col items-center justify-center gap-4 border border-gray-200">
              <div className="text-2xl font-bold text-[#004d3c]">RisePiks</div>
              <div className="w-24 h-24 border-2 border-[#004d3c] rounded-xl flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" stroke="#004d3c" strokeWidth="2" className="w-12 h-12">
                  <path d="M12 2a10 10 0 0 1 10 10 10 10 0 0 1-10 10 10 10 0 0 1-10-10 10 10 0 0 1 10-10z" />
                  <path d="M12 2v20" />
                  <path d="M2 12h20" />
                </svg>
              </div>
              <h2 className="font-serif text-3xl font-bold">
                The 4 Best Voice AI Alternatives for Realistic Conversations (2026)
              </h2>
            </div>

            {/* Summary Section */}
            <div className="bg-[#e7f4ed] border border-[#96d4bb] rounded-2xl p-6 mb-12">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-[#006b4e] text-xl">📋</span>
                <h3 className="text-lg font-bold text-[#004d3c] uppercase tracking-wider">SUMMARY</h3>
              </div>
              <p className="text-lg leading-relaxed text-[#003d2e]">
                Cartesia makes you build ultra-realistic voice AI at 40ms latency. This guide compares the four best voice AI alternatives: Cartesia, ElevenLabs, PlayHT, and Deepgram, on how they actually work, their latency, and who each one fits. Cartesia leads for teams that want real-time interactions without hallucinations; the others win for batch content, multilingual voices, and existing integrations.
              </p>
            </div>

            {/* Intro Content */}
            <div className="prose prose-lg max-w-none mb-12">
              <p className="text-xl leading-relaxed text-gray-700">
                If you&apos;re shopping for a voice AI alternative, you&apos;ve probably already looked at latency or voice quality. Cartesia makes a great real-time voice solution, but every tool has its strengths. That&apos;s fine for most use cases, but for real-time agent workflows, you need something fast and reliable. We&apos;ve spent the last few months testing all of these tools, and the output quality is close enough now that it isn&apos;t the only deciding factor anymore. What decides it is how much work sits between you and a finished interaction.
              </p>
              <p className="text-xl leading-relaxed text-gray-700 mt-6">
                This guide is written by the RisePiks team, so here&apos;s the honest disclosure: Cartesia is our pick for one specific, very common job, and I&apos;ll show you why. For three other jobs, a different tool here wins, and I&apos;ll point you to it. Nothing on this list is bad. They&apos;re built for different work.
              </p>
            </div>

            {/* Image Placeholder */}
            <div className="w-full h-64 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl mb-8 flex items-center justify-center border border-gray-300">
              <div className="text-gray-500">Product Image Placeholder</div>
              <div className="absolute bottom-4 right-4 bg-white/90 px-3 py-1 rounded text-xs font-bold text-gray-700">
                RisePiks
              </div>
            </div>

            {/* What Is Section */}
            <div className="mb-12">
              <h2 className="font-serif text-3xl font-bold mb-4">What Is Cartesia?</h2>
              <p className="text-lg leading-relaxed text-gray-700">
                <strong className="text-blue-600">Cartesia</strong> is an AI voice platform built around ultra-low latency (40ms) and zero hallucinations. It has 15+ languages with extensive dialect coverage. The pitch is narrow on purpose, and it&apos;s the one thing Cartesia nails: real-time, low-latency interactions. You&apos;d struggle to tell apart from a real human on a call. Send text, get speech, wait milliseconds — and you&apos;ve got a believable interaction. Instant cloning and professional cloning are there too. When we ran it, the voice delivery genuinely held up, so for an agent handling customer calls, that&apos;s a real edge.
              </p>
            </div>

            {/* Platform Preview Placeholder */}
            <div className="w-full bg-white rounded-2xl border border-gray-200 p-6 mb-12 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="h-40 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                  <span className="text-gray-500">Preview 1</span>
                </div>
                <div className="h-40 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                  <span className="text-gray-500">Preview 2</span>
                </div>
                <div className="h-40 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                  <span className="text-gray-500">Preview 3</span>
                </div>
              </div>
              <div className="text-center mt-4">
                <h3 className="font-serif text-2xl font-bold mb-2">
                  Create realistic voices <em className="italic">with AI</em>
                </h3>
                <p className="text-sm text-gray-600 mb-4">Use our library of ultra-realistic voices, or create your own voice clone</p>
                <div className="flex justify-center gap-4">
                  <button className="px-6 py-2 bg-black text-white rounded-full font-semibold hover:bg-gray-800 transition-colors">
                    Start Creating
                  </button>
                  <button className="px-6 py-2 bg-white border border-gray-300 rounded-full font-semibold hover:bg-gray-50 transition-colors flex items-center gap-2">
                    <span>G</span> Continue with Google
                  </button>
                </div>
              </div>
            </div>

            {/* More Content */}
            <div className="mb-12">
              <p className="text-lg leading-relaxed text-gray-700 italic">
                Cartesia&apos; specialty: ultra-low-latency AI voices delivering realistic speech to users.
              </p>
              <p className="text-lg leading-relaxed text-gray-700 mt-4">
                So why do people look past it? Part of it is the feature set, being focused only on voice. But the constraints are there for a reason: focused on performance. No unnecessary features, just fast, reliable voice generation. And it isn&apos;t cheap, but for real-time use cases, the cost makes sense. If realistic, real-time AI voices are the whole strategy, Cartesia stays the strongest pick. If they&apos;re not, the four tools below get you to the finish line faster.
              </p>
            </div>

            {/* At a Glance Heading */}
            <h2 className="font-serif text-4xl font-bold mb-4">The Voice AI Alternatives at a Glance</h2>
            <p className="text-lg leading-relaxed text-gray-700 mb-8">
              Before we go deep, here&apos;s the whole field side by side.
            </p>

            {/* Comparison Table */}
            <div className="overflow-x-auto mb-12">
              <table className="w-full border-collapse">
                <thead className="bg-[#eff6ff]">
                  <tr>
                    <th className="p-4 border border-gray-200 text-left text-lg font-bold">Tool</th>
                    <th className="p-4 border border-gray-200 text-left text-lg font-bold">How you make the voice work</th>
                    <th className="p-4 border border-gray-200 text-left text-lg font-bold">Entry price</th>
                    <th className="p-4 border border-gray-200 text-left text-lg font-bold">Latency</th>
                    <th className="p-4 border border-gray-200 text-left text-lg font-bold">Best for</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  <tr className="hover:bg-gray-50">
                    <td className="p-4 border border-gray-200 font-bold text-lg">Cartesia</td>
                    <td className="p-4 border border-gray-200">Ultra-low-latency API</td>
                    <td className="p-4 border border-gray-200">$0/mo (free tier)</td>
                    <td className="p-4 border border-gray-200">40ms - 90ms</td>
                    <td className="p-4 border border-gray-200">Real-time interactions, no hallucinations</td>
                  </tr>
                  <tr className="bg-gray-50 hover:bg-gray-100">
                    <td className="p-4 border border-gray-200 font-bold text-lg">ElevenLabs</td>
                    <td className="p-4 border border-gray-200">Web interface + API</td>
                    <td className="p-4 border border-gray-200">$1/mo</td>
                    <td className="p-4 border border-gray-200">Variable</td>
                    <td className="p-4 border border-gray-200">Batch content, ultra-realistic voices</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="p-4 border border-gray-200 font-bold text-lg">PlayHT</td>
                    <td className="p-4 border border-gray-200">Web interface + API</td>
                    <td className="p-4 border border-gray-200">$31/mo</td>
                    <td className="p-4 border border-gray-200">Variable</td>
                    <td className="p-4 border border-gray-200">Multilingual content, marketing assets</td>
                  </tr>
                  <tr className="bg-gray-50 hover:bg-gray-100">
                    <td className="p-4 border border-gray-200 font-bold text-lg">Deepgram</td>
                    <td className="p-4 border border-gray-200">API-first, speech-to-text + text-to-speech</td>
                    <td className="p-4 border border-gray-200">$0.006/min</td>
                    <td className="p-4 border border-gray-200">Variable</td>
                    <td className="p-4 border border-gray-200">Speech-to-text + text-to-speech combo</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* How We Compared Section */}
            <section id="how-we-compared" className="mb-16">
              <h2 className="font-serif text-4xl font-bold mb-6">How We Compared These Tools</h2>
              <p className="text-xl leading-relaxed text-gray-700 mb-6">
                This is a workflow-and-fit comparison, not a single-metric lab test. We made real voices and interactions in each tool, and the ratings come from each vendor's profiles as of 2026, linked per section. One axis got the most weight because it's the one that actually changes a user's day: how many steps stand between an idea and a finished, usable voice. Where a tool clearly wins on a different axis, latency, voice realism, cloning depth, we say so.
              </p>
            </section>

            {/* Cartesia Section */}
            <section id="cartesia" className="mb-16">
              <h2 className="font-serif text-4xl font-bold mb-6">
                1. Cartesia, Best for Real-Time Interactions Without Hallucinations
              </h2>
              <p className="text-xl leading-relaxed text-gray-700 mb-6">
                Cartesia throws out the two things every other tool here keeps: hallucinations and high latency. There's no wait time, no unexpected output. You send text, get speech back in 40ms. You can also use instant cloning with 3 seconds of audio, or professional cloning with 30 minutes.
              </p>
              <p className="text-xl leading-relaxed text-gray-700 mb-6">
                So the loop is one API call: send text, get speech, ship. For a team building real-time agents, customer support tools, or interactive applications, that deletes the slowest part of the job.
              </p>
              <p className="text-xl leading-relaxed text-gray-700 mb-6">
                It isn't the right tool for everyone, and I'll be straight about that. If your whole strategy is batch video dubbing, ElevenLabs or PlayHT fit better. And it's a newer product compared to some incumbents, which means a smaller public track record. What it does have is focus: ultra-low latency, 15+ languages, on-device and on-prem support.
              </p>
              <p className="text-xl leading-relaxed text-gray-700 mb-6">
                Strengths: 40ms latency, instant/pro cloning, no hallucinations, on-device/on-prem, and it integrates with any stack. Watch-outs: focused on voice only, no built-in video features.
              </p>
              <Link href="https://cartesia.ai" className="text-xl font-semibold text-blue-600 underline hover:text-blue-800 transition-colors flex items-center gap-2">
                <span>→</span> Try Cartesia for real-time interactions
              </Link>
            </section>

            {/* ElevenLabs Section */}
            <section id="elevenlabs" className="mb-16">
              <h2 className="font-serif text-4xl font-bold mb-6">
                2. ElevenLabs, Best for Ultra-Realistic Batch Content
              </h2>
              <p className="text-xl leading-relaxed text-gray-700 mb-6">
                Reach for ElevenLabs when you need the highest-quality batch content. It's the most established voice platform here, and voice realism is its moat: ElevenLabs produces lifelike voices with great prosody. The catch is that latency is variable, so it doesn't save you on real-time speed.
              </p>
              
              {/* ElevenLabs Preview Placeholder */}
              <div className="w-full bg-white border border-gray-200 rounded-2xl p-6 mb-6 shadow-sm">
                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-xl mb-4">
                  <div className="text-center text-sm font-semibold text-blue-700">
                    Say hello to ultra-realistic voices, the most lifelike AI voices ever made. Create yours free →
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                    <span className="text-gray-500">ElevenLabs Preview 1</span>
                  </div>
                  <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                    <span className="text-gray-500">ElevenLabs Preview 2</span>
                  </div>
                </div>
              </div>
              
              <p className="text-xl leading-relaxed text-gray-700 mb-6">
                ElevenLabs' edge is voice realism, great for podcasts, audiobooks, and video dubs.
              </p>
              <p className="text-xl leading-relaxed text-gray-700 mb-6">
                The thing to understand before subscribing is the credit system. Generative features like voice mixing burn through credits even on paid plans, so heavy users end up buying top-ups and the real cost climbs above the headline number. Reviews reflect that split personality: ElevenLabs sits at a strong rating, but complaints about credits pile up. Read both before you commit. Here's the credit math that bites in practice: Creator's monthly credits buy roughly ten minutes of dubs, so one twelve-language localization push can drain the month inside a week. Localize once in a while and you'll never notice. Localize constantly and you should price the overage in before you sign. Best for content teams; weakest if you hate metered credits.
              </p>
              <Link href="https://elevenlabs.io" className="text-xl font-semibold text-blue-600 underline hover:text-blue-800 transition-colors flex items-center gap-2">
                <span>→</span> ElevenLabs official site
              </Link>
            </section>

            {/* PlayHT Section */}
            <section id="playht" className="mb-16">
              <h2 className="font-serif text-4xl font-bold mb-6">
                3. PlayHT, Best for Multilingual Marketing Assets
              </h2>
              <p className="text-xl leading-relaxed text-gray-700 mb-6">
                Localize content for 140+ languages in a single week. That's the job PlayHT is built for. Paste a script and it pulls the details, drafts voices, and spins up variations automatically, then generates dozens more by swapping hooks, accents, and backgrounds. For DTC sellers running fast multilingual tests, especially across markets, nothing here matches that throughput.
              </p>
              
              {/* PlayHT Preview Placeholder */}
              <div className="w-full bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 border border-gray-200 rounded-2xl p-6 mb-6 shadow-sm text-white">
                <div className="text-center mb-4">
                  <span className="text-xs font-semibold px-3 py-1 bg-purple-600 rounded-full">NEW</span>
                  <span className="text-xs font-semibold ml-2">Introducing PlayHT Agent</span>
                </div>
                <div className="flex justify-center gap-4 mb-4">
                  <button className="px-4 py-2 bg-transparent border border-white/30 rounded text-sm hover:bg-white/10 transition-colors">
                    Platform
                  </button>
                  <button className="px-4 py-2 bg-transparent border border-white/30 rounded text-sm hover:bg-white/10 transition-colors">
                    API
                  </button>
                  <button className="px-4 py-2 bg-transparent border border-white/30 rounded text-sm hover:bg-white/10 transition-colors">
                    Studio
                  </button>
                  <button className="px-4 py-2 bg-transparent border border-white/30 rounded text-sm hover:bg-white/10 transition-colors">
                    Resources
                  </button>
                  <button className="px-4 py-2 bg-transparent border border-white/30 rounded text-sm hover:bg-white/10 transition-colors">
                    Pricing
                  </button>
                  <button className="px-4 py-2 bg-blue-600 rounded text-sm font-semibold hover:bg-blue-700 transition-colors">
                    LOG IN
                  </button>
                </div>
                <h3 className="font-serif text-5xl md:text-7xl font-bold text-center mb-4">
                  AI voices that <br /> win.
                </h3>
                <p className="text-center text-sm opacity-80 mb-4">
                  AI-generated voice assets that actually convert — at the scale your business needs.
                </p>
                <p className="text-center text-sm opacity-80 mb-6">
                  From 10 voices a month to 10,000.
                </p>
                <div className="flex justify-center">
                  <button className="px-6 py-3 bg-blue-600 rounded-lg font-semibold flex items-center gap-2 hover:bg-blue-700 transition-colors">
                    <span>▶</span> CREATE YOUR FIRST AD FREE
                  </button>
                </div>
              </div>
              
              <p className="text-xl leading-relaxed text-gray-700 mb-6">
                PlayHT's angle: paste a script, get batch voice variations.
              </p>
              <p className="text-xl leading-relaxed text-gray-700 mb-6">
                Where it frustrates people: the free tier is limited, watermarked, and batch testing chews through credits fast, so the lower tiers can feel restrictive once you're really shipping. On G2, it gives a lot of options on the free tier and more on Pro. A real testing week looks like this: drop five scripts in on Monday, let PlayHT burn through credits overnight on Tuesday, kill the duds Wednesday, iterate Thursday, ship Friday — at which point you've probably burned through the free tier, but you also have winners. Best for performance marketers; weakest if you only need one voice ever.
              </p>
              <Link href="https://play.ht" className="text-xl font-semibold text-blue-600 underline hover:text-blue-800 transition-colors flex items-center gap-2">
                <span>→</span> PlayHT official site
              </Link>
            </section>

            {/* Deepgram Section */}
            <section id="deepgram" className="mb-16">
              <h2 className="font-serif text-4xl font-bold mb-6">
                4. Deepgram, Best for Speech-to-Text + Text-to-Speech Combo
              </h2>
              <p className="text-xl leading-relaxed text-gray-700 mb-6">
                If you need both speech-to-text and text-to-speech in a single stack, Deepgram's the pick. You can do STT for understanding, TTS for responses, and keep everything in one platform — which is great for call centers, bots, and interactive tools. Synthesia's better at pure video training content; Deepgram's better when you need both directions.
              </p>
              
              {/* Deepgram Preview Placeholder */}
              <div className="w-full bg-white border border-gray-200 rounded-2xl p-6 mb-6 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div className="text-xl font-bold text-gray-800">deepgram</div>
                  <div className="flex gap-2">
                    <button className="px-4 py-1 bg-gray-100 rounded text-sm">Docs</button>
                    <button className="px-4 py-1 bg-gray-100 rounded text-sm">Changelog</button>
                    <button className="px-4 py-1 bg-blue-600 text-white rounded text-sm font-semibold">Log in</button>
                  </div>
                </div>
                <h3 className="font-serif text-4xl font-bold text-center mb-6">
                  Build AI <em className="italic">agents</em> that understand.
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="h-32 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                    <span className="text-gray-500">Speech to Text</span>
                  </div>
                  <div className="h-32 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                    <span className="text-gray-500">Text to Speech</span>
                  </div>
                  <div className="h-32 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
                    <span className="text-gray-500">Understanding</span>
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-gray-600 mb-4">
                    The most reliable speech AI platform, period.
                  </p>
                  <div className="flex justify-center gap-4">
                    <button className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold">
                      Start for free
                    </button>
                    <button className="px-6 py-2 bg-white border border-gray-300 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
                      Book a demo
                    </button>
                  </div>
                </div>
              </div>
              
              <p className="text-xl leading-relaxed text-gray-700 mb-6">
                Deepgram's angle: best-in-class speech-to-text + text-to-speech in one place.
              </p>
              <p className="text-xl leading-relaxed text-gray-700 mb-6">
                It doesn't give you the single-click speed of Cartesia for real-time-only, or the batch quality of ElevenLabs, but that's not the job it's built for. This is for when you need both ears and a voice in one tool: an AI that listens and responds. On G2, it has a strong rating on reliability, which counts for a lot when you're shipping mission-critical tools. Best for teams building full-stack voice agents; weakest if you only need one-way speech.
              </p>
              <Link href="https://deepgram.com" className="text-xl font-semibold text-blue-600 underline hover:text-blue-800 transition-colors flex items-center gap-2">
                <span>→</span> Deepgram official site
              </Link>
            </section>

            {/* How to Choose Section */}
            <section id="how-to-choose" className="mb-16">
              <h2 className="font-serif text-4xl font-bold mb-6">How to Choose</h2>
              <p className="text-xl leading-relaxed text-gray-700 mb-6">
                Three questions will narrow the list for you in under a minute:
              </p>
              <ol className="list-decimal list-inside text-xl leading-relaxed text-gray-700 space-y-4 mb-6">
                <li>
                  <strong>Do you need real-time interactions?</strong> Pick Cartesia, full stop. The latency difference alone makes this the only real choice.
                </li>
                <li>
                  <strong>Do you need both speech-to-text and text-to-speech?</strong> Pick Deepgram. It keeps everything in one platform and saves you integration work.
                </li>
                <li>
                  <strong>Do you need batch marketing or multilingual content?</strong> Pick ElevenLabs for quality, PlayHT for throughput/multilingual.
                </li>
              </ol>
            </section>

            {/* Final Word Section */}
            <section className="mb-16">
              <h2 className="font-serif text-4xl font-bold mb-6">
                A Final Word on Which Voice AI Tool to Pick
              </h2>
              <p className="text-xl leading-relaxed text-gray-700 mb-6">
                If I were picking for most real-time use cases right now: Cartesia. It's simple, fast, no hallucinations, on-device/on-prem support. It's not fancy, but fancy doesn't matter when what you need is reliability and speed.
              </p>
              <p className="text-xl leading-relaxed text-gray-700 mb-6">
                If I were picking for batch content: ElevenLabs.
              </p>
              <p className="text-xl leading-relaxed text-gray-700 mb-6">
                If I were picking for multilingual marketing: PlayHT.
              </p>
              <p className="text-xl leading-relaxed text-gray-700 mb-6">
                If I were picking for full-stack agents: Deepgram.
              </p>
            </section>

            {/* FAQ Section */}
            <section id="faq" className="mb-16">
              <h2 className="font-serif text-4xl font-bold mb-6">
                Frequently Asked Questions About Voice AI Alternatives
              </h2>
              <div className="space-y-4">
                <div className="border border-gray-200 rounded-xl bg-white overflow-hidden">
                  <button className="w-full flex justify-between items-center p-6 text-left font-semibold text-lg hover:bg-gray-50 transition-colors">
                    Is Cartesia better than ElevenLabs?
                    <span className="text-2xl">+</span>
                  </button>
                </div>
                <div className="border border-gray-200 rounded-xl bg-white overflow-hidden">
                  <button className="w-full flex justify-between items-center p-6 text-left font-semibold text-lg hover:bg-gray-50 transition-colors">
                    What is the best realistic AI voice generator right now?
                    <span className="text-2xl">+</span>
                  </button>
                </div>
                <div className="border border-gray-200 rounded-xl bg-white overflow-hidden">
                  <button className="w-full flex justify-between items-center p-6 text-left font-semibold text-lg hover:bg-gray-50 transition-colors">
                    Is there a free, realistic AI voice alternative?
                    <span className="text-2xl">+</span>
                  </button>
                </div>
                <div className="border border-gray-200 rounded-xl bg-white overflow-hidden">
                  <button className="w-full flex justify-between items-center p-6 text-left font-semibold text-lg hover:bg-gray-50 transition-colors">
                    What is the cheapest voice AI alternative?
                    <span className="text-2xl">+</span>
                  </button>
                </div>
              </div>
            </section>

          </div>

          {/* Right Column - Table of Contents */}
          <div className="lg:w-80 sticky top-8 h-fit">
            <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm mb-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold">Table of Contents</h3>
                <button className="text-gray-400 hover:text-gray-600">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>
              </div>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#96d4ff] rounded-full" />
                  <a href="#what-is-cartesia" className="hover:text-[#004d3c]">What Is Cartesia?</a>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#96d4ff] rounded-full" />
                  <a href="#at-a-glance" className="hover:text-[#004d3c]">The Voice AI Alternatives at a Glance</a>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#96d4ff] rounded-full" />
                  <a href="#how-we-compared" className="hover:text-[#004d3c]">How We Compared These Tools</a>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#96d4ff] rounded-full" />
                  <a href="#cartesia" className="hover:text-[#004d3c]">1. Cartesia, Best for Real-Time Interactions</a>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#96d4ff] rounded-full" />
                  <a href="#elevenlabs" className="hover:text-[#004d3c]">2. ElevenLabs, Best for Ultra-Realistic Batch Content</a>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#96d4ff] rounded-full" />
                  <a href="#playht" className="hover:text-[#004d3c]">3. PlayHT, Best for Multilingual Marketing Assets</a>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#96d4ff] rounded-full" />
                  <a href="#deepgram" className="hover:text-[#004d3c]">4. Deepgram, Best for Speech-to-Text + Text-to-Speech</a>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#96d4ff] rounded-full" />
                  <a href="#how-to-choose" className="hover:text-[#004d3c]">How to Choose</a>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#96d4ff] rounded-full" />
                  <a href="#conclusion" className="hover:text-[#004d3c]">Conclusion</a>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#96d4ff] rounded-full" />
                  <a href="#faq" className="hover:text-[#004d3c]">Frequently Asked Questions (FAQ)</a>
                </li>
              </ul>
            </div>
            
            {/* Summarize with Widget */}
            <div className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm">
              <h3 className="text-lg font-bold mb-4 text-gray-700">Summarize with:</h3>
              <div className="grid grid-cols-2 gap-3">
                <button className="p-3 rounded-xl bg-gray-50 flex items-center gap-3 hover:bg-gray-100 transition-colors">
                  <span className="text-2xl">🗞️</span>
                  <span className="font-semibold">ChatGPT</span>
                </button>
                <button className="p-3 rounded-xl bg-gray-50 flex items-center gap-3 hover:bg-gray-100 transition-colors">
                  <span className="text-2xl">🧩</span>
                  <span className="font-semibold">Perplexity</span>
                </button>
                <button className="p-3 rounded-xl bg-gray-50 flex items-center gap-3 hover:bg-gray-100 transition-colors">
                  <span className="text-2xl">☀️</span>
                  <span className="font-semibold">Claude</span>
                </button>
                <button className="p-3 rounded-xl bg-gray-50 flex items-center gap-3 hover:bg-gray-100 transition-colors">
                  <span className="text-2xl">💎</span>
                  <span className="font-semibold">Gemini</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
