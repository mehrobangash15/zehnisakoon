'use client';
import HubPage from '@/components/HubPage';
import { HUBS, SECTIONS } from '@/data/sections';

const s = SECTIONS.find((x) => x.id === 'games')!;
export default function GamesHub() {
  return (
    <HubPage
      title={s.title}
      intro={{
        ps: 'آرامې، وړیا لوبې. هېڅ ساعت، فشار یا سیالي نشته. بې انټرنېټه هم کار کوي.',
        ur: 'پرسکون، مفت گیمز۔ کوئی گھڑی، دباؤ یا مقابلہ نہیں۔ بغیر انٹرنیٹ بھی چلتی ہیں۔',
        en: 'Calm, free games. No clocks, no pressure, no competition. They work offline too.',
      }}
      items={HUBS.games}
      icon={s.icon}
      note={{
        ps: 'دا لوبې د آرامۍ، بوختیا او پاملرنې تمرین لپاره دي. دا طبي درملنه نه ده.',
        ur: 'یہ گیمز سکون، دلچسپی اور توجہ کی مشق کے لیے ہیں۔ یہ طبی علاج نہیں ہیں۔',
        en: 'These games support relaxation, engagement and attention practice. They are not medical treatment.',
      }}
    />
  );
}
