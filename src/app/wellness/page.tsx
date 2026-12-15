'use client';
import HubPage from '@/components/HubPage';
import { HUBS, SECTIONS } from '@/data/sections';

const s = SECTIONS.find((x) => x.id === 'wellness')!;
export default function WellnessHub() {
  return (
    <HubPage
      title={s.title}
      intro={{
        ps: 'هره ورځ د ځان لپاره یو څو دقیقې. کوچني ګامونه هم ګټه لري.',
        ur: 'ہر روز اپنے لیے چند منٹ۔ چھوٹے قدم بھی فائدہ دیتے ہیں۔',
        en: 'A few minutes for yourself each day. Small steps count.',
      }}
      items={HUBS.wellness}
      icon={s.icon}
    />
  );
}
