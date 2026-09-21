import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Heart,
  Pause,
  Play,
  Sparkles,
  TrendingDown,
  Users,
  Warehouse,
  Waves,
  Settings,
  Wifi,
  Zap,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

import { homeData } from '../../lib/mock/home';
import { useCatalog } from '@/hooks/useCatalog';
import { usePublicContent } from '@/hooks/usePublicContent';
import { useMediaUrl } from '@/hooks/useMediaUrl';
import { resolveMediaUrl } from '@/api/publicAxios';
import {
  pickTranslationStrict,
  indexHomeSections,
  pickCardItems,
  pickFaqItems,
  pickStringArray,
} from '@/lib/content';
import { useLanguage, type Language } from '@/context/LanguageContext';
import type { Product } from '@/types/product';
import type {
  AboutContentJson,
  CardsContentJson,
  FaqContentJson,
  HeroContentJson,
} from '@/types/content';

const defaultHeroButtons: Record<Language, { primary: string; secondary: string }> = {
  en: { primary: 'Browse Machine Solutions', secondary: 'More About SAAT Wash' },
  km: { primary: 'មើលដំណោះស្រាយម៉ាស៊ីន', secondary: 'ស្វែងយល់បន្ថែមអំពី SAAT Wash' },
};

// Khmer fallback for the Benefits cards — the "home-benefits" CMS section has
// no Khmer contentJson.items configured yet, so this covers the gap until an
// admin fills in the Khmer cards through the CMS Structured Content editor.
const defaultBenefitsByLanguage: Record<Language, { title: string; description: string }[]> = {
  en: homeData.benefits,
  km: [
    {
      title: 'ពីការគ្រប់គ្រងដោយដៃ ទៅជាស្វ័យប្រវត្តិកម្ម',
      description:
        'សូមលាឈប់ការតាមដានកាក់ កាលវិភាគ និងបញ្ហាម៉ាស៊ីនដោយដៃ — ទុកឱ្យបច្ចេកវិទ្យាឆ្លាតវៃជួយសម្រួល និងធ្វើឱ្យប្រតិបត្តិការបោកគក់ប្រចាំថ្ងៃរបស់អ្នកទៅជាស្វ័យប្រវត្តិ។',
    },
    {
      title: 'ពីការស្មានទៅជាការគ្រប់គ្រងតាមពេលវេលាជាក់ស្តែង',
      description:
        'តាមដានស្ថានភាពម៉ាស៊ីន ការប្រើប្រាស់ និងចំណូលពីចម្ងាយ ជំនួសឱ្យការពឹងផ្អែកលើការត្រួតពិនិត្យរបស់បុគ្គលិកនៅនឹងកន្លែង និងកំណត់ត្រាចាស់។',
    },
    {
      title: 'ពីម៉ាស៊ីនធម្មតា ទៅជាដំណោះស្រាយសម្រាប់អាជីវកម្ម',
      description:
        'ដំឡើងកម្រិតពីម៉ាស៊ីនបុរាណ ទៅជាប្រព័ន្ធឆ្លាតវៃដែលបានរចនាឡើងសម្រាប់ខ្នាត និងតម្រូវការរបស់សណ្ឋាគារ អាផាតមិន និងកន្លែងអាជីវកម្ម។',
    },
    {
      title: 'ពីទិន្នន័យមានកម្រិត ទៅជាការសម្រេចចិត្តឆ្លាតវៃ',
      description:
        'ប្រែក្លាយទិន្នន័យម៉ាស៊ីន និងការប្រើប្រាស់តាមពេលវេលាជាក់ស្តែង ទៅជាការយល់ដឹងដ៏មានតម្លៃ ដែលជួយអ្នកឱ្យយល់ពីប្រតិបត្តិការបោកគក់ និងធ្វើការសម្រេចចិត្តអាជីវកម្មកាន់តែប្រសើរ។',
    },
  ],
};

const benefitsHeadingByLanguage: Record<
  Language,
  { eyebrow: string; heading: string; description: string }
> = {
  en: {
    eyebrow: 'Benefits of SAAT Wash',
    heading: 'Designed to Make Laundry Smarter',
    description:
      'Our solutions help businesses and property owners improve efficiency, reliability, and the overall laundry experience.',
  },
  km: {
    eyebrow: 'អត្ថប្រយោជន៍របស់ SAAT Wash',
    heading: 'រចនាឡើងដើម្បីធ្វើឱ្យការបោកគក់កាន់តែឆ្លាតវៃ',
    description:
      'ដំណោះស្រាយរបស់យើងជួយអាជីវកម្ម និងម្ចាស់អចលនទ្រព្យ ឱ្យប្រសើរឡើងនូវប្រសិទ្ធភាព ភាពជឿជាក់ និងបទពិសោធន៍បោកគក់ទាំងមូល។',
  },
};

// All the "*ByLanguage" fallbacks below exist so a Khmer visitor never falls
// through to English mock content when the CMS section/translation for that
// part of the page is unavailable (outage, or simply not authored yet) —
// each mirrors homeData's shape for its 'en' entry and supplies a full
// Khmer equivalent for 'km', instead of homeData (English-only) being used
// as the universal fallback regardless of language.
const defaultHeroTextByLanguage: Record<Language, { title: string; description: string }> = {
  en: { title: homeData.hero.title, description: homeData.hero.description },
  km: {
    title: 'អនាម័យត្រឹមត្រូវ។\nសណ្តាប់ធ្នាប់ជាប្រព័ន្ធ។',
    description:
      'ផ្តល់អំណាចដល់ម្ចាស់អចលនទ្រព្យជាមួយដំណោះស្រាយបោកគក់ឆ្លាតវៃ និងការគ្រប់គ្រងអនាម័យកម្រិតវិជ្ជាជីវៈ។',
  },
};

const defaultServicesByLanguage: Record<Language, { title: string; description: string }[]> = {
  en: homeData.services,
  km: [
    {
      title: 'បោកគក់ឆ្លាតវៃសម្រាប់អាជីវកម្ម',
      description:
        'ដំណោះស្រាយឧបករណ៍ពេញលេញសម្រាប់សណ្ឋាគារ អាផាតមិន និងប្រតិបត្តិការបោកគក់ពាណិជ្ជកម្ម។',
    },
    {
      title: 'ការថែទាំឆ្លាតវៃសម្រាប់ផ្ទះ',
      description: 'ដំណោះស្រាយបោកគក់ទំនើប ដែលរចនាឡើងសម្រាប់ភាពងាយស្រួល និងអនាម័យកាន់តែប្រសើរ។',
    },
  ],
};

const defaultHowItWorksByLanguage: Record<
  Language,
  {
    eyebrow: string;
    heading: string;
    description: string;
    items: { title: string; description: string }[];
  }
> = {
  en: {
    eyebrow: 'How It Works',
    heading: 'A Simple Path to Smarter Laundry',
    description:
      'From understanding your needs to getting your equipment ready, SAAT Wash helps make the process simple.',
    items: homeData.howItWorks,
  },
  km: {
    eyebrow: 'របៀបដំណើរការ',
    heading: 'ផ្លូវសាមញ្ញឆ្ពោះទៅរកការបោកគក់ឆ្លាតវៃ',
    description:
      'ចាប់ពីការយល់ដឹងពីតម្រូវការរបស់អ្នក រហូតដល់ការរៀបចំឧបករណ៍ឱ្យរួចរាល់ SAAT Wash ជួយធ្វើឱ្យដំណើរការនេះមានភាពសាមញ្ញ។',
    items: [
      {
        title: 'ប្រាប់ពីតម្រូវការរបស់អ្នក',
        description: 'ប្រាប់យើងអំពីអចលនទ្រព្យ អាជីវកម្ម ឬតម្រូវការបោកគក់របស់អ្នក។',
      },
      {
        title: 'ជ្រើសរើសដំណោះស្រាយត្រឹមត្រូវ',
        description:
          'ក្រុមការងាររបស់យើងជួយអ្នកជ្រើសរើសដំណោះស្រាយបោកគក់ដ៏សមស្របសម្រាប់តម្រូវការរបស់អ្នក។',
      },
      {
        title: 'ការដំឡើងដោយអ្នកជំនាញ',
        description: 'ក្រុមអ្នកជំនាញរបស់យើងធ្វើការដំឡើង និងរៀបចំឧបករណ៍បោកគក់របស់អ្នក។',
      },
      {
        title: 'ចាប់ផ្តើមប្រើសេវាបោកគក់របស់អ្នក',
        description:
          'ចាប់ផ្តើមទទួលបទពិសោធន៍បោកគក់ដែលឆ្លាតវៃ មានប្រសិទ្ធភាព និងអាចទុកចិត្តបានជាងមុន។',
      },
    ],
  },
};

const defaultAboutByLanguage: Record<
  Language,
  {
    eyebrow: string;
    title: string;
    description: string;
    features: { title: string; description: string }[];
    ctaLabel: string;
  }
> = {
  en: {
    eyebrow: 'About SAAT Wash',
    title: homeData.about.title,
    description:
      'SAAT Wash provides smart laundry solutions for homes and businesses, combining IoT technology with reliable washing and drying services.',
    features: [
      {
        title: 'Health First',
        description: '99.9% cleaner washing with advanced technology.',
      },
      {
        title: 'Efficient Flow',
        description: 'Smarter cycles for efficient laundry operations.',
      },
      {
        title: 'IoT Connected',
        description: 'Monitor machines remotely in real time.',
      },
    ],
    ctaLabel: 'Learn More',
  },
  km: {
    eyebrow: 'អំពី SAAT Wash',
    title: 'អំពី SAAT Wash',
    description:
      'SAAT Wash ផ្តល់ដំណោះស្រាយបោកគក់ឆ្លាតវៃសម្រាប់ផ្ទះ និងអាជីវកម្ម ដោយភ្ជាប់បច្ចេកវិទ្យា IoT ជាមួយសេវាបោកគក់ និងស្ងួតដ៏ជឿជាក់។',
    features: [
      {
        title: 'សុខភាពជាមុន',
        description: 'សម្អាតកាន់តែស្អាត 99.9% ជាមួយបច្ចេកវិទ្យាទំនើប។',
      },
      {
        title: 'លំហូរមានប្រសិទ្ធភាព',
        description: 'វដ្តឆ្លាតវៃសម្រាប់ប្រតិបត្តិការបោកគក់ប្រកបដោយប្រសិទ្ធភាព។',
      },
      {
        title: 'ភ្ជាប់ជាមួយ IoT',
        description: 'តាមដានម៉ាស៊ីនពីចម្ងាយតាមពេលវេលាជាក់ស្តែង។',
      },
    ],
    ctaLabel: 'ស្វែងយល់បន្ថែម',
  },
};

const defaultFaqByLanguage: Record<
  Language,
  {
    eyebrow: string;
    heading: string;
    description: string;
    items: { question: string; answer: string }[];
  }
> = {
  en: {
    eyebrow: 'Frequently Asked Questions',
    heading: 'Everything You Need to Know',
    description:
      'Find answers to common questions about SAAT Wash services, machines, installation, and support.',
    items: homeData.faq,
  },
  km: {
    eyebrow: 'សំណួរដែលសួរញឹកញាប់',
    heading: 'អ្វីៗគ្រប់យ៉ាងដែលអ្នកគួរដឹង',
    description:
      'ស្វែងរកចម្លើយចំពោះសំណួរទូទៅអំពីសេវាកម្ម ម៉ាស៊ីន ការដំឡើង និងការគាំទ្ររបស់ SAAT Wash។',
    items: [
      {
        question: 'តើខ្ញុំអាចចាប់ផ្តើមប្រើសេវា SAAT Wash យ៉ាងដូចម្តេច?',
        answer: 'សូមទាក់ទងក្រុមការងាររបស់យើង ហើយយើងនឹងណែនាំដំណោះស្រាយល្អបំផុតជូនអ្នក។',
      },
      {
        question: 'តើអ្នកមានផ្តល់សេវាដំឡើងដែរឬទេ?',
        answer: 'បាទ/ចាស៎ ក្រុមអ្នកជំនាញរបស់យើងផ្តល់សេវាដំឡើង។',
      },
      {
        question: 'តើខ្ញុំប្រើប្រាស់ម៉ាស៊ីន SAAT Wash យ៉ាងដូចម្តេច?',
        answer: 'ក្រុមការងាររបស់យើងនឹងណែនាំអ្នកបន្ទាប់ពីការដំឡើងរួចរាល់។',
      },
      {
        question: 'តើខ្ញុំគួរធ្វើដូចម្តេចប្រសិនបើមានបញ្ហា?',
        answer: 'សូមទាក់ទងក្រុមគាំទ្ររបស់យើងគ្រប់ពេលវេលា។',
      },
    ],
  },
};

const defaultCtaByLanguage: Record<
  Language,
  { eyebrow: string; title: string; description: string; button: string }
> = {
  en: {
    eyebrow: 'Ready to get started?',
    title: homeData.cta.title,
    description: homeData.cta.description,
    button: homeData.cta.button2,
  },
  km: {
    eyebrow: 'ត្រៀមខ្លួនចាប់ផ្តើមហើយឬនៅ?',
    title: 'ត្រៀមខ្លួនធ្វើឱ្យលំហូរអនាម័យរបស់អ្នកទៅជាស្វ័យប្រវត្តិឬនៅ?',
    description:
      'ជួបប្រទះនឹងអនាគតនៃការបោកគក់ជាមួយ SAAT Wash។ មិនថាអ្នកត្រូវការដំណោះស្រាយបោកគក់ដែលអាចទុកចិត្តបានសម្រាប់ផ្ទះ ឬអាជីវកម្មរបស់អ្នកនោះទេ បច្ចេកវិទ្យាឆ្លាតវៃរបស់យើងផ្តល់នូវការប្រតិបត្តិការប្រកបដោយប្រសិទ្ធភាព ការសម្អាតដែលអាចទុកចិត្តបាន និងវិធីសាមញ្ញជាងមុនដើម្បីគ្រប់គ្រងគ្រប់វដ្តបោកគក់។',
    button: 'ទាក់ទងផ្នែកលក់',
  },
};

// Service cards' bullet list and CTA link text are hardcoded per-index in
// the markup (not part of the CMS Cards item data), so they need their own
// language lookup rather than coming from servicesItems.
const servicesStaticLabels: Record<
  Language,
  { bullets: string[]; ctaByIndex: string[]; ctaDefault: string }
> = {
  en: {
    bullets: ['Multi-site readiness', 'Professional installation and handover'],
    ctaByIndex: ['Manage Fleet', 'Shop Collection'],
    ctaDefault: 'Learn More',
  },
  km: {
    bullets: ['ត្រៀមខ្លួនសម្រាប់ច្រើនទីតាំង', 'ការដំឡើង និងប្រគល់ជូនដោយអ្នកជំនាញ'],
    ctaByIndex: ['គ្រប់គ្រងក្រុមម៉ាស៊ីន', 'មើលទំនិញ'],
    ctaDefault: 'ស្វែងយល់បន្ថែម',
  },
};

// "Popular Products" / "Explore Our Products" section has no CMS section
// backing it at all, so its copy is a static bilingual lookup rather than
// coming from sectionsByKey/translations like the rest of the page.
const popularProductsLabels: Record<
  Language,
  {
    badge: string;
    headingLine1: string;
    headingLine2: string;
    description: string;
    error: string;
    loading: string;
    swipeHint: string;
  }
> = {
  en: {
    badge: 'From Our Catalog',
    headingLine1: 'Explore Our',
    headingLine2: 'Products',
    description:
      "A look at what's available in our catalog. Designed for reliable performance, smarter operation, and everyday convenience.",
    error: "Couldn't load our best-selling machines right now. Please try again later.",
    loading: 'Loading machines…',
    swipeHint: '← Swipe or scroll to explore more machines →',
  },
  km: {
    badge: 'ពីកាតាឡុករបស់យើង',
    headingLine1: 'ស្វែងយល់ផលិតផល',
    headingLine2: 'របស់យើង',
    description:
      'សូមមើលផលិតផលដែលមាននៅក្នុងកាតាឡុករបស់យើង។ រចនាឡើងសម្រាប់ដំណើរការដ៏អាចទុកចិត្តបាន ប្រតិបត្តិការឆ្លាតវៃ និងភាពងាយស្រួលប្រចាំថ្ងៃ។',
    error: 'មិនអាចផ្ទុកម៉ាស៊ីនលក់ដាច់បំផុតរបស់យើងបានទេពេលនេះ។ សូមព្យាយាមម្តងទៀត។',
    loading: 'កំពុងផ្ទុកម៉ាស៊ីន…',
    swipeHint: '← អូស ឬរំកិលដើម្បីមើលម៉ាស៊ីនបន្ថែម →',
  },
};

const heroWidgetLabels: Record<
  Language,
  { eyebrow: string; liveOverview: string; cycleEfficiency: string; pause: string; resume: string }
> = {
  en: {
    eyebrow: 'Next-gen industrial care',
    liveOverview: 'Live machine overview',
    cycleEfficiency: 'Cycle efficiency',
    pause: 'Pause',
    resume: 'Resume',
  },
  km: {
    eyebrow: 'ការថែទាំឧស្សាហកម្មជំនាន់ថ្មី',
    liveOverview: 'ទិដ្ឋភាពម៉ាស៊ីនផ្ទាល់',
    cycleEfficiency: 'ប្រសិទ្ធភាពវដ្ត',
    pause: 'ផ្អាក',
    resume: 'បន្ត',
  },
};

const formatPrice = (price: number, currency: string) =>
  price
    ? new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency,
        maximumFractionDigits: 0,
      }).format(price)
    : 'Ask for price';

function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function WaveDivider({ flip = false, colorClassName = 'text-white' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none -mb-px ${flip ? 'rotate-180' : ''} ${colorClassName}`}
    >
      <svg viewBox="0 0 1440 80" className="h-8 w-full sm:h-10 md:h-14" preserveAspectRatio="none">
        <path
          d="M0,32 C240,80 480,0 720,24 C960,48 1200,96 1440,40 L1440,80 L0,80 Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}

function BubbleField({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const bubbles = [
    { size: 10, left: '8%', delay: 0, duration: 9 },
    { size: 6, left: '20%', delay: 1.4, duration: 7 },
    { size: 14, left: '34%', delay: 2.6, duration: 11 },
    { size: 8, left: '52%', delay: 0.8, duration: 8 },
    { size: 12, left: '68%', delay: 2, duration: 10 },
    { size: 7, left: '82%', delay: 1, duration: 7.5 },
    { size: 9, left: '92%', delay: 3, duration: 9.5 },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {bubbles.map((b, i) => (
        <span
          key={i}
          className="absolute bottom-0 rounded-full bg-white/50 ring-1 ring-white/70 backdrop-blur-sm"
          style={{
            width: b.size,
            height: b.size,
            left: b.left,
            animation: reducedMotion ? 'none' : `drift ${b.duration}s ease-in ${b.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

function useReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => {
      reducedMotionRef.current = mql.matches;
      setReducedMotion(mql.matches);
    };

    update();
    mql.addEventListener('change', update);
    return () => mql.removeEventListener('change', update);
  }, []);

  return { reducedMotion, reducedMotionRef };
}

function HeroVisual({ images: heroImages, language }: { images: string[]; language: Language }) {
  const labels = heroWidgetLabels[language];
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const pausedRef = useRef(false);
  const { reducedMotion, reducedMotionRef } = useReducedMotion();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIndex(0);
  }, [heroImages]);

  useEffect(() => {
    if (heroImages.length <= 1 || reducedMotionRef.current || pausedRef.current) return;

    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % heroImages.length);
    }, 2500);

    return () => clearInterval(timer);
  }, [isPaused, reducedMotion, heroImages]);

  const togglePaused = () => {
    setIsPaused((prev) => {
      pausedRef.current = !prev;
      return !prev;
    });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -10, y: px * 14 });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <div
      className="relative mx-auto w-full max-w-[280px] xs:max-w-xs sm:max-w-sm md:max-w-md"
      style={{ perspective: '1200px' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="absolute -left-4 top-10 hidden h-24 w-24 rounded-full bg-blue-200/40 blur-3xl lg:block" />
      <div className="absolute -right-4 bottom-6 hidden h-28 w-28 rounded-full bg-cyan-200/40 blur-3xl lg:block" />

      <div
        className="relative overflow-hidden rounded-[1.5rem] bg-white p-1 shadow-[0_20px_45px_rgba(15,23,42,0.14)] transition-transform duration-300 ease-out will-change-transform"
        style={{
          transform: reducedMotion ? 'none' : `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          animation: reducedMotion ? 'none' : 'float-y 6s ease-in-out infinite',
        }}
      >
        <div className="relative min-h-[300px] overflow-hidden rounded-[1.3rem] bg-[linear-gradient(180deg,#eff6ff_0%,#dbeafe_45%,#93c5fd_100%)] sm:min-h-[380px] md:min-h-[460px]">
          {heroImages.map((src, i) =>
            i === index ? (
              <img
                key={src + i}
                src={src}
                alt="SAAT Wash machine"
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : (
              <img
                key={src + i}
                src={src}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover opacity-0"
              />
            ),
          )}
          {/* Preload the subsequent slide without rendering it so it is ready when autoplay advances */}
          {heroImages[index + 1] && <link rel="preload" as="image" href={heroImages[index + 1]} />}

          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.05)_0%,rgba(15,23,42,0.12)_100%)]" />

          <div
            className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-[linear-gradient(115deg,transparent_0%,rgba(255,255,255,0.35)_50%,transparent_100%)]"
            style={{ animation: reducedMotion ? 'none' : 'sweep 4s ease-in-out infinite' }}
            aria-hidden="true"
          />

          <BubbleField reducedMotion={reducedMotion} />

          <div
            className="absolute left-2 top-2 rounded-lg border border-white/60 bg-white/75 px-2.5 py-1.5 backdrop-blur sm:left-3 sm:top-3 sm:px-3 sm:py-2"
            style={{ animation: reducedMotion ? 'none' : 'float-y 5s ease-in-out infinite' }}
          >
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-500 sm:text-[11px]">
              {labels.liveOverview}
            </p>
          </div>

          <div
            className="absolute bottom-2 left-2 rounded-lg border border-white/70 bg-white/80 px-2.5 py-1.5 shadow-sm backdrop-blur sm:bottom-3 sm:left-3 sm:px-3 sm:py-2"
            style={{ animation: reducedMotion ? 'none' : 'float-y 5.5s ease-in-out infinite 0.4s' }}
          >
            <div className="flex items-center justify-between gap-3 text-[10px] sm:text-xs">
              <span className="font-semibold text-slate-800">{labels.cycleEfficiency}</span>
              <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[9px] font-semibold text-blue-700 sm:text-[10px]">
                98%
              </span>
            </div>
            <div className="mt-1.5 h-1.5 w-24 rounded-full bg-slate-200 sm:w-36">
              <div className="h-1.5 w-[98%] rounded-full bg-blue-700" />
            </div>
          </div>

          {heroImages.length > 1 && (
            <div className="absolute bottom-2 right-2 flex items-center gap-1.5 sm:bottom-3 sm:right-3">
              <button
                type="button"
                onClick={togglePaused}
                aria-pressed={isPaused || reducedMotion}
                aria-label={
                  isPaused || reducedMotion
                    ? 'Resume automatic slideshow'
                    : 'Pause automatic slideshow'
                }
                disabled={reducedMotion}
                className="flex h-7 items-center gap-1 rounded-full bg-white/80 px-2 text-[9px] font-semibold text-slate-700 shadow-sm backdrop-blur transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60 sm:h-10 sm:px-2.5 sm:text-[10px]"
              >
                {isPaused || reducedMotion ? <Play size={12} /> : <Pause size={12} />}
                {isPaused || reducedMotion ? labels.resume : labels.pause}
              </button>

              {heroImages.map((_, i) => (
                <button
                  key={i}
                  aria-current={i === index}
                  onClick={() => setIndex(i)}
                  aria-label={`Show image ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    i === index ? 'w-4 bg-white' : 'w-1.5 bg-white/50'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function PopularCarousel({ popularProducts }: { popularProducts: Product[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const isResettingRef = useRef(false);
  const isInteractingRef = useRef(false);
  const isPausedRef = useRef(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const { reducedMotion } = useReducedMotion();

  const togglePaused = () => {
    setIsPaused((prev) => {
      isPausedRef.current = !prev;
      return !prev;
    });
  };

  const loopedProducts = [...popularProducts, ...popularProducts, ...popularProducts];
  useEffect(() => {
    const el = scrollerRef.current;

    if (!el || popularProducts.length === 0) return;

    requestAnimationFrame(() => {
      const oneSetWidth = el.scrollWidth / 3;

      el.scrollLeft = oneSetWidth;
    });
  }, []);

  // Track whether the carousel is on screen so the animation loop only runs while visible
  useEffect(() => {
    const el = scrollerRef.current;

    if (!el || popularProducts.length === 0) return;

    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), {
      threshold: 0.05,
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;

    if (!el || popularProducts.length === 0) return;

    const handleScroll = () => {
      if (isResettingRef.current) return;

      const oneSetWidth = el.scrollWidth / 3;

      if (el.scrollLeft >= oneSetWidth * 2) {
        isResettingRef.current = true;

        el.style.scrollBehavior = 'auto';
        el.scrollLeft -= oneSetWidth;

        requestAnimationFrame(() => {
          el.style.scrollBehavior = '';
          isResettingRef.current = false;
        });
      }

      if (el.scrollLeft <= 0) {
        isResettingRef.current = true;

        el.style.scrollBehavior = 'auto';
        el.scrollLeft += oneSetWidth;

        requestAnimationFrame(() => {
          el.style.scrollBehavior = '';
          isResettingRef.current = false;
        });
      }
    };

    el.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    return () => {
      el.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // AUTO HORIZONTAL SCROLL - only runs while the section is on screen,
  // unpaused, and reduced-motion is not requested.
  useEffect(() => {
    const el = scrollerRef.current;

    if (!el || popularProducts.length === 0 || !isVisible || isPaused || reducedMotion) return;

    let animationFrame: number;
    let lastTime = performance.now();

    // Increase this number to make it faster
    const speed = 55;

    const animate = (currentTime: number) => {
      const deltaTime = currentTime - lastTime;
      lastTime = currentTime;

      // Skip movement while the user is interacting/resetting, but keep the
      // loop alive so it resumes automatically when interaction ends.
      if (!isInteractingRef.current && !isResettingRef.current) {
        el.scrollLeft += (speed * deltaTime) / 1000;
      }

      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, [isVisible, isPaused, reducedMotion]);

  // Arrow button scrolling
  const scrollByCard = (direction: 1 | -1) => {
    const el = scrollerRef.current;

    if (!el) return;

    const card = el.querySelector('[data-card]') as HTMLElement | null;

    const amount = card ? card.offsetWidth + 24 : 320;

    el.scrollBy({
      left: direction * amount,
      behavior: 'smooth',
    });
  };

  return (
    <div
      className="relative"
      onMouseEnter={() => {
        isInteractingRef.current = true;
      }}
      onMouseLeave={() => {
        isInteractingRef.current = false;
      }}
      onFocus={() => {
        isInteractingRef.current = true;
      }}
      onBlur={(e) => {
        // Only resume once focus has left the whole carousel, not just one card
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          isInteractingRef.current = false;
        }
      }}
      onTouchStart={() => {
        isInteractingRef.current = true;
      }}
      onTouchEnd={() => {
        isInteractingRef.current = false;
      }}
    >
      {/* Pause/play control - keyboard accessible, always visible (not just on hover/desktop) */}
      <div className="mb-3 flex justify-end px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={togglePaused}
          aria-pressed={isPaused || reducedMotion}
          aria-label={
            isPaused || reducedMotion ? 'Resume automatic scrolling' : 'Pause automatic scrolling'
          }
          disabled={reducedMotion}
          className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 shadow-sm transition hover:border-blue-200 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPaused || reducedMotion ? <Play size={13} /> : <Pause size={13} />}
          {isPaused || reducedMotion ? 'Resume' : 'Pause'}
        </button>
      </div>

      {/* Left fade */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-slate-50 to-transparent sm:w-16"
        aria-hidden="true"
      />

      {/* Right fade */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-slate-50 to-transparent sm:w-16"
        aria-hidden="true"
      />

      {/* Product Cards */}
      <div
        ref={scrollerRef}
        className="scrollbar-hide flex gap-4 overflow-x-auto px-4 pb-3 sm:gap-6 sm:px-6 lg:px-8"
      >
        {loopedProducts.map((product, index) => {
          const isClone = Math.floor(index / popularProducts.length) !== 1;

          return (
            <div
              key={`${product.id}-${index}`}
              data-card
              aria-hidden={isClone}
              {...(isClone ? ({ inert: '' } as unknown as Record<string, string>) : {})}
              className="w-[220px] shrink-0 sm:w-[280px] lg:w-[300px]"
            >
              <Reveal delay={(index % popularProducts.length) * 60}>
                <article className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                  {/* Image */}
                  <div className="relative flex h-44 items-center justify-center overflow-hidden bg-[linear-gradient(180deg,#eff6ff_0%,#dbeafe_100%)] p-4 sm:h-56 sm:p-6 lg:h-64">
                    <div
                      className="absolute h-40 w-40 rounded-full bg-white/60 blur-2xl"
                      aria-hidden="true"
                    />

                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="relative h-full w-full object-contain drop-shadow-[0_18px_18px_rgba(15,23,42,0.12)] transition duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <h3 className="text-base font-semibold text-slate-950 sm:text-lg">
                      {product.name}
                    </h3>

                    <p className="mt-1 flex-1 text-sm text-slate-500 line-clamp-2">
                      {product.description || ' '}
                    </p>

                    {/* Price */}
                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                      <span className="text-sm font-semibold text-slate-900 sm:text-base">
                        {formatPrice(product.price, product.currency)}
                      </span>

                      <Link
                        to={`/marketplace/product/${product.id}`}
                        aria-label={`View ${product.name}`}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 transition hover:gap-2 hover:text-blue-800"
                      >
                        View
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            </div>
          );
        })}
      </div>

      {/* Buttons */}
      <div className="mt-6 hidden items-center justify-center gap-3 sm:flex">
        <button
          type="button"
          onClick={() => scrollByCard(-1)}
          aria-label="Scroll left"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:text-blue-700 hover:shadow-md"
        >
          <ArrowLeft size={16} />
        </button>

        <button
          type="button"
          onClick={() => scrollByCard(1)}
          aria-label="Scroll right"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:text-blue-700 hover:shadow-md"
        >
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}

export default function Home() {
  const [activeFaq, setActiveFaq] = useState(0);
  const location = useLocation();
  const { data, isLoading, isError } = useCatalog();
  const popularProducts = (data?.products ?? []).slice(0, 9);

  const { language } = useLanguage();
  const { data: contentSections } = usePublicContent();
  const sectionsByKey = indexHomeSections(contentSections);

  // Hero
  const heroSection = sectionsByKey.get('home-hero');
  const heroTranslation = pickTranslationStrict(heroSection, language);
  const heroContentJson = (heroTranslation?.contentJson ?? {}) as HeroContentJson;
  const heroMediaUrl = useMediaUrl(heroSection?.primaryMediaId);
  const heroTitle = heroTranslation?.title ?? defaultHeroTextByLanguage[language].title;
  const heroDescription =
    heroTranslation?.description ?? defaultHeroTextByLanguage[language].description;
  const heroPrimaryButton = heroTranslation?.buttonText ?? defaultHeroButtons[language].primary;
  const heroPrimaryButtonUrl = heroTranslation?.buttonUrl ?? '/marketplace';
  const heroSecondaryButton =
    heroContentJson.secondaryButtonText ?? defaultHeroButtons[language].secondary;
  const heroSecondaryButtonUrl = heroContentJson.secondaryButtonUrl ?? '/about';
  const rawHeroImages = pickStringArray(heroContentJson.images, []);
  const heroImages =
    rawHeroImages.length > 0
      ? rawHeroImages.map((src) => resolveMediaUrl(src) ?? src)
      : heroMediaUrl
        ? [heroMediaUrl]
        : homeData.hero.images;

  // Benefits / Services / How it works — all render as card grids
  const benefitsTranslation = pickTranslationStrict(sectionsByKey.get('home-benefits'), language);
  const benefitsItems = pickCardItems(
    (benefitsTranslation?.contentJson as CardsContentJson | undefined)?.items,
    defaultBenefitsByLanguage[language],
  );
  const benefitsEyebrow =
    benefitsTranslation?.subtitle ?? benefitsHeadingByLanguage[language].eyebrow;
  const benefitsHeading = benefitsTranslation?.title ?? benefitsHeadingByLanguage[language].heading;
  const benefitsDescription =
    benefitsTranslation?.description ?? benefitsHeadingByLanguage[language].description;

  const servicesTranslation = pickTranslationStrict(sectionsByKey.get('home-services'), language);
  const servicesItems = pickCardItems(
    (servicesTranslation?.contentJson as CardsContentJson | undefined)?.items,
    defaultServicesByLanguage[language],
  );

  const howItWorksTranslation = pickTranslationStrict(
    sectionsByKey.get('home-how-it-works'),
    language,
  );
  const howItWorksItems = pickCardItems(
    (howItWorksTranslation?.contentJson as CardsContentJson | undefined)?.items,
    defaultHowItWorksByLanguage[language].items,
  );
  const howItWorksEyebrow =
    howItWorksTranslation?.subtitle ?? defaultHowItWorksByLanguage[language].eyebrow;
  const howItWorksHeading =
    howItWorksTranslation?.title ?? defaultHowItWorksByLanguage[language].heading;
  const howItWorksDescription =
    howItWorksTranslation?.description ?? defaultHowItWorksByLanguage[language].description;

  // About
  const aboutSection = sectionsByKey.get('home-about');
  const aboutTranslation = pickTranslationStrict(aboutSection, language);
  const aboutContentJson = (aboutTranslation?.contentJson ?? {}) as AboutContentJson;
  const aboutMediaUrl = useMediaUrl(aboutSection?.primaryMediaId);
  const aboutEyebrow = aboutTranslation?.subtitle ?? defaultAboutByLanguage[language].eyebrow;
  const aboutTitle = aboutTranslation?.title ?? defaultAboutByLanguage[language].title;
  const aboutDescription =
    aboutTranslation?.description ?? defaultAboutByLanguage[language].description;
  const aboutImage = aboutMediaUrl ?? homeData.about.image;
  const validatedAboutFeatures = pickCardItems(
    aboutContentJson.features,
    defaultAboutByLanguage[language].features,
  );
  const aboutFeatures =
    validatedAboutFeatures.length >= 2
      ? validatedAboutFeatures
      : defaultAboutByLanguage[language].features;

  // FAQ
  const faqTranslation = pickTranslationStrict(sectionsByKey.get('home-faq'), language);
  const faqRaw = pickFaqItems(
    (faqTranslation?.contentJson as FaqContentJson | undefined)?.faqs,
    defaultFaqByLanguage[language].items,
  );
  const faqItems = faqRaw.map((item, index) => ({ ...item, id: index }));
  const faqEyebrow = faqTranslation?.subtitle ?? defaultFaqByLanguage[language].eyebrow;
  const faqHeading = faqTranslation?.title ?? defaultFaqByLanguage[language].heading;
  const faqDescription = faqTranslation?.description ?? defaultFaqByLanguage[language].description;

  // CTA
  const ctaTranslation = pickTranslationStrict(sectionsByKey.get('home-cta'), language);
  const ctaEyebrow = ctaTranslation?.subtitle ?? defaultCtaByLanguage[language].eyebrow;
  const ctaTitle = ctaTranslation?.title ?? defaultCtaByLanguage[language].title;
  const ctaDescription = ctaTranslation?.description ?? defaultCtaByLanguage[language].description;
  // Only one CTA button renders on the homepage (product decision), so it
  // uses the CMS section's primary buttonText/buttonUrl fields rather than
  // the secondary ones — those stay the standard, non-JSON fields admins
  // already edit for this section, instead of leaving them unused.
  const ctaButton = ctaTranslation?.buttonText ?? defaultCtaByLanguage[language].button;
  const ctaButtonUrl = ctaTranslation?.buttonUrl ?? '/contact';

  useEffect(() => {
    if (location.pathname !== '/' || !location.hash) {
      return;
    }

    const targetId = location.hash.slice(1);
    const element = document.getElementById(targetId);

    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  }, [location]);

  // Each CMS-backed section's JSX, keyed by the sectionKey the admin
  // reorders in "Reorder CMS Sections" — rendered below in displayOrder,
  // not in this fixed declaration order, so admin reordering actually
  // changes the page's layout instead of being silently ignored.
  const heroSectionJsx = (
    <section className="relative mx-auto grid max-w-7xl gap-8 overflow-hidden px-4 py-8 sm:px-6 sm:py-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-8 lg:py-16">
      <div className="max-w-xl">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-blue-700">
          <Sparkles size={12} />
          {heroWidgetLabels[language].eyebrow}
        </div>

        <h1 className="font-display max-w-lg whitespace-pre-line text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-slate-950 sm:text-4xl sm:leading-[1.05] md:text-5xl lg:text-6xl">
          {heroTitle.split(/\n|\|/).map((line, i) => (
            <span
              key={i}
              className={
                i === 1
                  ? 'bg-gradient-to-r from-blue-700 to-sky-500 bg-clip-text text-transparent'
                  : ''
              }
            >
              {line}
              {i === 0 && <br />}
            </span>
          ))}
        </h1>

        <p className="mt-4 max-w-lg text-sm leading-6 text-slate-600 sm:text-base sm:leading-7 lg:text-lg">
          {heroDescription}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to={heroPrimaryButtonUrl}
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_35px_rgba(15,47,109,0.20)] transition hover:-translate-y-0.5 hover:bg-blue-800"
          >
            <span className="absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-500 group-hover:translate-x-0" />
            <span className="relative">{heroPrimaryButton}</span>
            <ArrowRight
              size={16}
              className="relative transition-transform group-hover:translate-x-1"
            />
          </Link>

          <Link
            to={heroSecondaryButtonUrl}
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:text-blue-800"
          >
            {heroSecondaryButton}
          </Link>
        </div>
      </div>

      <HeroVisual images={heroImages} language={language} />
    </section>
  );

  const benefitsSectionJsx = (
    <section
      id="benefits"
      className="scroll-mt-20 mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14"
    >
      <Reveal className="text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-700">
          {benefitsEyebrow}
        </p>
        <h2 className="font-display mt-3 text-2xl font-semibold tracking-[-0.02em] text-slate-950 sm:text-3xl lg:text-4xl">
          {benefitsHeading}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
          {benefitsDescription}
        </p>
      </Reveal>

      <div className="mt-8 flex flex-wrap justify-center gap-4">
        {benefitsItems.map((benefit, index) => {
          const icons = [
            <TrendingDown size={21} />,
            <Users size={21} />,
            <Warehouse size={21} />,
            <Settings size={21} />,
          ];

          return (
            <Reveal
              key={benefit.title}
              delay={index * 90}
              className="w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)]"
            >
              <article className="h-full rounded-[1.4rem] border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  {icons[index % icons.length]}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-950">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{benefit.description}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );

  // Not CMS-backed (no sectionKey/displayOrder) — always rendered
  // immediately after the hero section, regardless of how the admin
  // reorders the other sections.
  const popularSectionJsx = (
    <Fragment>
      <div className="text-white">
        <WaveDivider colorClassName="text-white" />
      </div>

      <section
        id="popular"
        className="relative overflow-hidden bg-slate-50 py-10 sm:py-16 lg:py-24"
      >
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-blue-100/60 blur-3xl" />
          <div className="absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-cyan-100/60 blur-3xl" />
        </div>

        <Reveal className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-blue-700 shadow-sm sm:px-4 sm:py-2 sm:text-xs">
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              {popularProductsLabels[language].badge}
            </div>

            <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] text-slate-950 sm:text-3xl lg:text-4xl xl:text-5xl">
              {popularProductsLabels[language].headingLine1}
              <span className="block text-blue-600">
                {popularProductsLabels[language].headingLine2}
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base sm:leading-7 lg:text-lg">
              {popularProductsLabels[language].description}
            </p>
          </div>

          <div className="mx-auto mt-8 flex items-center justify-center gap-3">
            <div className="h-px w-12 bg-slate-200" />
            <div className="h-1.5 w-1.5 rounded-full bg-blue-600" />
            <div className="h-px w-12 bg-slate-200" />
          </div>

          {isError ? (
            <div className="mx-auto mt-10 max-w-md rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-center text-sm font-medium text-red-700">
              {popularProductsLabels[language].error}
            </div>
          ) : isLoading ? (
            <div className="mt-10 text-center text-sm text-slate-500">
              {popularProductsLabels[language].loading}
            </div>
          ) : popularProducts.length === 0 ? null : (
            <>
              <div className="relative mt-10 sm:mt-12">
                <PopularCarousel key="loaded" popularProducts={popularProducts} />
              </div>

              <div className="mt-7 text-center">
                <p className="text-xs font-medium text-slate-400">
                  {popularProductsLabels[language].swipeHint}
                </p>
              </div>
            </>
          )}
        </Reveal>
      </section>
    </Fragment>
  );

  const servicesSectionJsx = (
    <section
      id="services"
      className="scroll-mt-20 mx-auto max-w-7xl px-4 pb-8 pt-8 sm:px-6 sm:pt-10 lg:px-8"
    >
      <div className="flex flex-wrap justify-center gap-4 rounded-[1.6rem] border border-slate-200 bg-white p-3 shadow-[0_16px_45px_rgba(15,23,42,0.05)] sm:p-4">
        {servicesItems.map((service, index) => (
          <Reveal
            key={service.title}
            delay={index * 100}
            className="w-full md:w-[calc(50%-0.5rem)]"
          >
            <article className="h-full rounded-[1.3rem] border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                {index === 0 ? <Warehouse size={20} /> : <Waves size={20} />}
              </div>
              <h2 className="text-lg font-semibold tracking-[-0.03em] text-slate-950 sm:text-xl">
                {service.title}
              </h2>
              <p className="mt-2 max-w-md text-sm leading-6 text-slate-600">
                {service.description}
              </p>
              <ul className="mt-4 space-y-2 text-sm text-slate-700">
                {servicesStaticLabels[language].bullets.map((bullet) => (
                  <li key={bullet} className="flex items-center gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                      <Check size={13} />
                    </span>
                    <span className="leading-5">{bullet}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/marketplace"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition hover:text-blue-800"
              >
                {servicesStaticLabels[language].ctaByIndex[index] ??
                  servicesStaticLabels[language].ctaDefault}
                <ArrowRight size={14} />
              </Link>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );

  const howItWorksSectionJsx = (
    <section
      id="how-it-works"
      className="scroll-mt-20 mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14"
    >
      <Reveal className="text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-700">
          {howItWorksEyebrow}
        </p>
        <h2 className="font-display mt-3 text-2xl font-semibold tracking-[-0.02em] text-slate-950 sm:text-3xl lg:text-4xl">
          {howItWorksHeading}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
          {howItWorksDescription}
        </p>
      </Reveal>

      <div className="mt-8 flex flex-wrap justify-center gap-4">
        {howItWorksItems.map((step, index) => (
          <Reveal
            key={step.title}
            delay={index * 90}
            className="w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)]"
          >
            <article className="relative h-full rounded-[1.4rem] border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-700 text-sm font-bold text-white">
                {String(index + 1).padStart(2, '0')}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-950">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{step.description}</p>

              {index < howItWorksItems.length - 1 && (
                <div className="absolute right-[-17px] top-11 z-10 hidden h-8 w-8 items-center justify-center rounded-full border border-blue-100 bg-white text-blue-700 shadow-sm lg:flex">
                  <ArrowRight size={13} />
                </div>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );

  const aboutSectionBlock = (
    <section className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-6 px-4 py-8 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-10">
      <Reveal className="relative mx-auto w-[85%] self-center sm:w-[75%] lg:w-[80%]">
        <div className="absolute -left-10 -top-10 -z-10 h-56 w-56 rounded-full bg-blue-100/70 blur-2xl" />
        <div className="absolute -bottom-8 -right-6 -z-10 h-40 w-40 rounded-full bg-cyan-100/70 blur-2xl" />

        <img
          src={aboutImage}
          alt="About SAAT Wash"
          loading="lazy"
          className="aspect-[4/3] max-h-[280px] w-full rounded-[1.5rem] object-cover shadow-[0_20px_40px_rgba(15,23,42,0.16)] sm:max-h-[320px] lg:max-h-[360px]"
        />
      </Reveal>

      <Reveal delay={120} className="mt-6 flex flex-col justify-center lg:mt-0">
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-blue-700">
          <span className="h-2 w-2 rounded-full bg-blue-600" />
          {aboutEyebrow}
        </div>

        <h2 className="font-display mt-2.5 text-2xl font-semibold tracking-[-0.02em] text-slate-950 sm:text-3xl lg:text-4xl">
          {aboutTitle}
        </h2>
        <p className="mt-2 max-w-lg text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
          {aboutDescription}
        </p>

        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {aboutFeatures.map((feature, index) => {
            const icons = [<Heart size={18} />, <Zap size={18} />, <Wifi size={18} />];

            return (
              <div
                key={feature.title}
                className="rounded-xl border border-slate-200 bg-white p-3 transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                  {icons[index % icons.length]}
                </div>
                <h3 className="text-sm font-semibold text-slate-950">{feature.title}</h3>
                <p className="mt-1 text-xs leading-5 text-slate-600">{feature.description}</p>
              </div>
            );
          })}
        </div>

        <Link
          to="/about"
          className="mt-4 inline-flex w-fit items-center gap-1.5 self-start rounded-full bg-blue-700 px-4 py-2 text-xs font-semibold text-white transition hover:-translate-y-0.5 hover:bg-blue-800"
        >
          {defaultAboutByLanguage[language].ctaLabel}
          <ArrowRight size={15} />
        </Link>
      </Reveal>
    </section>
  );

  const faqSectionJsx = (
    <section
      id="faq"
      className="scroll-mt-20 mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14"
    >
      <Reveal className="text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-700">
          {faqEyebrow}
        </p>
        <h2 className="font-display mt-3 text-2xl font-semibold tracking-[-0.02em] text-slate-950 sm:text-3xl lg:text-4xl">
          {faqHeading}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
          {faqDescription}
        </p>
      </Reveal>

      <div className="mx-auto mt-8 max-w-4xl space-y-3">
        {faqItems.map((item) => {
          const open = item.id === activeFaq;
          const answerId = `faq-answer-${item.id}`;
          const buttonId = `faq-question-${item.id}`;

          return (
            <div
              key={item.question}
              className="overflow-hidden rounded-[1.1rem] border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <button
                id={buttonId}
                type="button"
                aria-expanded={open}
                aria-controls={answerId}
                onClick={() => setActiveFaq(open ? -1 : item.id)}
                className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left text-sm font-semibold text-slate-800 transition hover:bg-slate-50 sm:px-5 sm:py-4"
              >
                <span>{item.question}</span>
                <ChevronDown
                  size={16}
                  className={`shrink-0 text-slate-400 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
                />
              </button>

              <div
                id={answerId}
                role="region"
                aria-labelledby={buttonId}
                aria-hidden={!open}
                {...(!open ? ({ inert: '' } as unknown as Record<string, string>) : {})}
                className={`grid transition-all duration-300 ease-out ${
                  open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-4 pb-4 text-sm leading-7 text-slate-600 sm:px-5 sm:pb-5">
                    {item.answer}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );

  const ctaSectionJsx = (
    <section className="mx-auto max-w-7xl px-4 pb-10 sm:pb-14 sm:px-6 lg:px-8">
      <Reveal className="relative overflow-hidden rounded-[1.7rem] bg-[#0f3f9f] px-5 py-10 text-center text-white shadow-[0_24px_60px_rgba(15,63,159,0.22)] sm:px-8 sm:py-12">
        <div
          className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-sky-400/20 blur-3xl"
          style={{ animation: 'spin-slow 25s linear infinite' }}
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-[#ff7a59]/20 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-200">
            {ctaEyebrow}
          </p>
          <h2 className="font-display mt-3 text-2xl font-semibold tracking-[-0.02em] text-white sm:text-3xl lg:text-4xl">
            {ctaTitle}
          </h2>
          <p className="mt-4 text-sm leading-6 text-white/75 sm:text-base sm:leading-7">
            {ctaDescription}
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              to={ctaButtonUrl}
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#0f3f9f] transition hover:-translate-y-0.5 hover:bg-blue-50"
            >
              {ctaButton}
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );

  const homeSectionRenderers: Record<string, ReactNode> = {
    'home-hero': heroSectionJsx,
    'home-benefits': benefitsSectionJsx,
    'home-services': servicesSectionJsx,
    'home-how-it-works': howItWorksSectionJsx,
    'home-about': aboutSectionBlock,
    'home-faq': faqSectionJsx,
    'home-cta': ctaSectionJsx,
  };

  // Sections without a CMS displayOrder (not yet returned by the API, or
  // missing) fall back to this conventional order rather than disappearing.
  const fallbackHomeSectionOrder = [
    'home-hero',
    'home-benefits',
    'home-services',
    'home-how-it-works',
    'home-about',
    'home-faq',
    'home-cta',
  ];
  const orderedHomeSectionKeys = [...fallbackHomeSectionOrder].sort((keyA, keyB) => {
    const orderA = sectionsByKey.get(keyA)?.displayOrder;
    const orderB = sectionsByKey.get(keyB)?.displayOrder;

    if (orderA == null && orderB == null) return 0;
    if (orderA == null) return 1;
    if (orderB == null) return -1;
    return orderA - orderB;
  });

  return (
    <div
      className="overflow-x-hidden bg-[linear-gradient(180deg,#f8fbff_0%,#f6f8fd_42%,#eef4ff_100%)] text-slate-900"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <style>{`
        @keyframes drift {
          0%   { transform: translateY(0) scale(1); opacity: 0; }
          10%  { opacity: 0.7; }
          90%  { opacity: 0.4; }
          100% { transform: translateY(-220px) scale(1.15); opacity: 0; }
        }
        @keyframes spin-slow {
          to { transform: rotate(360deg); }
        }
        @keyframes spin-slow-reverse {
          to { transform: rotate(-360deg); }
        }
        @keyframes float-y {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(-8px); }
        }
        @keyframes sweep {
          0%   { transform: translateX(-20%); opacity: 0; }
          15%  { opacity: 0.9; }
          55%  { opacity: 0; }
          100% { transform: translateX(320%); opacity: 0; }
        }
        @keyframes bob {
          0%, 100% { transform: translateY(0) rotate(-2deg); }
          50%      { transform: translateY(-6px) rotate(2deg); }
        }
        .font-display { font-family: 'Fraunces', serif; }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }

        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      {orderedHomeSectionKeys.map((key) => (
        <Fragment key={key}>
          {homeSectionRenderers[key]}
          {key === 'home-hero' && popularSectionJsx}
        </Fragment>
      ))}
    </div>
  );
}
