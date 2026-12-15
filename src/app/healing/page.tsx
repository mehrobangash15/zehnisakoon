'use client';
import HubPage from '@/components/HubPage';
import { HUBS, SECTIONS } from '@/data/sections';

const s = SECTIONS.find((x) => x.id === 'healing')!;
export default function HealingHub() {
  return (
    <HubPage
      title={s.title}
      intro={{
        ps: 'رغېدل وخت نیسي. دلته په خپل وخت خپل احساسات ولیکئ او غم وپېژنئ.',
        ur: 'شفا میں وقت لگتا ہے۔ یہاں اپنے وقت پر اپنے احساسات لکھیں اور غم کو سمجھیں۔',
        en: 'Healing takes time. Here you can write your feelings and understand grief, at your own pace.',
      }}
      items={HUBS.healing}
      icon={s.icon}
    />
  );
}
