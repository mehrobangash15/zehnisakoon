'use client';

import { useEffect, useMemo, useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';
import MoodFace from '@/components/MoodFace';
import Icon from '@/components/Icon';
import { MOOD_LABELS } from '@/components/MoodCheckIn';
import { newId, STORAGE_KEYS } from '@/lib/storage';
import { logActivity } from '@/lib/activity';
import {
  JournalEntry, JournalKey, isLocked, loadPlain, savePlain, saveEncrypted, unlock, enableLock, disableLock, deleteJournal, changePin as reEncrypt, MIN_PIN_LENGTH,
} from '@/lib/journal';

/** Lock automatically after the app has been in the background this long. */
const AUTO_LOCK_MS = 2 * 60 * 1000;

type View = 'loading' | 'locked' | 'list' | 'edit';

export default function JournalPage() {
  const { tr, dir } = useLanguage();
  const [view, setView] = useState<View>('loading');
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [k, setK] = useState<JournalKey | null>(null);
  const [q, setQ] = useState('');
  const [draft, setDraft] = useState<JournalEntry | null>(null);
  const [pin, setPin] = useState('');
  const [pinErr, setPinErr] = useState(false);
  const [showLock, setShowLock] = useState(false);
  const [newPin, setNewPin] = useState('');
  const [confirmDel, setConfirmDel] = useState<string | null>(null);
  const [forgot, setForgot] = useState(false);
  const [changing, setChanging] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (isLocked()) setView('locked');
    else { setEntries(loadPlain()); setView('list'); }
  }, []);

  async function persist(next: JournalEntry[]) {
    setEntries(next);
    if (k) await saveEncrypted(next, k);
    else savePlain(next);
  }

  // Auto-lock: if the journal is open and encrypted, and the phone/tab goes to
  // the background for a while, forget the key and the decrypted entries.
  useEffect(() => {
    if (!k) return;
    let hiddenAt = 0;
    const onVis = () => {
      if (document.hidden) hiddenAt = Date.now();
      else if (hiddenAt && Date.now() - hiddenAt >= AUTO_LOCK_MS) lockNow();
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, [k]);

  // If another tab deletes all data, turns the lock on/off or changes the
  // journal, start again from what is stored now. Otherwise this tab could
  // write deleted entries back on its next save, or keep showing them.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== null && e.key !== STORAGE_KEYS.journal && e.key !== STORAGE_KEYS.journalLock) return;
      setK(null); setDraft(null); setQ(''); setShowLock(false); setChanging(false); setConfirmDel(null);
      if (isLocked()) { setEntries([]); setView('locked'); }
      else { setEntries(loadPlain()); setView('list'); }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  async function tryUnlock() {
    if (!pin) return;
    setBusy(true);
    const res = await unlock(pin);
    setBusy(false);
    if (!res) { setPinErr(true); return; }
    setEntries(res.entries); setK(res.k); setPin(''); setPinErr(false); setView('list');
  }

  function startNew() {
    const now = new Date().toISOString();
    setDraft({ id: newId(), title: '', body: '', created: now, updated: now });
    setView('edit');
  }

  async function saveDraft() {
    if (!draft || !draft.body.trim()) return;
    const exists = entries.some((e) => e.id === draft.id);
    const item = { ...draft, updated: new Date().toISOString() };
    await persist(exists ? entries.map((e) => (e.id === item.id ? item : e)) : [item, ...entries]);
    if (!exists) logActivity('journal');
    setDraft(null); setView('list');
  }

  async function remove(id: string) {
    await persist(entries.filter((e) => e.id !== id));
    setConfirmDel(null);
  }

  async function turnOnLock() {
    if (newPin.length < MIN_PIN_LENGTH) return;
    setBusy(true);
    setK(changing ? await reEncrypt(newPin, entries) : await enableLock(newPin, entries));
    setBusy(false);
    setNewPin(''); setShowLock(false); setChanging(false);
  }

  /** Forget the key and the decrypted entries; the PIN is needed again. */
  function lockNow() {
    setK(null); setEntries([]); setDraft(null); setQ(''); setShowLock(false); setChanging(false); setView('locked');
  }

  /** Changing the PIN: the journal stays encrypted with the old PIN until the new one is set. */
  function changePin() {
    setChanging(true); setNewPin('');
  }

  function turnOffLock() {
    disableLock(entries); setK(null); setShowLock(false);
  }

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return s ? entries.filter((e) => (e.title + ' ' + e.body).toLowerCase().includes(s)) : entries;
  }, [entries, q]);

  const fmt = (iso: string) => new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });

  return (
    <div className="max-w-3xl mx-auto px-5 py-6" dir={dir}>
      <PageHeader title={{ ps: 'شخصي ډایري', ur: 'ذاتی جرنل', en: 'Private journal' }} backHref="/talk" />

      {view === 'locked' && (
        <div className="glass-card rounded-3xl p-6 max-w-sm">
          <Icon name="lock" className="w-8 h-8 text-ocean-700 mb-2" />
          <p className="text-gray-700 mb-3">{tr({ ps: 'ستاسو ډایري قلف ده. خپل PIN ولیکئ.', ur: 'آپ کا جرنل لاک ہے۔ اپنا PIN درج کریں۔', en: 'Your journal is locked. Enter your PIN.' })}</p>
          <input data-testid="journal-pin" type="password" inputMode="numeric" autoComplete="off" value={pin} onChange={(e) => setPin(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && tryUnlock()} dir="ltr"
            aria-label={tr({ ps: 'PIN کوډ', ur: 'PIN کوڈ', en: 'PIN' })} className="w-full rounded-2xl border border-[#e4e6dd] px-4 py-3 text-lg tracking-widest mb-2" />
          {pinErr && <p role="alert" className="text-red-600 text-sm mb-2">{tr({ ps: 'PIN سم نه دی.', ur: 'PIN درست نہیں۔', en: 'That PIN is not right.' })}</p>}
          <button data-testid="journal-unlock" onClick={tryUnlock} disabled={busy} className="w-full bg-ocean-700 text-white rounded-full py-3 font-bold shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]">{busy ? tr({ ps: 'لږ صبر...', ur: 'ذرا انتظار...', en: 'Please wait...' }) : tr({ ps: 'پرانیزئ', ur: 'کھولیں', en: 'Unlock' })}</button>
          {!forgot ? (
            <button onClick={() => setForgot(true)} className="mt-3 text-sm text-gray-500 underline">{tr({ ps: 'PIN مې هېر شوی', ur: 'PIN بھول گیا', en: 'I forgot my PIN' })}</button>
          ) : (
            <div className="mt-3 rounded-2xl bg-red-50 border border-red-100 p-3 text-sm text-red-700">
              <p className="mb-2">{tr({ ps: 'PIN بېرته نه شي راګرځېدای، ځکه موږ یې هېڅ چېرې نه ساتو. یوازینۍ لار دا ده چې ډایري پاکه کړئ او له سره پیل وکړئ.', ur: 'PIN واپس نہیں لایا جا سکتا کیونکہ ہم اسے کہیں محفوظ نہیں کرتے۔ واحد راستہ یہ ہے کہ جرنل حذف کر کے نئے سرے سے شروع کریں۔', en: 'The PIN cannot be recovered, because we never store it. The only option is to delete the journal and start again.' })}</p>
              <button onClick={() => { deleteJournal(); setEntries([]); setForgot(false); setView('list'); }} className="bg-red-500 text-white rounded-xl px-4 py-2 font-bold">{tr({ ps: 'ډایري پاکه کړئ', ur: 'جرنل حذف کریں', en: 'Delete journal' })}</button>
            </div>
          )}
        </div>
      )}

      {view === 'list' && (
        <>
          <p className="text-gray-600 mb-4 leading-relaxed">{tr({ ps: 'دلته هر څه ولیکئ چې په زړه کې مو دي. دا یوازې ستاسو په ټیلیفون کې پاتې کیږي او چېرته نه لېږل کیږي.', ur: 'یہاں جو دل میں ہے لکھیں۔ یہ صرف آپ کے فون پر رہتا ہے اور کہیں نہیں بھیجا جاتا۔', en: 'Write whatever is on your mind. It stays only on your phone and is never sent anywhere.' })}</p>
          <div className="flex flex-wrap gap-2 mb-4">
            <button data-testid="journal-new" onClick={startNew} className="bg-ocean-700 hover:bg-ocean-800 text-white rounded-full px-5 py-3 font-bold inline-flex items-center gap-2 shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]"><Icon name="pen" className="w-5 h-5" />{tr({ ps: 'نوې لیکنه', ur: 'نیا اندراج', en: 'New entry' })}</button>
            <button data-testid="journal-lock-menu" onClick={() => setShowLock(!showLock)} className="bg-white border border-[#e4e6dd] text-ocean-700 rounded-full px-5 py-3 font-bold inline-flex items-center gap-2"><Icon name="lock" className="w-5 h-5" />{k ? tr({ ps: 'قلف فعال دی', ur: 'لاک آن ہے', en: 'Lock is on' }) : tr({ ps: 'PIN قلف', ur: 'PIN لاک', en: 'PIN lock' })}</button>
          </div>

          {showLock && (
            <div className="glass-card rounded-2xl p-4 mb-4">
              {k && !changing ? (
                <>
                  <p className="text-gray-700 mb-2">{tr({ ps: 'ستاسو ډایري په PIN کوډ شوې ده.', ur: 'آپ کا جرنل PIN سے انکرپٹ ہے۔', en: 'Your journal is encrypted with your PIN.' })}</p>
                  <div className="flex flex-wrap gap-x-5 gap-y-1">
                    <button onClick={lockNow} data-testid="lock-now" className="text-ocean-700 font-semibold underline">{tr({ ps: 'همدا اوس قلف کړئ', ur: 'ابھی لاک کریں', en: 'Lock now' })}</button>
                    <button onClick={changePin} className="text-ocean-700 font-semibold underline">{tr({ ps: 'PIN بدل کړئ', ur: 'PIN تبدیل کریں', en: 'Change PIN' })}</button>
                    <button onClick={turnOffLock} className="text-red-600 font-semibold underline">{tr({ ps: 'قلف لرې کړئ', ur: 'لاک ہٹائیں', en: 'Remove lock' })}</button>
                  </div>
                </>
              ) : (
                <>
                  <p className="text-gray-700 mb-2">{changing
                    ? tr({ ps: 'نوی PIN ولیکئ (لږ تر لږه ۶ توري یا عددونه). تر هغه چې نوی PIN خوندي نه شي، ډایري په زاړه PIN کوډ پاتې کیږي.', ur: 'نیا PIN لکھیں (کم از کم ۶ ہندسے یا حروف)۔ جب تک نیا PIN محفوظ نہ ہو، جرنل پرانے PIN سے انکرپٹ رہتا ہے۔', en: 'Enter a new PIN (at least 6 digits or characters). The journal stays encrypted with the old PIN until the new one is saved.' })
                    : tr({ ps: 'لږ تر لږه ۶ عددي PIN وټاکئ (اوږد PIN ډېر خوندي دی). ډایري به کوډ شي. که PIN هېر شي، لیکنې نه شي لوستل کېدای.', ur: 'کم از کم ۶ ہندسوں کا PIN چنیں (لمبا PIN زیادہ محفوظ ہے)۔ جرنل انکرپٹ ہو جائے گا۔ PIN بھولنے پر اندراجات پڑھے نہیں جا سکیں گے۔', en: 'Choose a PIN of at least 6 digits (longer is safer). Your journal will be encrypted. If you forget the PIN, the entries cannot be read.' })}</p>
                  <div className="flex gap-2">
                    <input data-testid="journal-new-pin" type="password" inputMode="numeric" autoComplete="new-password" value={newPin} onChange={(e) => setNewPin(e.target.value)} dir="ltr" aria-label={tr({ ps: 'PIN کوډ', ur: 'PIN کوڈ', en: 'PIN' })} className="flex-1 rounded-xl border border-[#e4e6dd] px-3 py-2" />
                    <button data-testid="journal-lock-on" onClick={turnOnLock} disabled={busy || newPin.length < MIN_PIN_LENGTH} className={`rounded-full px-4 py-2 font-bold text-white ${busy || newPin.length < MIN_PIN_LENGTH ? 'bg-gray-400' : 'bg-ocean-700'} shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]`}>{busy ? tr({ ps: 'لږ صبر...', ur: 'ذرا انتظار...', en: 'Please wait...' }) : changing ? tr({ ps: 'نوی PIN خوندي کړئ', ur: 'نیا PIN محفوظ کریں', en: 'Save new PIN' }) : tr({ ps: 'فعال کړئ', ur: 'آن کریں', en: 'Turn on' })}</button>
                    {changing && <button onClick={() => { setChanging(false); setNewPin(''); }} className="rounded-full px-4 py-2 font-bold bg-white border border-[#e4e6dd] text-ocean-700">{tr({ ps: 'لغوه', ur: 'منسوخ', en: 'Cancel' })}</button>}
                  </div>
                </>
              )}
            </div>
          )}

          {entries.length > 0 && (
            <input type="search" aria-label={tr({ ps: 'لټون', ur: 'تلاش', en: 'Search' })} value={q} onChange={(e) => setQ(e.target.value)} placeholder={tr({ ps: 'لټون...', ur: 'تلاش کریں...', en: 'Search your entries...' })}
              className="w-full rounded-2xl border border-[#e4e6dd] bg-white px-4 py-3 mb-4" dir={dir} />
          )}

          {entries.length === 0 && <p className="text-gray-500">{tr({ ps: 'لا هیڅ لیکنه نشته.', ur: 'ابھی کوئی اندراج نہیں۔', en: 'No entries yet.' })}</p>}

          <div className="space-y-2">
            {filtered.map((e) => (
              <article key={e.id} data-testid="journal-entry" className="glass-card rounded-2xl p-4">
                <div className="flex items-start gap-3">
                  {e.mood && <MoodFace score={e.mood} className="w-8 h-8 flex-shrink-0" />}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-800">{e.title || fmt(e.created)}</h3>
                    <p className="text-xs text-gray-500">{fmt(e.created)}</p>
                    <p className="text-gray-700 mt-1 whitespace-pre-line line-clamp-3">{e.body}</p>
                  </div>
                </div>
                <div className="flex gap-3 mt-2 text-sm">
                  <button data-testid="journal-edit" onClick={() => { setDraft(e); setView('edit'); }} className="text-calm-600 font-semibold">{tr({ ps: 'سمول', ur: 'ترمیم', en: 'Edit' })}</button>
                  {confirmDel === e.id ? (
                    <>
                      <button data-testid="journal-delete-yes" onClick={() => remove(e.id)} className="text-red-600 font-bold">{tr({ ps: 'هو، پاک یې کړئ', ur: 'ہاں، حذف کریں', en: 'Yes, delete' })}</button>
                      <button onClick={() => setConfirmDel(null)} className="text-gray-500">{tr({ ps: 'نه', ur: 'نہیں', en: 'Cancel' })}</button>
                    </>
                  ) : (
                    <button data-testid="journal-delete" onClick={() => setConfirmDel(e.id)} className="text-red-600">{tr({ ps: 'پاکول', ur: 'حذف', en: 'Delete' })}</button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </>
      )}

      {view === 'edit' && draft && (
        <div className="glass-card rounded-3xl p-5">
          <input aria-label={tr({ ps: 'سرلیک', ur: 'عنوان', en: 'Title' })} value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} dir={dir}
            placeholder={tr({ ps: 'سرلیک (اختیاري)', ur: 'عنوان (اختیاری)', en: 'Title (optional)' })}
            className="w-full rounded-2xl border border-[#e4e6dd] px-4 py-3 mb-3 font-bold" />
          <textarea data-testid="journal-body" aria-label={tr({ ps: 'لیکنه', ur: 'تحریر', en: 'Entry' })} value={draft.body} onChange={(e) => setDraft({ ...draft, body: e.target.value })} rows={10} dir={dir} autoFocus
            placeholder={tr({ ps: 'څه درباندې تېرېږي؟', ur: 'آپ کے ساتھ کیا ہو رہا ہے؟', en: 'What is on your mind?' })}
            className="w-full rounded-2xl border border-[#e4e6dd] bg-lavender-50 p-4 mb-3 leading-relaxed focus:outline-none focus:ring-2 focus:ring-calm-400" />
          <p className="text-sm text-gray-600 mb-2">{tr({ ps: 'مزاج (اختیاري)', ur: 'موڈ (اختیاری)', en: 'Mood (optional)' })}</p>
          <div className="flex gap-2 mb-4">
            {[5, 4, 3, 2, 1].map((s) => (
              <button key={s} onClick={() => setDraft({ ...draft, mood: draft.mood === s ? undefined : s })} aria-pressed={draft.mood === s} aria-label={tr(MOOD_LABELS[s])}
                className={`rounded-full p-1 border-2 min-h-0 ${draft.mood === s ? 'border-calm-500' : 'border-transparent'}`}><MoodFace score={s} className="w-9 h-9" /></button>
            ))}
          </div>
          <div className="flex gap-2">
            <button data-testid="journal-save" onClick={saveDraft} disabled={!draft.body.trim()} className={`rounded-full px-6 py-3 font-bold text-white ${draft.body.trim() ? 'bg-ocean-700 hover:bg-ocean-800' : 'bg-gray-300'} shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]`}>{tr({ ps: 'خوندي کړئ', ur: 'محفوظ کریں', en: 'Save' })}</button>
            <button onClick={() => { setDraft(null); setView('list'); }} className="rounded-full px-6 py-3 font-bold bg-white border border-[#e4e6dd] text-ocean-700">{tr({ ps: 'لغوه', ur: 'منسوخ', en: 'Cancel' })}</button>
          </div>
        </div>
      )}

      <p className="text-xs text-gray-500 mt-6 leading-relaxed">
        {tr({
          ps: 'ستاسو لیکنې هېڅکله زموږ سرور یا کوم AI خدمت ته نه لېږل کیږي. که ټیلیفون له نورو سره شریک وي، د PIN قلف وکاروئ.',
          ur: 'آپ کی تحریریں کبھی ہمارے سرور یا کسی AI سروس کو نہیں بھیجی جاتیں۔ اگر فون دوسروں کے ساتھ شیئر ہے تو PIN لاک استعمال کریں۔',
          en: 'Your writing is never sent to our server or to any AI service. If you share your phone, use the PIN lock.',
        })}{' '}
        {tr({
          ps: 'د PIN قلف ستاسو لیکنې په AES-GCM کوډ کوي، خو لنډ PIN د هغه چا لخوا اټکل کېدای شي چې ستاسو ټیلیفون او تخنیکي مهارت ولري. اوږد PIN ډېر خوندي دی. کله چې ډایري خلاصه وي، څوک چې ټیلیفون لري هغه یې لوستلی شي، نو وروسته «همدا اوس قلف کړئ» ووهئ. که ایپ دوه دقیقې شاته پاتې شي، ډایري پخپله قلف کیږي.',
          ur: 'PIN لاک آپ کی تحریروں کو AES-GCM سے انکرپٹ کرتا ہے، لیکن مختصر PIN کوئی تکنیکی مہارت رکھنے والا شخص آپ کے فون سے اندازہ لگا سکتا ہے۔ لمبا PIN زیادہ محفوظ ہے۔ جب جرنل کھلا ہو تو فون رکھنے والا اسے پڑھ سکتا ہے، اس لیے بعد میں «ابھی لاک کریں» دبائیں۔ ایپ دو منٹ پس منظر میں رہے تو جرنل خود لاک ہو جاتا ہے۔',
          en: 'The PIN lock encrypts your entries with AES-GCM, but a short PIN could be guessed by someone with your phone and technical skill. A longer PIN is safer. While the journal is open, anyone holding the phone can read it, so tap “Lock now” when you finish. It also locks by itself after two minutes in the background.',
        })}
      </p>
    </div>
  );
}
