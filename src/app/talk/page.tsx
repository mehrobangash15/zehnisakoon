'use client';
import HubPage from '@/components/HubPage';

export default function TalkHub() {
  return (
    <HubPage
      title={{ ps: 'موږ ستاسو سره یو', ur: 'ہم آپ کے ساتھ ہیں', en: 'We Are With You' }}
      intro={{
        ps: 'خپل زړه سپک کړئ. خپلو احساساتو ته لیکل، یا له یو چا سره خبرې کول مرسته کوي.',
        ur: 'دل کا بوجھ ہلکا کریں۔ اپنے احساسات لکھنا، یا کسی سے بات کرنا مدد کرتا ہے۔',
        en: 'Lighten the load. Writing your feelings down, or talking to someone, can help.',
      }}
      items={[
        { href: '/journal', icon: 'pen', title: { ps: 'شخصي ډایري', ur: 'ذاتی جرنل', en: 'Private journal' }, desc: { ps: 'یوازې ستاسو په ټیلیفون کې، د PIN قلف سره', ur: 'صرف آپ کے فون پر، PIN لاک کے ساتھ', en: 'Only on your phone, with an optional PIN lock' } },
        { href: '/talk/listener', icon: 'headphones', title: { ps: 'روزل شوی اورېدونکی', ur: 'تربیت یافتہ سننے والا', en: 'Trained listener' }, desc: { ps: 'لا فعال نه دی', ur: 'ابھی فعال نہیں', en: 'Not active yet' }, badge: { ps: 'ژر', ur: 'جلد', en: 'Soon' } },
        { href: '/professional', icon: 'user', title: { ps: 'مسلکي مرسته', ur: 'پیشہ ورانہ مدد', en: 'Professional help' }, desc: { ps: 'ژر راځي. علاقه ثبت کړئ، او تر هغه وخته مرسته چېرته ومومئ', ur: 'جلد آ رہا ہے۔ دلچسپی درج کریں، اور تب تک مدد کہاں ملے', en: 'Coming soon. Register your interest, and where to get help meanwhile' } },
        { href: '/crisis', icon: 'phone', tone: 'emergency', title: { ps: 'اوس مرسته', ur: 'ابھی مدد', en: 'Help right now' }, desc: { ps: 'تصدیق شوي شمېرې', ur: 'تصدیق شدہ نمبر', en: 'Checked helpline numbers' } },
      ]}
    />
  );
}
