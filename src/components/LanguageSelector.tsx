'use client';

import React from 'react';
import { useRouter, usePathname } from 'next/navigation';

interface LanguageSelectorProps {
  currentLang: string;
  onLanguageChange?: (lang: string) => void;
}

const languages = [
  { code: 'en', name: 'English' },
  { code: 'hi', name: 'Hindi' },
  { code: 'es', name: 'Spanish' },
  { code: 'fr', name: 'French' },
  { code: 'pt', name: 'Portuguese' }
];

export default function LanguageSelector({ currentLang, onLanguageChange }: LanguageSelectorProps) {
  const router = useRouter();
  const pathname = usePathname();

  const handleLangChange = (code: string) => {
    if (onLanguageChange) {
      onLanguageChange(code);
    } else {
      const search = typeof window !== 'undefined' ? window.location.search : '';
      const params = new URLSearchParams(search);
      params.set('lang', code);
      router.push(`${pathname}?${params.toString()}`);
    }
  };

  return (
    <section className="w-full border-b border-white/10 bg-zinc-950">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-6 px-6 py-3">
        <span className="text-xs text-zinc-500 font-medium">Select Language</span>
        <div className="flex items-center gap-2">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleLangChange(lang.code)}
              className={`px-4 py-1.5 text-xs font-medium rounded-full transition-all duration-200 ${
                currentLang === lang.code
                  ? 'bg-white text-zinc-950 shadow-lg'
                  : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-white border border-white/10'
              }`}
            >
              {lang.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
