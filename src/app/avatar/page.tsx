'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function AvatarPage() {
  return (
    <main className="min-h-screen flex flex-col bg-[#0d221a] text-white overflow-x-hidden font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 lg:px-12 max-w-[1400px] mx-auto w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 xl:gap-20">
          <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left gap-6">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#d9f308] px-3 py-1.5 rounded-full border border-[#d9f308]/30 bg-[#d9f308]/5">
              AI Avatar Generator
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-white max-w-2xl text-balance">
              AI Avatar Generator
            </h1>
            <p className="text-lg text-[#8AB5A8] max-w-xl text-balance leading-relaxed">
              Turn text into lifelike AI avatars or artistic characters in minutes. Whether you need a professional spokesperson, a 3D character, or an anime avatar, we’ve got you covered.
            </p>
            <div className="mt-4">
              <a
                href="https://www.ugcvideo.ai/register"
                target="_blank"
                rel="dofollow"
                className="inline-flex items-center gap-3 bg-[#d9f308] text-[#0d221a] px-8 py-4 rounded-full font-semibold text-lg shadow-2xl hover:scale-105 hover:bg-[#e2f91a] transition-all group"
              >
                Try AI Avatar Creator Free
                <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>
          <div className="flex-1 w-full max-w-lg lg:max-w-none">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 shadow-2xl aspect-[4/3]">
              <img
                src="https://cdn.louhu.com/ugcvideo/images/177633207726688531.png"
                alt="AI Avatar Generator"
                className="h-full w-full object-cover"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Intro Header Section */}
      <section className="py-24 bg-[#0e271e] border-y border-white/5 flex flex-col items-center justify-center min-h-[300px]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-12 flex flex-col items-center justify-center text-center">
          <h2 className="text-3xl md:text-5xl font-light tracking-tighter text-white mb-6 max-w-4xl mx-auto leading-tight text-center">
            Scale Your Video Ads Using UGCVideo.ai AI Avatar Generator
          </h2>
          <p className="text-lg text-[#8AB5A8] max-w-2xl mx-auto font-light leading-relaxed text-center">
            Turn simple text descriptions into consistent virtual spokespersons and test ad creatives rapidly across all social networks.
          </p>
        </div>
      </section>

      {/* Feature 1: Text to Avatar */}
      <section className="py-20 max-w-[1400px] mx-auto w-full px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-12 xl:gap-20">
          <div className="flex-1 w-full">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 shadow-2xl aspect-video">
              <img
                src="https://cdn.louhu.com/ugcvideo/images/177633171642502549.png"
                alt="Create Fast with Text to Avatar"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
          <div className="flex-1 flex flex-col gap-6 text-center lg:text-left items-center lg:items-start">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#4ECBA0]">
              AI Avatar Generator From Text
            </p>
            <h3 className="text-3xl md:text-4xl font-bold tracking-tight text-white leading-tight">
              Create Fast with Text to Avatar
            </h3>
            <p className="text-base text-[#8AB5A8] leading-relaxed max-w-xl">
              Use simple text prompts to describe your exact dream character. Instantly turn your ideas into highly accurate digital brand personas, 3D mascots, or trendy anime avatars. Bypass expensive photo shoots and generate diverse AI avatars tailored for specific target demographics in minutes.
            </p>
            <a
              href="https://www.ugcvideo.ai/register"
              target="_blank"
              rel="dofollow"
              className="inline-flex items-center gap-2 bg-[#d9f308] text-[#0d221a] px-8 py-3.5 rounded-full font-semibold text-base shadow-lg hover:scale-105 hover:bg-[#e2f91a] transition-all"
            >
              Try Text to Avatar
              <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Feature 2: Build Your Virtual Spokesperson */}
      <section className="py-20 bg-[#0e271e] border-y border-white/5">
        <div className="max-w-[1400px] mx-auto w-full px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row-reverse items-center gap-12 xl:gap-20">
            <div className="flex-1 w-full">
              <div className="relative overflow-hidden rounded-3xl border border-white/10 shadow-2xl aspect-video">
                <img
                  src="https://cdn.louhu.com/ugcvideo/images/177633178683695030.png"
                  alt="Build Your Virtual Spokesperson"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="flex-1 flex flex-col gap-6 text-center lg:text-left items-center lg:items-start">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#4ECBA0]">
                AI Avatar Maker
              </p>
              <h3 className="text-3xl md:text-4xl font-bold tracking-tight text-white leading-tight">
                Build Your Virtual Spokesperson
              </h3>
              <p className="text-base text-[#8AB5A8] leading-relaxed max-w-xl">
                Humanize your brand at scale with a custom AI avatar. Protect your privacy and dominate "faceless" social media niches while maintaining a 100% consistent digital face for your localized marketing videos. Build deep viewer trust and boost conversion rates without ever stepping in front of a camera.
              </p>
              <a
                href="https://www.ugcvideo.ai/register"
                target="_blank"
                rel="dofollow"
                className="inline-flex items-center gap-2 bg-[#d9f308] text-[#0d221a] px-8 py-3.5 rounded-full font-semibold text-base shadow-lg hover:scale-105 hover:bg-[#e2f91a] transition-all"
              >
                Free Online Avatar Maker
                <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Feature 3: Refresh Ad Creatives Instantly */}
      <section className="py-20 max-w-[1400px] mx-auto w-full px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-12 xl:gap-20">
          <div className="flex-1 w-full">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 shadow-2xl aspect-video">
              <img
                src="https://cdn.louhu.com/ugcvideo/images/177633185775254889.png"
                alt="Refresh Ad Creatives Instantly"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
          <div className="flex-1 flex flex-col gap-6 text-center lg:text-left items-center lg:items-start">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#4ECBA0]">
              Best AI Avatar Generator
            </p>
            <h3 className="text-3xl md:text-4xl font-bold tracking-tight text-white leading-tight">
              Refresh Ad Creatives Instantly
            </h3>
            <p className="text-base text-[#8AB5A8] leading-relaxed max-w-xl">
              Overcome the pressure of slow video updates and high production costs. Produce scroll-stopping AI avatars to batch-test different marketing hooks, virtual outfits, and backgrounds. Test multiple UGC video variations quickly to find the most profitable ad angle and crush ad fatigue instantly.
            </p>
            <a
              href="https://www.ugcvideo.ai/register"
              target="_blank"
              rel="dofollow"
              className="inline-flex items-center gap-2 bg-[#d9f308] text-[#0d221a] px-8 py-3.5 rounded-full font-semibold text-base shadow-lg hover:scale-105 hover:bg-[#e2f91a] transition-all"
            >
              Generate AI UGC Videos
              <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Feature 4: Maintain Cross-Platform Consistency */}
      <section className="py-20 bg-[#0e271e] border-y border-white/5">
        <div className="max-w-[1400px] mx-auto w-full px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row-reverse items-center gap-12 xl:gap-20">
            <div className="flex-1 w-full">
              <div className="relative overflow-hidden rounded-3xl border border-white/10 shadow-2xl aspect-video">
                <img
                  src="https://cdn.louhu.com/ugcvideo/images/177633180251368620.png"
                  alt="Maintain Cross-Platform Consistency"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="flex-1 flex flex-col gap-6 text-center lg:text-left items-center lg:items-start">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#4ECBA0]">
                AI Avatar Creator
              </p>
              <h3 className="text-3xl md:text-4xl font-bold tracking-tight text-white leading-tight">
                Maintain Cross-Platform Consistency
              </h3>
              <p className="text-base text-[#8AB5A8] leading-relaxed max-w-xl">
                Easily adapt your content for any social media platform. Export your text to video avatar outputs in multiple aspect ratios—from 9:16 vertical shorts to 1:1 square feeds. We ensure your avatar perfectly fits within native UI safe zones to match exact TikTok or Meta specifications.
              </p>
              <a
                href="https://www.ugcvideo.ai/register"
                target="_blank"
                rel="dofollow"
                className="inline-flex items-center gap-2 bg-[#d9f308] text-[#0d221a] px-8 py-3.5 rounded-full font-semibold text-base shadow-lg hover:scale-105 hover:bg-[#e2f91a] transition-all"
              >
                Make Avatar Videos Now
                <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* How to Use Steps Section */}
      <section className="py-20 px-6 lg:px-12 max-w-[1400px] mx-auto w-full text-center">
        <h2 className="text-3xl md:text-5xl font-light tracking-tighter text-white mb-16 leading-tight max-w-3xl mx-auto">
          How to Use the AI Avatar Generator in Three Steps
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Step 1 */}
          <div className="flex flex-col gap-6 bg-[#132E26]/40 p-10 border border-white/10 rounded-[2rem] shadow-2xl">
            <h3 className="text-2xl font-bold text-white text-center">1. Define Appearance Details</h3>
            <p className="text-base font-medium leading-relaxed text-[#8AB5A8] text-center">
              Describe your character in detail. Include appearance, style, clothing, and any unique features.
            </p>
          </div>
          {/* Step 2 */}
          <div className="flex flex-col gap-6 bg-[#132E26]/40 p-10 border border-white/10 rounded-[2rem] shadow-2xl">
            <h3 className="text-2xl font-bold text-white text-center">2. Choose Your Vibe</h3>
            <p className="text-base font-medium leading-relaxed text-[#8AB5A8] text-center">
              Select your preferred style: Photorealistic, 3D Animation, or Anime. Then select the AI model.
            </p>
          </div>
          {/* Step 3 */}
          <div className="flex flex-col gap-6 bg-[#132E26]/40 p-10 border border-white/10 rounded-[2rem] shadow-2xl">
            <h3 className="text-2xl font-bold text-white text-center">3. Generate Final Image</h3>
            <p className="text-base font-medium leading-relaxed text-[#8AB5A8] text-center">
              Set the number of variations needed. Click generate to create your high-quality avatar instantly.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <a
            href="https://www.ugcvideo.ai/register"
            target="_blank"
            rel="dofollow"
            className="inline-flex items-center gap-3 bg-[#4ECBA0] text-[#0d221a] px-8 py-4 rounded-xl font-bold text-lg hover:scale-105 hover:bg-[#3db88e] transition-all shadow-xl"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
              <path opacity="0.3" d="M6.733 8.98073L8.35756 4.43198C8.48923 4.06328 9.01065 4.06328 9.14231 4.43198L10.7669 8.98073C10.8089 9.0984 10.9015 9.19098 11.0191 9.23298L15.5679 10.8576C15.9366 10.9892 15.9366 11.5106 15.5679 11.6423L11.0191 13.2669C10.9015 13.3089 10.8089 13.4015 10.7669 13.5191L9.14231 18.0679C9.01065 18.4366 8.48923 18.4366 8.35756 18.0679L6.733 13.5191C6.69098 13.4015 6.5984 13.3089 6.48075 13.2669L1.93198 11.6423C1.56328 11.5106 1.56328 10.9892 1.93198 10.8576L6.48075 9.23298C6.5984 9.19098 6.69098 9.0984 6.733 8.98073Z" />
              <path fillRule="evenodd" clipRule="evenodd" d="M13.75 0.625C14.0951 0.625 14.375 0.904825 14.375 1.25V2.70833H15.8333C16.1785 2.70833 16.4583 2.98816 16.4583 3.33333C16.4583 3.67851 16.1785 3.95833 15.8333 3.95833H14.375V5.41667C14.375 5.76184 14.0951 6.04167 13.75 6.04167C13.4048 6.04167 13.125 5.76184 13.125 5.41667V3.95833H11.6666C11.3215 3.95833 11.0416 3.67851 11.0416 3.33333C11.0416 2.98816 11.3215 2.70833 11.6666 2.70833H13.125V1.25C13.125 0.904825 13.4048 0.625 13.75 0.625ZM17.7083 5.41667C17.7083 5.07149 17.4285 4.79167 17.0833 4.79167C16.7381 4.79167 16.4583 5.07149 16.4583 5.41667V6.04167H15.8333C15.4881 6.04167 15.2083 6.32149 15.2083 6.66667C15.2083 7.01184 15.4881 7.29167 15.8333 7.29167H16.4583V7.91667C16.4583 8.26184 16.7381 8.54167 17.0833 8.54167C17.4285 8.54167 17.7083 8.26184 17.7083 7.91667V7.29167H18.3333C18.6785 7.29167 18.9583 7.01184 18.9583 6.66667C18.9583 6.32149 18.6785 6.04167 18.3333 6.04167H17.7083V5.41667ZM7.32159 9.191L8.74998 5.19157L10.1783 9.191C10.2834 9.48508 10.5148 9.71658 10.809 9.82158L14.8084 11.25L10.809 12.6783C10.5148 12.7834 10.2834 13.0148 10.1783 13.309L8.74998 17.3084L7.32159 13.309C7.21655 13.0148 6.98508 12.7834 6.69095 12.6783L2.69155 11.25L6.69095 9.82158C6.98508 9.71658 7.21655 9.48508 7.32159 9.191ZM9.7309 4.22179C9.40173 3.30004 8.09817 3.30003 7.76897 4.22179L6.1776 8.67758L1.72177 10.269C0.800022 10.5982 0.800015 11.9017 1.72177 12.2309L6.1776 13.8223L7.76897 18.2782C8.09816 19.1999 9.40173 19.1999 9.7309 18.2782L11.3223 13.8223L15.7781 12.2309C16.6999 11.9017 16.6999 10.5982 15.7781 10.269L11.3223 8.67758L9.7309 4.22179Z" />
            </svg>
            Generate Avatar From Photo
          </a>
        </div>
      </section>

      {/* Grow Your Business Section */}
      <section className="py-20 bg-[#0e271e] border-y border-white/5">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 w-full">
          <div className="max-w-screen-md mx-auto mb-16 text-center">
            <h2 className="text-3xl md:text-5xl font-light tracking-tighter text-white mb-6 leading-tight">
              Grow Your Business Using the Best AI Avatar Generator
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {/* Column 1 */}
            <div className="bg-[#132E26]/40 p-8 border border-white/10 rounded-[2rem] shadow-2xl flex flex-col gap-6">
              <img
                src="https://cdn.louhu.com/ugcvideo/images/177633205198192179.png"
                alt="Dropshipping Store Owners"
                className="object-cover w-full bg-[#051611] rounded-2xl aspect-[3/2] border border-white/5"
                loading="lazy"
              />
              <h3 className="font-bold text-center text-xl lg:text-2xl text-white">
                Dropshipping Store Owners
              </h3>
              <p className="font-normal text-center text-[#8AB5A8] leading-relaxed text-sm">
                Quickly generate diverse product unboxing and review videos to test new items. Avoid buying inventory or hiring actors while scaling your ad campaigns.
              </p>
            </div>
            
            {/* Column 2 */}
            <div className="bg-[#132E26]/40 p-8 border border-white/10 rounded-[2rem] shadow-2xl flex flex-col gap-6">
              <img
                src="https://cdn.louhu.com/ugcvideo/images/177633205654934425.png"
                alt="Social Media Marketers"
                className="object-cover w-full bg-[#051611] rounded-2xl aspect-[3/2] border border-white/5"
                loading="lazy"
              />
              <h3 className="font-bold text-center text-xl lg:text-2xl text-white">
                Social Media Marketers
              </h3>
              <p className="font-normal text-center text-[#8AB5A8] leading-relaxed text-sm">
                Batch produces engaging UGC Videos for TikTok and Facebook. Keep your audience engaged with fresh, scroll-stopping visuals that drive steady traffic.
              </p>
            </div>
            
            {/* Column 3 */}
            <div className="bg-[#132E26]/40 p-8 border border-white/10 rounded-[2rem] shadow-2xl flex flex-col gap-6">
              <img
                src="https://cdn.louhu.com/ugcvideo/images/177633205931663250.png"
                alt="Gamers &amp; Streamers"
                className="object-cover w-full bg-[#051611] rounded-2xl aspect-[3/2] border border-white/5"
                loading="lazy"
              />
              <h3 className="font-bold text-center text-xl lg:text-2xl text-white">
                Gamers &amp; Streamers
              </h3>
              <p className="font-normal text-center text-[#8AB5A8] leading-relaxed text-sm">
                Level up your Discord, Twitch, or Steam profile. Generate unique 3D or anime characters that reflect your gaming persona without showing your real face.
              </p>
            </div>
          </div>

          <div className="flex justify-center">
            <a
              href="https://www.ugcvideo.ai/register"
              target="_blank"
              rel="dofollow"
              className="inline-flex items-center gap-2 bg-[#d9f308] text-[#0d221a] px-10 py-4 rounded-full font-semibold text-lg shadow-2xl hover:scale-105 hover:bg-[#e2f91a] transition-all"
            >
              Make AI Avatar Online
              <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="py-20 px-6 lg:px-12 max-w-[1000px] mx-auto w-full">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-light tracking-tighter text-white">FAQs</h2>
        </div>
        <div className="space-y-6">
          {/* FAQ 1 */}
          <details className="p-8 bg-[#132E26]/40 rounded-[2rem] border border-white/10 shadow-2xl group" defaultOpen>
            <summary className="w-full flex justify-between items-center text-left focus:outline-none cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <span className="text-xl dark:text-white font-semibold leading-relaxed">1. Is this AI avatar generator free to use?</span>
              <span className="text-zinc-400 group-open:rotate-180 transition-transform duration-300">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
              </span>
            </summary>
            <p className="mt-6 text-base text-[#8AB5A8] leading-relaxed">
              Yes, we offer a free AI avatar generator trial so you can experience our high-fidelity renders without any upfront cost. Unlike other tools that lock everything behind a paywall, our free AI avatar credits allow you to test the quality of our ad-optimized models before upgrading.
            </p>
          </details>

          {/* FAQ 2 */}
          <details className="p-8 bg-[#132E26]/40 rounded-[2rem] border border-white/10 shadow-2xl group">
            <summary className="w-full flex justify-between items-center text-left focus:outline-none cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <span className="text-xl dark:text-white font-semibold leading-relaxed">2. Can I create an AI avatar from a photo of myself?</span>
              <span className="text-zinc-400 group-open:rotate-180 transition-transform duration-300">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
              </span>
            </summary>
            <p className="mt-6 text-base text-[#8AB5A8] leading-relaxed">
              Absolutely. You can easily create an AI avatar from a photo to maintain your personal brand or likeness. Our advanced AI character maker analyzes your facial features to ensure the AI generated avatar looks natural and professional, rather than robotic or "plastic."
            </p>
          </details>

          {/* FAQ 3 */}
          <details className="p-8 bg-[#132E26]/40 rounded-[2rem] border border-white/10 shadow-2xl group">
            <summary className="w-full flex justify-between items-center text-left focus:outline-none cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <span className="text-xl dark:text-white font-semibold leading-relaxed">3. How to use the text to avatar feature?</span>
              <span className="text-zinc-400 group-open:rotate-180 transition-transform duration-300">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
              </span>
            </summary>
            <p className="mt-6 text-base text-[#8AB5A8] leading-relaxed">
              Type specific prompts describing the look and scene you want. The tool will translate your text into a highly accurate visual representation.
            </p>
          </details>

          {/* FAQ 4 */}
          <details className="p-8 bg-[#132E26]/40 rounded-[2rem] border border-white/10 shadow-2xl group">
            <summary className="w-full flex justify-between items-center text-left focus:outline-none cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <span className="text-xl dark:text-white font-semibold leading-relaxed">4. What makes this the best AI avatar generator for businesses?</span>
              <span className="text-zinc-400 group-open:rotate-180 transition-transform duration-300">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
              </span>
            </summary>
            <p className="mt-6 text-base text-[#8AB5A8] leading-relaxed">
              UGCVideo.ai is the best AI avatar generator for creators because we focus on performance marketing. Every AI avatar is optimized for high-converting social ads, featuring realistic micro-expressions and full commercial licensing, ensuring your content is legally safe and ad-ready.
            </p>
          </details>

          {/* FAQ 5 */}
          <details className="p-8 bg-[#132E26]/40 rounded-[2rem] border border-white/10 shadow-2xl group">
            <summary className="w-full flex justify-between items-center text-left focus:outline-none cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <span className="text-xl dark:text-white font-semibold leading-relaxed">5. Can I use these avatars for my gaming profile?</span>
              <span className="text-zinc-400 group-open:rotate-180 transition-transform duration-300">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
              </span>
            </summary>
            <p className="mt-6 text-base text-[#8AB5A8] leading-relaxed">
              Absolutely! You can generate high-quality 3D or anime-style avatars specifically designed for Discord, Steam, Twitch, and other social platforms.
            </p>
          </details>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 text-center border-t border-white/5 bg-[#0e271e]">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6 leading-tight">
            Start Using UGCVideo.ai AI Avatar Generator to Produce Better Ads
          </h2>
          <p className="text-lg text-[#8AB5A8] mb-12 max-w-xl mx-auto font-light leading-relaxed">
            Set up your custom virtual face today and generate high-converting marketing videos directly from your browser to lower your acquisition costs.
          </p>
          <a
            href="https://www.ugcvideo.ai/register"
            target="_blank"
            rel="dofollow"
            className="inline-flex items-center bg-[#d9f308] text-[#0d221a] px-10 py-5 rounded-full font-semibold text-lg shadow-2xl hover:scale-105 hover:bg-[#e2f91a] transition-all"
          >
            Generate Free AI Avatars
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
