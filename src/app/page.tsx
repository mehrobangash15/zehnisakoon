'use client';

import Image from 'next/image';
import { useLanguage } from '@/lib/LanguageContext';
import LanguageSelector from '@/components/LanguageSelector';
import MenuCard from '@/components/MenuCard';

/* SVG Icons as components */
const CrisisIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
  </svg>
);

const ScreeningIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    <circle cx="12" cy="7" r="1" fill="currentColor" />
  </svg>
);

const ExercisesIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" />
    <path d="M8 12a4 4 0 0 0 8 0" />
  </svg>
);

const MoodIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M8 14s1.5 2 4 2 4-2 4-2" />
    <line x1="9" y1="9" x2="9.01" y2="9" />
    <line x1="15" y1="9" x2="15.01" y2="9" />
  </svg>
);

const LibraryIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    <path d="M8 7h8M8 11h6" />
  </svg>
);

const ResearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <path d="M21 21l-4.35-4.35" />
    <path d="M8 8h6M8 11h4" />
  </svg>
);

const ProfessionalIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

export default function Home() {
  const { t, dir, isReady } = useLanguage();

  return (
    <div className="max-w-lg mx-auto px-5 py-8 min-h-screen" dir={dir}>
      {/* Header with logo */}
      <div className="text-center mb-8 animate-fade-in">
        <div className="relative inline-block">
          <div className="absolute inset-0 bg-gradient-to-br from-calm-300/40 to-ocean-300/40 rounded-full blur-2xl animate-breathe" />
          <Image
            src="/logo.png"
            alt="ZehniSakoon Logo"
            width={120}
            height={120}
            className="mx-auto mb-4 relative drop-shadow-lg"
            priority
          />
        </div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-calm-700 via-ocean-600 to-lavender-500 bg-clip-text text-transparent mb-2">
          ذہنی سکون
        </h1>
        <p className="text-gray-500 text-base leading-relaxed">
          {t('tagline')}
        </p>
      </div>

      {/* Language selector */}
      <div className="mb-8">
        <LanguageSelector />
      </div>

      {/* Feature badges */}
      <div className="flex justify-center gap-3 mb-8">
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full glass-card text-calm-700 text-xs font-medium">
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
            <polyline points="20 6 9 17 4 12" />
          </svg>
          {t('free')}
        </span>
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full glass-card text-ocean-600 text-xs font-medium">
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
            <path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01" />
          </svg>
          {t('offlineReady')}
        </span>
      </div>

      {/* Main menu cards */}
      <div className="space-y-3 mb-10 stagger-children">
        {/* Emergency first — always visible */}
        <MenuCard
          href="/crisis"
          icon={<CrisisIcon />}
          titleKey="menuCrisis"
          descKey="menuCrisisDesc"
          gradient="from-red-400 to-rose-500"
          emergency
        />

        <MenuCard
          href="/screening"
          icon={<ScreeningIcon />}
          titleKey="menuCheckYourself"
          descKey="menuCheckYourselfDesc"
          gradient="from-calm-500 to-calm-600 shadow-calm-500/30"
        />

        <MenuCard
          href="/exercises"
          icon={<ExercisesIcon />}
          titleKey="menuExercises"
          descKey="menuExercisesDesc"
          gradient="from-ocean-400 to-ocean-600 shadow-ocean-400/30"
        />

        <MenuCard
          href="/mood"
          icon={<MoodIcon />}
          titleKey="menuMoodTracker"
          descKey="menuMoodTrackerDesc"
          gradient="from-sunset-300 to-amber-400 shadow-amber-400/30"
        />

        <MenuCard
          href="/library"
          icon={<LibraryIcon />}
          titleKey="menuLibrary"
          descKey="menuLibraryDesc"
          gradient="from-lavender-400 to-lavender-500 shadow-lavender-400/30"
        />

        <MenuCard
          href="/library/research"
          icon={<ResearchIcon />}
          titleKey="menuResearch"
          descKey="menuResearchDesc"
          gradient="from-indigo-400 to-indigo-600 shadow-indigo-400/30"
        />

        <MenuCard
          href="/professional"
          icon={<ProfessionalIcon />}
          titleKey="menuProfessional"
          descKey="menuProfessionalDesc"
          gradient="from-ocean-500 to-blue-600 shadow-ocean-500/30"
        />
      </div>

      {/* Footer */}
      <footer className="text-center py-8 border-t border-white/30">
        <p className="text-gray-400 text-sm">
          {t('madeFor')}
        </p>
        <p className="text-gray-300 text-xs mt-2 tracking-wide">
          ZehniSakoon v1.0 — KPCVE 2026
        </p>
      </footer>
    </div>
  );
}
