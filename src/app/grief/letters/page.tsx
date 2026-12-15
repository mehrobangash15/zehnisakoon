'use client';

import { useEffect, useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';
import { readJSON, writeJSON, newId, STORAGE_KEYS } from '@/lib/storage';
import { logActivity } from '@/lib/activity';
import { LETTER_PROMPTS } from '@/data/grief';

type Letter = { id: string; to: string; body: string; created: string; updated: string };

export default function LettersPage() {
  const { tr, dir } = useLanguage();
  const [letters, setLetters] = useState<Letter[]>([]);
  const [draft, setDraft] = useState<Letter | null>(null);
  const [savedAt, setSavedAt] = useState<string>('');
  const [confirmDel, setConfirmDel] = useState<string | null>(null);

  useEffect(() => setLetters(readJSON<Letter[]>(STORAGE_KEYS.letters, [])), []);

  function persist(next: Letter[]) { setLetters(next); writeJSON(STORAGE_KEYS.letters, next); }

  // Autosave drafts while writing, so nothing is lost
  useEffect(() => {
    if (!draft || (!draft.body.trim() && !draft.to.trim())) return;
    const t = setTimeout(() => {
      const current = readJSON<Letter[]>(STORAGE_KEYS.letters, []);
      const item = { ...draft, updated: new Date().toISOString() };
      const exists = current.some((l) => l.id === item.id);
      const next = exists ? current.map((l) => (l.id === item.id ? item : l)) : [item, ...current];
      if (!exists) logActivity('letter');
      persist(next);
      setSavedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, 800);
    return () => clearTimeout(t);
  }, [draft]);

  function startNew() {
    const now = new Date().toISOString();
    setDraft({ id: newId(), to: '', body: '', created: now, updated: now });
    setSavedAt('');
  }

  function remove(id: string) { persist(letters.filter((l) => l.id !== id)); setConfirmDel(null); }

  return (
    <div className="max-w-3xl mx-auto px-5 py-6" dir={dir}>
      <PageHeader title={{ ps: 'هغه لیکونه چې ما ونه لېږل', ur: 'وہ خط جو میں نے نہیں بھیجے', en: 'Letters I Never Sent' }} backHref="/grief" />

      {draft ? (
        <div className="rounded-3xl bg-[#fdfbf6] border border-sunset-200 p-5">
          <label htmlFor="letter-to" className="block text-sm text-gray-600 mb-1">{tr({ ps: 'ګرانه/ګران...', ur: 'پیارے/پیاری...', en: 'Dear...' })}</label>
          <input data-testid="letter-to" id="letter-to" value={draft.to} onChange={(e) => setDraft({ ...draft, to: e.target.value })} dir={dir}
            className="w-full rounded-full border border-sunset-200 bg-white px-4 py-2 mb-3 font-bold" />
          <div className="flex flex-wrap gap-2 mb-3">
            {LETTER_PROMPTS.map((p, i) => (
              <button key={i} onClick={() => setDraft({ ...draft, body: (draft.body ? draft.body + '\n\n' : '') + tr(p) + ' ' })}
                className="text-sm rounded-full bg-white border border-sunset-200 px-3 py-1.5 text-gray-700">{tr(p)}</button>
            ))}
          </div>
          <textarea data-testid="letter-body" aria-label={tr({ ps: 'لیک', ur: 'خط', en: 'Letter' })} value={draft.body} onChange={(e) => setDraft({ ...draft, body: e.target.value })} rows={14} dir={dir} autoFocus
            className="w-full rounded-2xl border border-sunset-200 bg-white p-4 leading-loose focus:outline-none focus:ring-2 focus:ring-sunset-300" />
          <p data-testid="letter-saved" className="text-xs text-gray-500 mt-2" aria-live="polite">{savedAt && tr({ ps: `په ټیلیفون کې خوندي شو ${savedAt}`, ur: `فون پر محفوظ ہو گیا ${savedAt}`, en: `Saved on this phone ${savedAt}` })}</p>
          <button data-testid="letter-done" onClick={() => setDraft(null)} className="mt-3 rounded-full px-6 py-3 font-bold bg-ocean-700 text-white shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]">{tr({ ps: 'بس دی', ur: 'مکمل', en: 'Done' })}</button>
        </div>
      ) : (
        <>
          <p className="text-gray-600 leading-relaxed mb-4">{tr({
            ps: 'هغه چا ته لیک ولیکئ چې له لاسه مو ورکړی. هغه څه ووایاست چې ونه ویل شول. دا لیکونه یوازې ستاسو په ټیلیفون کې پاتې کیږي او هېڅکله نه خپرېږي او نه لېږل کیږي.',
            ur: 'جسے آپ نے کھویا ہے، اسے خط لکھیں۔ وہ باتیں کہیں جو کہی نہ جا سکیں۔ یہ خط صرف آپ کے فون پر رہتے ہیں اور کبھی شائع یا بھیجے نہیں جاتے۔',
            en: 'Write to someone you have lost. Say what was left unsaid. These letters stay only on your phone and are never published or sent.',
          })}</p>
          <button data-testid="letter-new" onClick={startNew} className="bg-ocean-700 hover:bg-ocean-800 text-white rounded-full px-5 py-3 font-bold mb-5 shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]">{tr({ ps: 'نوی لیک', ur: 'نیا خط', en: 'Write a letter' })}</button>
          <div className="space-y-2">
            {letters.map((l) => (
              <article key={l.id} data-testid="letter" className="rounded-2xl bg-[#fdfbf6] border border-sunset-200 p-4">
                <h3 className="font-bold text-gray-800">{l.to || '…'}</h3>
                <p className="text-xs text-gray-500">{new Date(l.updated).toLocaleDateString()}</p>
                <p className="text-gray-700 mt-1 line-clamp-2 whitespace-pre-line">{l.body}</p>
                <div className="flex gap-3 mt-2 text-sm">
                  <button onClick={() => { setDraft(l); setSavedAt(''); }} className="text-calm-600 font-semibold">{tr({ ps: 'پرانیزئ', ur: 'کھولیں', en: 'Open' })}</button>
                  {confirmDel === l.id ? (
                    <>
                      <button data-testid="letter-delete-yes" onClick={() => remove(l.id)} className="text-red-600 font-bold">{tr({ ps: 'هو، پاک یې کړئ', ur: 'ہاں، حذف کریں', en: 'Yes, delete' })}</button>
                      <button onClick={() => setConfirmDel(null)} className="text-gray-500">{tr({ ps: 'نه', ur: 'نہیں', en: 'Cancel' })}</button>
                    </>
                  ) : (
                    <button data-testid="letter-delete" onClick={() => setConfirmDel(l.id)} className="text-red-600">{tr({ ps: 'پاکول', ur: 'حذف', en: 'Delete' })}</button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </>
      )}

      <p className="text-xs text-gray-500 mt-6 leading-relaxed">{tr({
        ps: 'لیکل کېدای شي آرامي راوړي، خو دا د غم لپاره د مسلکي مرستې ځای نه نیسي.',
        ur: 'لکھنا سکون دے سکتا ہے، لیکن یہ غم کے لیے پیشہ ورانہ مدد کا متبادل نہیں۔',
        en: 'Writing can bring comfort, but it does not replace professional grief support.',
      })}</p>
      <p className="text-xs text-gray-500 mt-2 leading-relaxed" data-testid="letters-privacy">{tr({
        ps: 'لیکونه یوازې په همدې ټیلیفون کې ساتل کیږي او چېرته نه لېږل کیږي، خو په PIN نه دي کوډ شوي. که ټیلیفون له نورو سره شریک وي، په PIN قلف شوې شخصي ډایري کې ولیکئ.',
        ur: 'خط صرف اسی فون پر محفوظ ہوتے ہیں اور کہیں نہیں بھیجے جاتے، لیکن PIN سے انکرپٹ نہیں ہوتے۔ اگر فون دوسروں کے ساتھ شیئر ہے تو PIN لاک والے ذاتی جرنل میں لکھیں۔',
        en: 'Letters stay only on this phone and are never sent anywhere, but they are not PIN-encrypted. If you share your phone, write in the private journal with its PIN lock instead.',
      })}</p>
    </div>
  );
}
