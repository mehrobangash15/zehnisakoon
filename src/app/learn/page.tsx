'use client';
import HubPage from '@/components/HubPage';
import { HUBS, SECTIONS } from '@/data/sections';

const s = SECTIONS.find((x) => x.id === 'learn')!;
export default function LearnHub() {
  return (
    <HubPage
      title={s.title}
      intro={{
        ps: 'د ذهني روغتیا په اړه ساده او باوري معلومات. دا معلومات د ډاکټر ځای نه نیسي.',
        ur: 'ذہنی صحت کے بارے میں آسان اور قابلِ اعتماد معلومات۔ یہ ڈاکٹر کا متبادل نہیں۔',
        en: 'Simple, reliable information about mental health. It does not replace a doctor.',
      }}
      items={HUBS.learn}
      icon={s.icon}
      note={{
        ps: 'دا مطالب لا تر اوسه د مسلکي ماهر له خوا نه دي کتل شوي. کتنه یې روانه ده.',
        ur: 'یہ مواد ابھی کسی ماہرِ نفسیات سے جانچا نہیں گیا۔ جانچ جاری ہے۔',
        en: 'This content has not yet been reviewed by a qualified clinician. Review is in progress.',
      }}
    />
  );
}
