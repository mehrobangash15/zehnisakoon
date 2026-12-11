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
  const { t, dir } = useLanguage();

  return (
    <div className="max-w-lg mx-auto px-5 py-8 min-h-screen" dir={dir}>
      {/* Header: the logo itself, on a clean background */}
      <div className="text-center mb-7 animate-fade-in">
        <Image
          src="/logo-clear.png"
          alt="ZehniSakoon, ذہنی سکون, Mental Peace"
          width={260}
          height={217}
          className="mx-auto mb-3"
          priority
        />
        <p className="text-gray-500 text-base leading-relaxed max-w-xs mx-auto">
          {t('tagline')}
        </p>
      </div>

      {/* Language selector */}
      <div className="mb-5">
        <LanguageSelector />
      </div>

      {/* Two quiet notes instead of badges */}
      <p className="flex justify-center items-center gap-2 text-xs text-gray-500 mb-7">
        <span>{t('free')}</span>
        <span className="w-1 h-1 rounded-full bg-calm-400" aria-hidden="true" />
        <span>{t('offlineReady')}</span>
      </p>

      {/* Main menu cards */}
      <div className="space-y-3 mb-10 stagger-children">
        {/* Emergency first — always visible */}
        <MenuCard
          href="/crisis"
          icon={<CrisisIcon />}
          titleKey="menuCrisis"
          descKey="menuCrisisDesc"
          emergency
        />

        <MenuCard
          href="/screening"
          icon={<ScreeningIcon />}
          titleKey="menuCheckYourself"
          descKey="menuCheckYourselfDesc"
        />

        <MenuCard
          href="/exercises"
          icon={<ExercisesIcon />}
          titleKey="menuExercises"
          descKey="menuExercisesDesc"
        />

        <MenuCard
          href="/mood"
          icon={<MoodIcon />}
          titleKey="menuMoodTracker"
          descKey="menuMoodTrackerDesc"
        />

        <MenuCard
          href="/library"
          icon={<LibraryIcon />}
          titleKey="menuLibrary"
          descKey="menuLibraryDesc"
        />

        <MenuCard
          href="/library/research"
          icon={<ResearchIcon />}
          titleKey="menuResearch"
          descKey="menuResearchDesc"
        />

        <MenuCard
          href="/professional"
          icon={<ProfessionalIcon />}
          titleKey="menuProfessional"
          descKey="menuProfessionalDesc"
        />
      </div>

      {/* Footer */}
      <footer className="text-center py-8 border-t border-[#dcebe2]">
        <p className="text-gray-500 text-sm">
          {t('madeFor')}
        </p>
        <p className="text-gray-500 text-xs mt-2 tracking-wide" dir="ltr">
          ZehniSakoon v1.0 — KPCVE 2026
        </p>
      </footer>
    </div>
  );
}
