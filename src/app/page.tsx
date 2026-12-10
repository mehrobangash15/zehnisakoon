'use client';

import Image from 'next/image';
import { useLanguage } from '@/lib/LanguageContext';
import LanguageSelector from '@/components/LanguageSelector';
import MenuCard from '@/components/MenuCard';

export default function Home() {
  const { t, dir } = useLanguage();

  return (
    <div className="max-w-lg mx-auto px-4 py-6 min-h-screen" dir={dir}>
      {/* Header with logo */}
      <div className="text-center mb-6">
        <Image
          src="/logo.png"
          alt="ZehniSakoon Logo"
          width={140}
          height={140}
          className="mx-auto mb-3"
          priority
        />
        <p className="text-emerald-700 text-lg mb-4">
          {t('tagline')}
        </p>
      </div>

      {/* Language selector */}
      <div className="mb-8">
        <LanguageSelector />
      </div>

      {/* Offline badge */}
      <div className="flex justify-center gap-3 mb-6">
        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-sm font-medium">
          ✓ {t('free')}
        </span>
        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-sm font-medium">
          📶 {t('offlineReady')}
        </span>
      </div>

      {/* Main menu cards */}
      <div className="space-y-4 mb-8">
        {/* Emergency first — always visible */}
        <MenuCard
          href="/crisis"
          icon="🆘"
          titleKey="menuCrisis"
          descKey="menuCrisisDesc"
          color="bg-red-100"
          emergency
        />

        <MenuCard
          href="/screening"
          icon="🩺"
          titleKey="menuCheckYourself"
          descKey="menuCheckYourselfDesc"
          color="bg-emerald-100"
        />

        <MenuCard
          href="/exercises"
          icon="🧘"
          titleKey="menuExercises"
          descKey="menuExercisesDesc"
          color="bg-teal-100"
        />

        <MenuCard
          href="/mood"
          icon="😊"
          titleKey="menuMoodTracker"
          descKey="menuMoodTrackerDesc"
          color="bg-amber-100"
        />

        <MenuCard
          href="/library"
          icon="📖"
          titleKey="menuLibrary"
          descKey="menuLibraryDesc"
          color="bg-purple-100"
        />

        <MenuCard
          href="/library/research"
          icon="🔬"
          titleKey="menuResearch"
          descKey="menuResearchDesc"
          color="bg-indigo-100"
        />

        <MenuCard
          href="/professional"
          icon="👨‍⚕️"
          titleKey="menuProfessional"
          descKey="menuProfessionalDesc"
          color="bg-sky-100"
        />
      </div>

      {/* Footer */}
      <footer className="text-center py-6 border-t border-emerald-100">
        <p className="text-emerald-600 text-sm">
          {t('madeFor')}
        </p>
        <p className="text-gray-400 text-xs mt-2">
          ZehniSakoon v1.0 — KPCVE 2026
        </p>
      </footer>
    </div>
  );
}
