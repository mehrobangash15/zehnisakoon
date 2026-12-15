'use client';

import { useState } from 'react';
import { useLanguage, L } from '@/lib/LanguageContext';
import PageHeader from '@/components/PageHeader';
import HelplineCard from '@/components/HelplineCard';
import Icon from '@/components/Icon';
import { HELPLINES, Helpline } from '@/data/helplines';

type Guide = { id: string; icon: string; title: L; body: L };

const GUIDES: Guide[] = [
  {
    id: 'suicidal', icon: 'heart',
    title: { ps: 'که د ځان وژنې یا ځان ته د زیان فکرونه لرئ', ur: 'اگر آپ کو خودکشی یا خود کو نقصان پہنچانے کے خیالات آ رہے ہیں', en: 'If you are having thoughts of suicide or self-harm' },
    body: {
      ps: '• همدا اوس یو باوري کس ته ووایاست او ترې وغواړئ چې له تاسو سره پاتې شي.\n• له هغو شیانو لرې شئ چې ځان ته پرې زیان رسولی شئ.\n• ۱۱۲۲ ته زنګ ووهئ یا د نږدې روغتون بیړنۍ څانګې ته لاړ شئ.\n• د روزن مشورې لاین ته زنګ ووهئ.\n• دا احساسات کمېدای شي. مرسته اغېز لري، او تاسو د مرستې مستحق یاست.\nدا ایپ، لوبې یا د ساه تمرینونه د بیړنۍ مرستې ځای نه نیسي.',
      ur: '• ابھی کسی قابلِ اعتماد شخص کو بتائیں اور ان سے کہیں کہ آپ کے ساتھ رہیں۔\n• ان چیزوں سے دور ہو جائیں جن سے آپ خود کو نقصان پہنچا سکتے ہیں۔\n• ۱۱۲۲ پر کال کریں یا قریبی ہسپتال کی ایمرجنسی میں جائیں۔\n• روزن ہیلپ لائن پر کال کریں۔\n• یہ احساسات کم ہو سکتے ہیں۔ مدد کارآمد ہوتی ہے، اور آپ مدد کے حقدار ہیں۔\nیہ ایپ، گیمز یا سانس کی مشقیں ہنگامی مدد کا متبادل نہیں ہیں۔',
      en: '• Tell someone you trust right now, and ask them to stay with you.\n• Move away from anything you could use to hurt yourself.\n• Call 1122 or go to the emergency department of the nearest hospital.\n• Call the Rozan Counseling Helpline.\n• These feelings can ease. Help works, and you deserve help.\nThis app, its games and breathing exercises are not a replacement for urgent help.',
    },
  },
  {
    id: 'someone', icon: 'support',
    title: { ps: 'که د بل چا په اړه اندېښمن یاست', ur: 'اگر آپ کسی اور کے بارے میں فکرمند ہیں', en: 'If you are worried about someone else' },
    body: {
      ps: '• په آرامۍ ترې وپوښتئ: "ته څنګه یې؟ ایا د ځان د زیان فکر کوې؟" پوښتنه کول خطر نه زیاتوي.\n• پرته له قضاوت څخه یې واورئ.\n• که په خطر کې وي، یوازې یې مه پرېږدئ او ۱۱۲۲ ته زنګ ووهئ.\n• له خطرناکو شیانو یې لرې کړئ.\n• مرسته یې وکړئ چې له ډاکټر یا مرستې لاین سره اړیکه ونیسي.\n• د ځان پام هم وساتئ.',
      ur: '• نرمی سے پوچھیں: "آپ کیسے ہیں؟ کیا آپ خود کو نقصان پہنچانے کا سوچ رہے ہیں؟" پوچھنے سے خطرہ نہیں بڑھتا۔\n• بغیر فیصلہ کیے سنیں۔\n• اگر وہ خطرے میں ہوں تو اکیلا نہ چھوڑیں اور ۱۱۲۲ پر کال کریں۔\n• خطرناک چیزیں ان سے دور کریں۔\n• ڈاکٹر یا ہیلپ لائن سے رابطہ کرنے میں مدد کریں۔\n• اپنا بھی خیال رکھیں۔',
      en: '• Ask gently: "How are you? Are you thinking of hurting yourself?" Asking does not increase the risk.\n• Listen without judging.\n• If they are in danger, do not leave them alone, and call 1122.\n• Remove dangerous items if you safely can.\n• Help them contact a doctor or helpline.\n• Look after yourself too.',
    },
  },
  {
    id: 'hospital', icon: 'map',
    title: { ps: 'روغتون ته تلل', ur: 'ہسپتال جانا', en: 'Going to a hospital' },
    body: {
      ps: 'د هرې ولسوالۍ مرکزي روغتون (DHQ) او لوی تدریسي روغتونونه بیړنۍ څانګې لري. هلته ووایاست چې "زه په ذهني لحاظ په خطر کې یم" یا "زما د ځان د زیان فکرونه دي". که کولی شئ، یو باوري کس له ځان سره بوځئ.',
      ur: 'ہر ضلع کے ڈی ایچ کیو ہسپتال اور بڑے تدریسی ہسپتالوں میں ایمرجنسی ہوتی ہے۔ وہاں بتائیں کہ "میں ذہنی طور پر خطرے میں ہوں" یا "مجھے خود کو نقصان پہنچانے کے خیالات آ رہے ہیں"۔ ہو سکے تو کسی قابلِ اعتماد شخص کو ساتھ لے جائیں۔',
      en: 'District headquarters (DHQ) hospitals and large teaching hospitals have emergency departments. Tell them "I am not safe" or "I am having thoughts of hurting myself". If you can, take someone you trust with you.',
    },
  },
  {
    id: 'young', icon: 'shield',
    title: { ps: 'که له ۱۸ کالو کم عمر لرئ', ur: 'اگر آپ کی عمر ۱۸ سال سے کم ہے', en: 'If you are under 18' },
    body: {
      ps: 'مور، پلار، ښوونکي یا بل باوري لوی ته ووایاست. که څوک تاسو ته زیان رسوي، ۱۱۲۱ ته زنګ ووهئ. په بیړني حالت کې ۱۱۲۲ ته زنګ ووهئ.',
      ur: 'والدین، استاد یا کسی قابلِ اعتماد بڑے کو بتائیں۔ اگر کوئی آپ کو نقصان پہنچا رہا ہے تو ۱۱۲۱ پر کال کریں۔ ہنگامی حالت میں ۱۱۲۲ پر کال کریں۔',
      en: 'Tell a parent, teacher or another adult you trust. If someone is hurting you, call 1121. In an emergency, call 1122.',
    },
  },
  {
    id: 'privacy', icon: 'lock',
    title: { ps: 'د محرمیت په اړه', ur: 'رازداری کے بارے میں', en: 'About confidentiality' },
    body: {
      ps: 'مرستې لاینونه عموماً ستاسو خبرې پټې ساتي، خو که ستاسو یا د بل چا ژوند په خطر کې وي، کېدای شي بیړني خدمتونه خبر کړي. ذهني سکون ستاسو زنګونه نه ثبتوي.',
      ur: 'ہیلپ لائنز عموماً آپ کی بات راز میں رکھتی ہیں، لیکن اگر آپ کی یا کسی اور کی جان خطرے میں ہو تو وہ ہنگامی سروسز کو شامل کر سکتی ہیں۔ ذہنی سکون آپ کی کالز ریکارڈ نہیں کرتا۔',
      en: 'Helplines usually keep what you say private, but if your life or someone else’s is in danger they may involve emergency services. ZehniSakoon does not record your calls.',
    },
  },
];

const GROUP_TITLES: Record<Helpline['group'], L> = {
  emergency: { ps: 'همدا اوس په خطر کې یاست؟', ur: 'کیا آپ ابھی خطرے میں ہیں؟', en: 'In danger right now?' },
  talk: { ps: 'له چا سره خبرې وکړئ', ur: 'کسی سے بات کریں', en: 'Talk to someone' },
  women: { ps: 'د ښځو لپاره', ur: 'خواتین کے لیے', en: 'For women' },
  children: { ps: 'د ماشومانو لپاره', ur: 'بچوں کے لیے', en: 'For children' },
  info: { ps: 'د روغتیا معلومات', ur: 'صحت کی معلومات', en: 'Health information' },
};

const TRUSTED_MESSAGE: L = {
  ps: 'زه ښه نه یم او یوازې نه غواړم پاتې شم. کولی شې اوس راسره خبرې وکړې؟',
  ur: 'میں ٹھیک محسوس نہیں کر رہا/رہی اور اکیلا نہیں رہنا چاہتا/چاہتی۔ کیا آپ ابھی مجھ سے بات کر سکتے ہیں؟',
  en: 'I am not feeling okay and I do not want to be alone. Can you talk with me now?',
};

export default function CrisisPage() {
  const { tr, dir } = useLanguage();
  const [copied, setCopied] = useState(false);
  const groups: Helpline['group'][] = ['emergency', 'talk', 'women', 'children', 'info'];

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(tr(TRUSTED_MESSAGE));
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch { /* clipboard blocked; the SMS button still works */ }
  }

  return (
    <div className="max-w-3xl mx-auto px-5 py-6" dir={dir}>
      <PageHeader titleKey="menuCrisis" />

      <div className="rounded-3xl bg-red-50 border border-red-100 p-5 mb-6">
        <h2 className="text-xl font-bold text-red-600 mb-1">
          {tr({ ps: 'موږ ستاسو سره یو', ur: 'ہم آپ کے ساتھ ہیں', en: 'We are with you' })}
        </h2>
        <p className="text-red-700 leading-relaxed">
          {tr({
            ps: 'که ستاسو یا د بل چا ژوند همدا اوس په خطر کې وي، ۱۱۲۲ ته زنګ ووهئ یا نږدې روغتون ته لاړ شئ.',
            ur: 'اگر آپ کی یا کسی اور کی جان ابھی خطرے میں ہے تو ۱۱۲۲ پر کال کریں یا قریبی ہسپتال جائیں۔',
            en: 'If your life or someone else’s is in danger right now, call 1122 or go to the nearest hospital.',
          })}
        </p>
        <a href="tel:1122" className="mt-3 inline-flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white rounded-2xl px-6 py-3 text-lg font-bold">
          <Icon name="phone" className="w-5 h-5" />
          {tr({ ps: '۱۱۲۲ ته زنګ', ur: '۱۱۲۲ پر کال', en: 'Call 1122' })}
        </a>
      </div>

      {groups.map((g) => (
        <section key={g} className="mb-6">
          <h2 className="text-lg font-bold text-ocean-700 mb-2">{tr(GROUP_TITLES[g])}</h2>
          <div className="space-y-2">
            {HELPLINES.filter((h) => h.group === g).map((h) => <HelplineCard key={h.id} h={h} />)}
          </div>
        </section>
      ))}

      {/* Reach a trusted person */}
      <section className="glass-card rounded-3xl p-5 mb-6">
        <h2 className="text-lg font-bold text-ocean-700 mb-1">
          {tr({ ps: 'یو باوري کس ته پیغام ولېږئ', ur: 'کسی قابلِ اعتماد شخص کو پیغام بھیجیں', en: 'Message someone you trust' })}
        </h2>
        <p className="text-sm text-gray-600 mb-3">
          {tr({ ps: 'که خبرې کول ګران وي، دا پیغام ولېږئ:', ur: 'اگر بات کرنا مشکل ہو تو یہ پیغام بھیجیں:', en: 'If it is hard to say, send this message:' })}
        </p>
        <blockquote className="rounded-2xl bg-lavender-50 border border-[#e4e6dd] p-4 text-gray-700 mb-3">{tr(TRUSTED_MESSAGE)}</blockquote>
        <div className="flex flex-wrap gap-2">
          <a href={`sms:?body=${encodeURIComponent(tr(TRUSTED_MESSAGE))}`} className="inline-flex items-center gap-2 bg-ocean-700 hover:bg-ocean-800 text-white rounded-full px-5 py-2.5 font-bold shadow-[0_10px_24px_-12px_rgba(36,92,72,.7)]">
            <Icon name="mail" className="w-5 h-5" />
            {tr({ ps: 'SMS ولېږئ', ur: 'SMS بھیجیں', en: 'Send as SMS' })}
          </a>
          <a href={`https://wa.me/?text=${encodeURIComponent(tr(TRUSTED_MESSAGE))}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-white border border-[#e4e6dd] text-ocean-700 rounded-full px-5 py-2.5 font-bold">
            {tr({ ps: 'په واټساپ ولېږئ', ur: 'واٹس ایپ پر بھیجیں', en: 'Send on WhatsApp' })}
          </a>
          <button onClick={copyMessage} className="inline-flex items-center gap-2 bg-white border border-[#e4e6dd] text-ocean-700 rounded-full px-5 py-2.5 font-bold">
            {copied ? tr({ ps: 'کاپي شو', ur: 'کاپی ہو گیا', en: 'Copied' }) : tr({ ps: 'کاپي', ur: 'کاپی', en: 'Copy' })}
          </button>
        </div>
      </section>

      {/* Guidance */}
      <section className="space-y-2 mb-6">
        {GUIDES.map((g, i) => (
          <details key={g.id} className="glass-card rounded-2xl p-4 group" open={i === 0}>
            <summary className="cursor-pointer list-none flex items-center gap-3 font-bold text-ocean-700 min-h-[44px]">
              <Icon name={g.icon} className="w-5 h-5 flex-shrink-0 text-calm-600" />
              <span className="flex-1">{tr(g.title)}</span>
              <span aria-hidden="true" className="transition-transform group-open:rotate-180">⌄</span>
            </summary>
            <p className="mt-3 text-gray-700 leading-relaxed whitespace-pre-line">{tr(g.body)}</p>
          </details>
        ))}
      </section>

      <p className="text-xs text-gray-500 leading-relaxed">
        {tr({
          ps: 'هر کارت ښيي چې شمېره له کومې سرچینې او کله تصدیق شوې. وختونه او شتون بدلېدای شي. ۱۱۶۶ د روغتیا معلوماتو لاین دی، د بحران لاین نه دی. که یوه شمېره کار نه کوي، ۱۱۲۲ ته زنګ ووهئ. دا پاڼه نوم لیکنې ته اړتیا نه لري او آفلاین هم کار کوي.',
          ur: 'ہر کارڈ بتاتا ہے کہ نمبر کس ذریعے سے اور کب تصدیق ہوا۔ اوقات اور دستیابی بدل سکتی ہے۔ ۱۱۶۶ صحت کی معلومات کی لائن ہے، بحران کی لائن نہیں۔ اگر کوئی نمبر کام نہ کرے تو ۱۱۲۲ پر کال کریں۔ اس صفحے کے لیے رجسٹریشن ضروری نہیں اور یہ آف لائن بھی کام کرتا ہے۔',
          en: 'Each card shows where and when its number was confirmed. Hours and availability can change. 1166 is a health information line, not a crisis line. If a number does not work, call 1122. This page needs no sign-up and also works offline.',
        })}
      </p>
    </div>
  );
}
