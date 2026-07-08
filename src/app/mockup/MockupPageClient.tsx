'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function MockupPageClient() {
  return (
    <main className="min-h-screen bg-[#0d221a] text-white font-sans selection:bg-[#4ECBA0] selection:text-[#0d221a]">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 px-6 lg:px-12 max-w-[1400px] mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-zinc-300 text-xs font-bold uppercase tracking-widest mb-12 shadow-sm">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-[#4ECBA0]">
            <path d="M12 2L2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5" />
            <path d="M2 12l10 5 10-5" />
          </svg>
          <span>The Ultimate AI Mockup Generator</span>
        </div>
        <h1 className="text-4xl md:text-[3.5rem] font-light tracking-tighter text-white mb-8 leading-[1.1]">
          AI Product Mockup Generator:<br />
          <span className="font-bold bg-gradient-to-r from-[#4ECBA0] to-[#D1EF70] bg-clip-text text-transparent italic">Wrap Reality in 4K.</span>
        </h1>
        <p className="text-xl text-[#8AB5A8] font-light max-w-2xl mx-auto leading-relaxed mb-12">
          Stop using flat, fake templates. Our Neural Topology Engine wraps your designs onto 3D outfits, packaging, and products with physical accuracy.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/#auth" className="bg-[#4ECBA0] text-[#0d221a] px-8 py-3.5 rounded-full font-semibold text-base shadow-2xl hover:bg-[#3db88e] transition-all hover:scale-105">
            Start Creating for Free
          </Link>
          <a href="#features" className="bg-white/5 border border-white/10 text-white px-8 py-3.5 rounded-full font-semibold text-base hover:bg-white/10 transition-all hover:scale-105">
            Explore Tech
          </a>
        </div>
      </section>

      {/* Marquee Gallery */}
      <section className="py-12 overflow-hidden border-y border-white/5 bg-[#0e271e] space-y-6">
        {/* Row 1 */}
        <div className="flex animate-marquee whitespace-nowrap">
          {/* Set 1 */}
          <div className="flex gap-6 px-3 flex-shrink-0">
            <div className="w-[300px] h-[400px] rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl bg-[#132E26]/30">
              <img src="https://cdn.rewarx.com/images/home/lb1.png" className="w-full h-full object-cover" alt="AI Mockup Sample" referrerPolicy="no-referrer" />
            </div>
            <div className="w-[300px] h-[400px] rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl bg-[#132E26]/30">
              <img src="https://cdn.rewarx.com/images/home/lb2.png" className="w-full h-full object-cover" alt="AI Mockup Sample" referrerPolicy="no-referrer" />
            </div>
            <div className="w-[300px] h-[400px] rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl bg-[#132E26]/30">
              <img src="https://cdn.rewarx.com/images/home/lb5.png" className="w-full h-full object-cover" alt="AI Mockup Sample" referrerPolicy="no-referrer" />
            </div>
            <div className="w-[300px] h-[400px] rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl bg-[#132E26]/30">
              <img src="https://cdn.rewarx.com/images/home/lb6.png" className="w-full h-full object-cover" alt="AI Mockup Sample" referrerPolicy="no-referrer" />
            </div>
            <div className="w-[300px] h-[400px] rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl bg-[#132E26]/30">
              <img src="https://cdn.rewarx.com/images/home/lb7.png" className="w-full h-full object-cover" alt="AI Mockup Sample" referrerPolicy="no-referrer" />
            </div>
            <div className="w-[300px] h-[400px] rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl bg-[#132E26]/30">
              <img src="https://cdn.rewarx.com/images/home/lb8.png" className="w-full h-full object-cover" alt="AI Mockup Sample" referrerPolicy="no-referrer" />
            </div>
            <div className="w-[300px] h-[400px] rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl bg-[#132E26]/30">
              <img src="https://cdn.rewarx.com/images/home/lb9.png" className="w-full h-full object-cover" alt="AI Mockup Sample" referrerPolicy="no-referrer" />
            </div>
            <div className="w-[300px] h-[400px] rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl bg-[#132E26]/30">
              <img src="https://cdn.rewarx.com/images/home/lb10.png" className="w-full h-full object-cover" alt="AI Mockup Sample" referrerPolicy="no-referrer" />
            </div>
          </div>
          {/* Set 2 */}
          <div className="flex gap-6 px-3 flex-shrink-0">
            <div className="w-[300px] h-[400px] rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl bg-[#132E26]/30">
              <img src="https://cdn.rewarx.com/images/home/lb1.png" className="w-full h-full object-cover" alt="AI Mockup Sample" referrerPolicy="no-referrer" />
            </div>
            <div className="w-[300px] h-[400px] rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl bg-[#132E26]/30">
              <img src="https://cdn.rewarx.com/images/home/lb2.png" className="w-full h-full object-cover" alt="AI Mockup Sample" referrerPolicy="no-referrer" />
            </div>
            <div className="w-[300px] h-[400px] rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl bg-[#132E26]/30">
              <img src="https://cdn.rewarx.com/images/home/lb5.png" className="w-full h-full object-cover" alt="AI Mockup Sample" referrerPolicy="no-referrer" />
            </div>
            <div className="w-[300px] h-[400px] rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl bg-[#132E26]/30">
              <img src="https://cdn.rewarx.com/images/home/lb6.png" className="w-full h-full object-cover" alt="AI Mockup Sample" referrerPolicy="no-referrer" />
            </div>
            <div className="w-[300px] h-[400px] rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl bg-[#132E26]/30">
              <img src="https://cdn.rewarx.com/images/home/lb7.png" className="w-full h-full object-cover" alt="AI Mockup Sample" referrerPolicy="no-referrer" />
            </div>
            <div className="w-[300px] h-[400px] rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl bg-[#132E26]/30">
              <img src="https://cdn.rewarx.com/images/home/lb8.png" className="w-full h-full object-cover" alt="AI Mockup Sample" referrerPolicy="no-referrer" />
            </div>
            <div className="w-[300px] h-[400px] rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl bg-[#132E26]/30">
              <img src="https://cdn.rewarx.com/images/home/lb9.png" className="w-full h-full object-cover" alt="AI Mockup Sample" referrerPolicy="no-referrer" />
            </div>
            <div className="w-[300px] h-[400px] rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl bg-[#132E26]/30">
              <img src="https://cdn.rewarx.com/images/home/lb10.png" className="w-full h-full object-cover" alt="AI Mockup Sample" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>

        {/* Row 2 */}
        <div className="flex animate-marquee-reverse whitespace-nowrap">
          {/* Set 1 */}
          <div className="flex gap-6 px-3 flex-shrink-0">
            <div className="w-[300px] h-[400px] rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl bg-[#132E26]/30">
              <img src="https://cdn.rewarx.com/images/home/lb11.png" className="w-full h-full object-cover" alt="AI Mockup Sample" referrerPolicy="no-referrer" />
            </div>
            <div className="w-[300px] h-[400px] rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl bg-[#132E26]/30">
              <img src="https://cdn.rewarx.com/images/home/lb12.png" className="w-full h-full object-cover" alt="AI Mockup Sample" referrerPolicy="no-referrer" />
            </div>
            <div className="w-[300px] h-[400px] rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl bg-[#132E26]/30">
              <img src="https://cdn.rewarx.com/images/home/lb13.png" className="w-full h-full object-cover" alt="AI Mockup Sample" referrerPolicy="no-referrer" />
            </div>
            <div className="w-[300px] h-[400px] rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl bg-[#132E26]/30">
              <img src="https://cdn.rewarx.com/images/home/lb14.png" className="w-full h-full object-cover" alt="AI Mockup Sample" referrerPolicy="no-referrer" />
            </div>
            <div className="w-[300px] h-[400px] rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl bg-[#132E26]/30">
              <img src="https://cdn.rewarx.com/images/home/lb15.png" className="w-full h-full object-cover" alt="AI Mockup Sample" referrerPolicy="no-referrer" />
            </div>
            <div className="w-[300px] h-[400px] rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl bg-[#132E26]/30">
              <img src="https://cdn.rewarx.com/images/home/lb16.png" className="w-full h-full object-cover" alt="AI Mockup Sample" referrerPolicy="no-referrer" />
            </div>
            <div className="w-[300px] h-[400px] rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl bg-[#132E26]/30">
              <img src="https://cdn.rewarx.com/images/home/lb17.png" className="w-full h-full object-cover" alt="AI Mockup Sample" referrerPolicy="no-referrer" />
            </div>
          </div>
          {/* Set 2 */}
          <div className="flex gap-6 px-3 flex-shrink-0">
            <div className="w-[300px] h-[400px] rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl bg-[#132E26]/30">
              <img src="https://cdn.rewarx.com/images/home/lb11.png" className="w-full h-full object-cover" alt="AI Mockup Sample" referrerPolicy="no-referrer" />
            </div>
            <div className="w-[300px] h-[400px] rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl bg-[#132E26]/30">
              <img src="https://cdn.rewarx.com/images/home/lb12.png" className="w-full h-full object-cover" alt="AI Mockup Sample" referrerPolicy="no-referrer" />
            </div>
            <div className="w-[300px] h-[400px] rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl bg-[#132E26]/30">
              <img src="https://cdn.rewarx.com/images/home/lb13.png" className="w-full h-full object-cover" alt="AI Mockup Sample" referrerPolicy="no-referrer" />
            </div>
            <div className="w-[300px] h-[400px] rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl bg-[#132E26]/30">
              <img src="https://cdn.rewarx.com/images/home/lb14.png" className="w-full h-full object-cover" alt="AI Mockup Sample" referrerPolicy="no-referrer" />
            </div>
            <div className="w-[300px] h-[400px] rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl bg-[#132E26]/30">
              <img src="https://cdn.rewarx.com/images/home/lb15.png" className="w-full h-full object-cover" alt="AI Mockup Sample" referrerPolicy="no-referrer" />
            </div>
            <div className="w-[300px] h-[400px] rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl bg-[#132E26]/30">
              <img src="https://cdn.rewarx.com/images/home/lb16.png" className="w-full h-full object-cover" alt="AI Mockup Sample" referrerPolicy="no-referrer" />
            </div>
            <div className="w-[300px] h-[400px] rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl bg-[#132E26]/30">
              <img src="https://cdn.rewarx.com/images/home/lb17.png" className="w-full h-full object-cover" alt="AI Mockup Sample" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </section>

      {/* Search Intent Bento Grid */}
      <section id="features" className="py-20 px-6 lg:px-12 max-w-[1400px] mx-auto">
        <div className="text-center mb-16 reveal-on-scroll active">
          <h2 className="text-3xl md:text-5xl font-light tracking-tighter text-white mb-6">Engineered for your specific needs</h2>
          <p className="text-[#8AB5A8] max-w-2xl mx-auto text-lg font-light">Whether it's apparel, packaging, or hard goods, our AI delivers commercial-grade results.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* 1. Outfit Mockup Generator */}
          <div className="bento-card bg-[#132E26]/40 rounded-[3rem] border border-white/10 p-10 flex flex-col reveal-on-scroll active">
            <div className="w-14 h-14 bg-[#4ECBA0]/10 rounded-2xl flex items-center justify-center mb-8 text-[#4ECBA0] shadow-inner">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-4 tracking-tight text-white">Outfit Mockup Generator</h3>
            <p className="text-[#8AB5A8] text-sm leading-relaxed mb-8 flex-1">
              Perfect for fashion brands and POD. Our AI understands fabric drapes, wrinkles, and thread textures. Wrap designs onto hoodies, tees, and luxury garments with realism.
            </p>
            <div className="aspect-square rounded-3xl overflow-hidden bg-[#0d221a]/50 border border-white/5">
              <img src="https://cdn.rewarx.com/images/home/1Outfit_Mockup_Generator.png" className="w-full h-full object-cover" alt="Outfit Mockup" referrerPolicy="no-referrer" />
            </div>
          </div>

          {/* 2. AI Packaging Mockup Generator */}
          <div className="bento-card bg-[#132E26]/40 rounded-[3rem] border border-white/10 p-10 flex flex-col reveal-on-scroll active" style={{ transitionDelay: '0.1s' }}>
            <div className="w-14 h-14 bg-[#D1EF70]/10 rounded-2xl flex items-center justify-center mb-8 text-[#D1EF70] shadow-inner">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                <path d="m3.3 7 8.7 5 8.7-5" />
                <path d="M12 22V12" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-4 tracking-tight text-white">AI Packaging Mockup</h3>
            <p className="text-[#8AB5A8] text-sm leading-relaxed mb-8 flex-1">
              The ultimate AI for packaging design. Wrap labels onto bottles, cans, and boxes. Our engine respects material roughness and specular highlights for 4K commercial output.
            </p>
            <div className="aspect-square rounded-3xl overflow-hidden bg-[#0d221a]/50 border border-white/5">
              <img src="https://cdn.rewarx.com/images/home/2AI_Packaging_Mockup.png" className="w-full h-full object-cover" alt="Packaging Mockup" referrerPolicy="no-referrer" />
            </div>
          </div>

          {/* 3. Mockup AI Generator */}
          <div className="bento-card bg-[#132E26]/40 rounded-[3rem] border border-white/10 p-10 flex flex-col reveal-on-scroll active" style={{ transitionDelay: '0.2s' }}>
            <div className="w-14 h-14 bg-[#4ECBA0]/10 rounded-2xl flex items-center justify-center mb-8 text-[#4ECBA0] shadow-inner">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                <circle cx="12" cy="13" r="4" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-4 tracking-tight text-white">Mockup AI Generator</h3>
            <p className="text-[#8AB5A8] text-sm leading-relaxed mb-8 flex-1">
              Deterministic mapping for any physical product. From tech gadgets to home goods, our engine transfers any reference aesthetic to your own products instantly.
            </p>
            <div className="aspect-square rounded-3xl overflow-hidden bg-[#0d221a]/50 border border-white/5">
              <img src="https://cdn.rewarx.com/images/home/3Mockup_AI_Generator.png" className="w-full h-full object-cover" alt="Product Mockup" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </section>

      {/* Technical Superiority */}
      <section className="py-20 bg-[#0e271e] text-white overflow-hidden border-y border-white/5">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="reveal-on-scroll active">
            <h2 className="text-4xl md:text-[4rem] font-light tracking-tighter mb-12 leading-none text-white">
              Beyond <br /><span className="bg-gradient-to-r from-[#4ECBA0] to-[#D1EF70] bg-clip-text text-transparent italic font-bold">Flat Overlays.</span>
            </h2>
            <p className="text-xl text-[#8AB5A8] font-light leading-relaxed mb-16">
              Traditional mockups lie. They paste a 2D image over a photo. Rewarx Studio uses a full 3D Neural Pipeline to reconstruct the object's topology and light environment.
            </p>

            <div className="space-y-12">
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-[#4ECBA0] flex-shrink-0">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                    <path d="M2 17l10 5 10-5" />
                    <path d="M2 12l10 5 10-5" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2 tracking-tight text-white">Topology Sensing</h4>
                  <p className="text-[#8AB5A8] text-sm">Our AI senses the 3D curvature of the object, ensuring patterns wrap around folds and corners with zero distortion.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-[#D1EF70] flex-shrink-0">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 8v4l3 3" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2 tracking-tight text-white">Optical Fusion</h4>
                  <p className="text-[#8AB5A8] text-sm">Global illumination ensures your design reacts to the scene's light. Real contact shadows and ambient occlusion are mandatory.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative reveal-on-scroll active">
            <div className="aspect-square bg-white/5 rounded-[4rem] border border-white/10 p-12 overflow-hidden relative group">
              <img src="https://cdn.rewarx.com/images/home/Beyond_Flat_Overlays.png" className="w-full h-full object-cover rounded-3xl grayscale group-hover:grayscale-0 transition-all duration-1000" alt="Mockup AI Tech" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-[#4ECBA0]/10 mix-blend-overlay"></div>
            </div>
            {/* Floating Badge */}
            <div className="absolute -top-10 -right-10 bg-[#4ECBA0] text-[#0d221a] p-8 rounded-[2.5rem] shadow-2xl animate-bounce-slow">
              <div className="text-5xl font-black tracking-tighter">4K</div>
              <div className="text-xs font-black uppercase tracking-widest opacity-80">Commercial Export</div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 px-6 lg:px-12 max-w-[1400px] mx-auto">
        <div className="text-center mb-16 reveal-on-scroll active">
          <h2 className="text-3xl md:text-5xl font-light tracking-tighter text-white mb-6">From Design to 4K in 3 Steps</h2>
          <p className="text-[#8AB5A8] max-w-2xl mx-auto text-lg font-light">The fastest production pipeline ever built for commerce.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="reveal-on-scroll active">
            <div className="text-[8rem] font-black text-[#132E26]/40 leading-none mb-[-2rem] select-none">01</div>
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-4 tracking-tight">Upload Base</h3>
              <p className="text-[#8AB5A8] leading-relaxed">Upload your product photo or select from our library of 5,000+ high-end 3D base models.</p>
            </div>
          </div>
          <div className="reveal-on-scroll active" style={{ transitionDelay: '0.1s' }}>
            <div className="text-[8rem] font-black text-[#132E26]/40 leading-none mb-[-2rem] select-none">02</div>
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-4 tracking-tight">Apply Pattern</h3>
              <p className="text-[#8AB5A8] leading-relaxed">Drop your design, logo, or pattern. Our Neural Engine automatically maps it to the object's topology.</p>
            </div>
          </div>
          <div className="reveal-on-scroll active" style={{ transitionDelay: '0.2s' }}>
            <div className="text-[8rem] font-black text-[#132E26]/40 leading-none mb-[-2rem] select-none">03</div>
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-4 tracking-tight">Export 4K</h3>
              <p className="text-[#8AB5A8] leading-relaxed">Hit generate and download your commercial-ready mockup in 4K resolution with perfect lighting.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 bg-[#0e271e] border-y border-white/5 overflow-hidden">
        <div className="max-w-[1000px] mx-auto px-6 reveal-on-scroll active">
          <h2 className="text-4xl font-light tracking-tighter text-center mb-16 text-white">Traditional vs. Neural AI</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="py-6 font-bold text-zinc-400 uppercase text-xs tracking-widest">Feature</th>
                  <th className="py-6 font-bold text-zinc-400 uppercase text-xs tracking-widest">Traditional Mockups</th>
                  <th className="py-6 font-bold text-[#4ECBA0] uppercase text-xs tracking-widest">Rewarx Neural AI</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                <tr className="border-b border-white/5">
                  <td className="py-6 font-medium text-zinc-100">Mapping Accuracy</td>
                  <td className="py-6 text-[#8AB5A8]">Flat 2D Overlay (Distorted)</td>
                  <td className="py-6 font-bold text-[#4ECBA0]">3D Topology Sensing (Perfect)</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="py-6 font-medium text-zinc-100">Lighting Integration</td>
                  <td className="py-6 text-[#8AB5A8]">Static / Fake Shadows</td>
                  <td className="py-6 font-bold text-[#4ECBA0]">Global Illumination &amp; Specular Fusion</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="py-6 font-medium text-zinc-100">Production Speed</td>
                  <td className="py-6 text-[#8AB5A8]">15-30 mins per item</td>
                  <td className="py-6 font-bold text-[#4ECBA0]">Sub-60 seconds</td>
                </tr>
                <tr className="border-b border-white/5">
                  <td className="py-6 font-medium text-zinc-100">Resolution</td>
                  <td className="py-6 text-[#8AB5A8]">Limited by template</td>
                  <td className="py-6 font-bold text-[#4ECBA0]">Native 4K Commercial Export</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-6 lg:px-12 max-w-[1000px] mx-auto">
        <div className="text-center mb-16 reveal-on-scroll active">
          <h2 className="text-4xl font-light tracking-tighter text-white">Frequently Asked Questions</h2>
        </div>
        <div className="space-y-8 reveal-on-scroll active">
          <div className="p-8 bg-[#132E26]/40 rounded-3xl border border-white/10 shadow-2xl">
            <h4 className="text-xl font-bold mb-4 tracking-tight text-white">Can I use my own product photos?</h4>
            <p className="text-[#8AB5A8] leading-relaxed">Yes. Our AI can analyze your custom product photos and create a 3D mapping mesh from a single 2D image.</p>
          </div>
          <div className="p-8 bg-[#132E26]/40 rounded-3xl border border-white/10 shadow-2xl">
            <h4 className="text-xl font-bold mb-4 tracking-tight text-white">Is the output high enough for print?</h4>
            <p className="text-[#8AB5A8] leading-relaxed">Absolutely. We provide 4K exports (3840x2160) which are perfect for high-quality web listings, social media, and even large-scale print advertising.</p>
          </div>
          <div className="p-8 bg-[#132E26]/40 rounded-3xl border border-white/10 shadow-2xl">
            <h4 className="text-xl font-bold mb-4 tracking-tight text-white">How does the credit system work?</h4>
            <p className="text-[#8AB5A8] leading-relaxed">Each 4K generation consumes a set number of credits. You can start with our free trial to test the quality before committing.</p>
          </div>
        </div>
      </section>

      {/* Industry Solutions */}
      <section className="py-20 bg-[#0d221a] border-y border-white/5 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16 reveal-on-scroll active">
            <h2 className="text-3xl md:text-5xl font-light tracking-tighter text-white mb-6">Tailored for your Industry</h2>
            <p className="text-[#8AB5A8] max-w-2xl mx-auto text-lg font-light">Rewarx Studio is fine-tuned to understand the material physics and lighting requirements of specialized sectors.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-[#132E26]/40 p-8 rounded-[2.5rem] border border-white/10 shadow-2xl reveal-on-scroll active">
              <div className="text-[#4ECBA0] mb-6">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" />
                </svg>
              </div>
              <h4 className="text-xl font-bold mb-4 tracking-tight text-white">Fashion &amp; Apparel</h4>
              <p className="text-[#8AB5A8] text-sm leading-relaxed">Handle complex fabric drapes, textures, and seams. Perfect for hoodies, tees, and luxury garments.</p>
            </div>
            <div className="bg-[#132E26]/40 p-8 rounded-[2.5rem] border border-white/10 shadow-2xl reveal-on-scroll active" style={{ transitionDelay: '0.1s' }}>
              <div className="text-[#D1EF70] mb-6">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                  <path d="m3.3 7 8.7 5 8.7-5" />
                  <path d="M12 22V12" />
                </svg>
              </div>
              <h4 className="text-xl font-bold mb-4 tracking-tight text-white">CPG &amp; Packaging</h4>
              <p className="text-[#8AB5A8] text-sm leading-relaxed">Wrap labels onto bottles, cans, and boxes with realistic specular highlights and material roughness.</p>
            </div>
            <div className="bg-[#132E26]/40 p-8 rounded-[2.5rem] border border-white/10 shadow-2xl reveal-on-scroll active" style={{ transitionDelay: '0.2s' }}>
              <div className="text-[#4ECBA0] mb-6">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                  <circle cx="12" cy="13" r="4" />
                </svg>
              </div>
              <h4 className="text-xl font-bold mb-4 tracking-tight text-white">Consumer Tech</h4>
              <p className="text-[#8AB5A8] text-sm leading-relaxed">Showcase gadgets with perfect reflections and metallic finishes. Ideal for electronics and hardware brands.</p>
            </div>
            <div className="bg-[#132E26]/40 p-8 rounded-[2.5rem] border border-white/10 shadow-2xl reveal-on-scroll active" style={{ transitionDelay: '0.3s' }}>
              <div className="text-[#D1EF70] mb-6">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
              <h4 className="text-xl font-bold mb-4 tracking-tight text-white">Beauty &amp; Cosmetics</h4>
              <p className="text-[#8AB5A8] text-sm leading-relaxed">Render glass bottles, tubes, and jars with high-end studio lighting and accurate liquid physics.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Advanced Features */}
      <section className="py-20 px-6 lg:px-12 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="reveal-on-scroll active">
            <h2 className="text-3xl md:text-5xl font-light tracking-tighter text-white mb-12">Production-Grade <br /><span className="bg-gradient-to-r from-[#4ECBA0] to-[#D1EF70] bg-clip-text text-transparent font-bold italic">Capabilities.</span></h2>
            <div className="space-y-10">
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-[#4ECBA0] flex-shrink-0">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M2 12h20M12 2v20M20 12l-8-8-8 8 8 8 8-8z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2 tracking-tight text-white">Batch Processing</h4>
                  <p className="text-[#8AB5A8] text-sm leading-relaxed">Generate mockups for your entire collection in one go. Upload 100 designs and get 100 4K renders in minutes.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-[#D1EF70] flex-shrink-0">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                    <path d="M2 17l10 5 10-5" />
                    <path d="M2 12l10 5 10-5" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2 tracking-tight text-white">Smart Lighting Engine</h4>
                  <p className="text-[#8AB5A8] text-sm leading-relaxed">Automatically adjust the scene's lighting to match your brand's aesthetic. From high-key studio to moody cinematic.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-[#4ECBA0] flex-shrink-0">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <path d="M21 15l-5-5L5 21" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2 tracking-tight text-white">AI Background Removal</h4>
                  <p className="text-[#8AB5A8] text-sm leading-relaxed">Instantly isolate your product with pixel-perfect accuracy. Ready for transparent PNG export or new scene placement.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#132E26]/20 rounded-[4rem] p-28 border border-white/5 reveal-on-scroll active">
            <div className="aspect-video bg-white/5 rounded-3xl border border-white/10 flex items-center justify-center overflow-hidden relative">
              <img src="https://cdn.rewarx.com/images/home/Production_Grade_Capabilities.png" className="w-full h-full object-cover" alt="Advanced AI Features" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 lg:py-40 px-6 text-center reveal-on-scroll active">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-[5rem] font-light tracking-tighter mb-12 leading-[0.85] text-white">
            Start <br /><span className="bg-gradient-to-r from-[#4ECBA0] to-[#D1EF70] bg-clip-text text-transparent font-bold italic">Creating.</span>
          </h2>
          <p className="text-2xl text-[#8AB5A8] font-light mb-16 max-w-xl mx-auto">
            Join 10,000+ brands scaling their visual production with the world's most advanced AI Product Mockup Generator.
          </p>
          <Link href="/#auth" className="inline-flex items-center gap-4 bg-[#4ECBA0] text-[#0d221a] px-10 py-5 rounded-full font-semibold text-lg shadow-2xl hover:scale-105 hover:bg-[#3db88e] transition-all group">
            Enter Studio
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="group-hover:translate-x-2 transition-transform">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
          <p className="mt-12 text-xs font-black uppercase tracking-[0.5em] text-[#8AB5A8]/50">Free Trial • No Credit Card • Instant Setup</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
