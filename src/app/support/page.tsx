'use client';
import HubPage from '@/components/HubPage';
import { HUBS, SECTIONS } from '@/data/sections';

const s = SECTIONS.find((x) => x.id === 'support')!;
export default function SupportHub() {
  return (
    <HubPage
      title={s.title}
      intro={{
        ps: 'موږ ستاسو سره یو. دلته کولی شئ خپل حال وګورئ او د مرستې لارې ومومئ.',
        ur: 'ہم آپ کے ساتھ ہیں۔ یہاں آپ اپنا حال جان سکتے ہیں اور مدد کے راستے تلاش کر سکتے ہیں۔',
        en: 'We are with you. Here you can check in with yourself and find ways to get help.',
      }}
      items={HUBS.support}
      icon={s.icon}
    />
  );
}
