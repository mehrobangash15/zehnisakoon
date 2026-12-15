import type { L } from '@/lib/LanguageContext';

export type ArticleCategory =
  | 'women' | 'youth' | 'kp'
  | 'anxiety' | 'depression' | 'stress' | 'grief' | 'trauma' | 'sleep' | 'emotional'
  | 'family' | 'parenting' | 'substance' | 'seek-help';

export type Ref = { label: string; url: string };

export type Article = {
  id: string;
  cat: ArticleCategory;
  title: L;
  /** Simple explanation */
  summary: L;
  /** Practical recommendations, one per line starting with "• " */
  tips: L;
  /** When to seek professional support (falls back to a general message) */
  help?: L;
  refs?: Ref[];
  /** Date first written (ISO) */
  date: string;
  /** Date of the last content change (ISO), if changed since it was written */
  updated?: string;
  /** True only after a qualified clinician has reviewed it */
  clinicallyReviewed: boolean;
  /** Optional recorded audio per language (URL under /audio). None recorded yet. */
  audio?: Partial<Record<'ps' | 'ur' | 'en', string>>;
};

export const GENERAL_HELP: L = {
  ps: 'که دا احساسات له دوو اونیو زیات دوام وکړي، ورځنی ژوند مو خراب کړي، یا د ځان د زیان فکرونه درته راشي، له ډاکټر یا رواني ماهر سره خبرې وکړئ. په بیړني حالت کې ۱۱۲۲ ته زنګ ووهئ.',
  ur: 'اگر یہ احساسات دو ہفتوں سے زیادہ رہیں، روزمرہ زندگی متاثر ہو، یا خود کو نقصان پہنچانے کے خیالات آئیں تو ڈاکٹر یا ماہرِ نفسیات سے بات کریں۔ ہنگامی حالت میں ۱۱۲۲ پر کال کریں۔',
  en: 'If these feelings last more than two weeks, get in the way of daily life, or you have thoughts of harming yourself, talk to a doctor or psychologist. In an emergency, call 1122.',
};

export const WHO = {
  depression: { label: 'WHO: Depressive disorder', url: 'https://www.who.int/news-room/fact-sheets/detail/depression' },
  anxiety: { label: 'WHO: Anxiety disorders', url: 'https://www.who.int/news-room/fact-sheets/detail/anxiety-disorders' },
  adolescents: { label: 'WHO: Mental health of adolescents', url: 'https://www.who.int/news-room/fact-sheets/detail/mental-health-of-adolescents' },
  vaw: { label: 'WHO: Violence against women', url: 'https://www.who.int/news-room/fact-sheets/detail/violence-against-women' },
  maternal: { label: 'WHO: Maternal mental health', url: 'https://www.who.int/teams/mental-health-and-substance-use/promotion-prevention/maternal-mental-health' },
  menopause: { label: 'WHO: Menopause', url: 'https://www.who.int/news-room/fact-sheets/detail/menopause' },
  suicide: { label: 'WHO: Suicide', url: 'https://www.who.int/news-room/fact-sheets/detail/suicide' },
  emergencies: { label: 'WHO: Mental health in emergencies', url: 'https://www.who.int/news-room/fact-sheets/detail/mental-health-in-emergencies' },
  stress: { label: 'WHO: Stress', url: 'https://www.who.int/news-room/questions-and-answers/item/stress' },
  disorders: { label: 'WHO: Mental disorders', url: 'https://www.who.int/news-room/fact-sheets/detail/mental-disorders' },
  thinkingHealthy: { label: 'Rahman et al., Lancet 2008 (Thinking Healthy)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2603063' },
  pmplus: { label: 'WHO: Problem Management Plus', url: 'https://www.who.int/publications/i/item/problem-management-plus-(-pm-)-individual-psychological-help-for-adults-impaired-by-distress-in-communities-exposed-to-adversity' },
  selfHelp: { label: 'WHO: Doing What Matters in Times of Stress', url: 'https://www.who.int/publications/i/item/9789240003927' },
};
