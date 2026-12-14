'use client';
import HubPage from '@/components/HubPage';
import { HUBS, SECTIONS } from '@/data/sections';

const s = SECTIONS.find((x) => x.id === 'support')!;
export default function SupportHub() {
  return (
    <HubPage
      title={s.title}
      intro={{
        ps: 'تاسو یوازې نه یاست. دلته کولی شئ خپل حال وګورئ او د مرستې لارې ومومئ.',
        ur: 'آپ اکیلے نہیں ہیں۔ یہاں آپ اپنا حال جان سکتے ہیں اور مدد کے راستے تلاش کر سکتے ہیں۔',
        en: 'You are not alone. Here you can check in with yourself and find ways to get help.',
      }}
      items={HUBS.support}
    />
  );
}
