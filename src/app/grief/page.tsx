'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';
import Icon from '@/components/Icon';
import { GRIEF_MODULES } from '@/data/grief';

export default function GriefPage() {
  const { tr, dir } = useLanguage();
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    const h = window.location.hash.slice(1);
    if (GRIEF_MODULES.some((m) => m.id === h)) setOpen(h);
  }, []);

  const mod = GRIEF_MODULES.find((m) => m.id === open);

  return (
    <div className="max-w-3xl mx-auto px-5 py-6" dir={dir}>
      <PageHeader title={{ ps: 'غم او رغېدل', ur: 'غم، جدائی اور زندگی', en: 'Grief & Healing' }} backHref="/healing" />

      {mod ? (
        <article>
          <h2 className="text-2xl font-bold text-ocean-700 mb-3">{tr(mod.title)}</h2>
          <p className="text-gray-700 leading-relaxed mb-4">{tr(mod.body)}</p>
          <div className="glass-card rounded-2xl p-5 mb-4"><p className="text-gray-700 leading-relaxed whitespace-pre-line">{tr(mod.tips)}</p></div>
          <button onClick={() => { setOpen(null); history.replaceState(null, '', '/grief'); }} className="text-calm-600 font-semibold">{tr({ ps: '← ټول موضوعات', ur: '← تمام موضوعات', en: '← All topics' })}</button>
        </article>
      ) : (
        <>
          <p className="text-gray-600 leading-relaxed mb-5">{tr({
            ps: 'که تاسو یو ګران کس له لاسه ورکړی، زموږ خواخوږي له تاسو سره ده. دا برخه د غم د پوهېدو او ورسره د ژوند کولو لپاره ده، په خپل وخت.',
            ur: 'اگر آپ نے کسی پیارے کو کھویا ہے تو ہماری ہمدردی آپ کے ساتھ ہے۔ یہ حصہ غم کو سمجھنے اور اس کے ساتھ جینے کے لیے ہے، اپنے وقت پر۔',
            en: 'If you have lost someone dear, we are sorry for your loss. This section is here to help you understand grief and live with it, at your own pace.',
          })}</p>

          <Link href="/grief/letters" className="block rounded-3xl bg-sunset-50 border border-sunset-200 p-5 mb-5 hover:border-sunset-300">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-white text-ocean-700 flex items-center justify-center"><Icon name="mail" /></div>
              <div>
                <h3 className="text-lg font-bold text-ocean-700">{tr({ ps: 'هغه لیکونه چې ما ونه لېږل', ur: 'وہ خط جو میں نے نہیں بھیجے', en: 'Letters I Never Sent' })}</h3>
                <p className="text-sm text-gray-600">{tr({ ps: 'هغه چا ته لیک ولیکئ چې له لاسه مو ورکړی. بشپړ شخصي.', ur: 'جسے کھویا ہے، اسے خط لکھیں۔ مکمل طور پر نجی۔', en: 'Write to someone you have lost. Completely private.' })}</p>
              </div>
            </div>
          </Link>

          <div className="grid sm:grid-cols-2 gap-3">
            {GRIEF_MODULES.map((m, i) => (
              <button key={m.id} onClick={() => { setOpen(m.id); history.replaceState(null, '', `#${m.id}`); window.scrollTo(0, 0); }}
                className="text-start glass-card rounded-2xl p-4 hover:border-calm-300">
                <span className="text-sm text-calm-600 font-bold">{i + 1}</span>
                <h3 className="font-bold text-ocean-700">{tr(m.title)}</h3>
              </button>
            ))}
          </div>
        </>
      )}

      <p className="text-xs text-gray-500 mt-6 leading-relaxed">{tr({
        ps: 'دا معلومات عمومي دي او د مسلکي غم مرستې ځای نه نیسي. لا تر اوسه د کلینیکي ماهر له خوا نه دي کتل شوي.',
        ur: 'یہ معلومات عمومی ہیں اور پیشہ ورانہ مدد کا متبادل نہیں۔ ابھی کسی کلینیکل ماہر نے ان کا جائزہ نہیں لیا۔',
        en: 'This is general information and does not replace professional grief support. It has not yet been reviewed by a clinician.',
      })}</p>
    </div>
  );
}
