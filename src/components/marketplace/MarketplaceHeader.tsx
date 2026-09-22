import { Sparkles } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const content = {
  en: {
    badge: 'Premium products & parts',
    title: 'SAAT Wash Products',
    description:
      'Discover reliable washing machines and high-quality replacement parts designed for modern homes and businesses. SAAT Wash provides efficient and durable laundry solutions that simplify daily operations and deliver a convenient washing experience.',
  },
  km: {
    badge: 'ផលិតផល និងគ្រឿងបន្លាស់គុណភាពខ្ពស់',
    title: 'ផលិតផលរបស់ SAAT Wash',
    description:
      'ស្វែងរកម៉ាស៊ីនបោកគក់ដែលអាចទុកចិត្តបាន និងគ្រឿងបន្លាស់ជំនួសគុណភាពខ្ពស់ ដែលរចនាឡើងសម្រាប់ផ្ទះ និងអាជីវកម្មទំនើប។ SAAT Wash ផ្តល់ជូននូវដំណោះស្រាយបោកគក់ដ៏មានប្រសិទ្ធភាព និងធន់ ដែលធ្វើឱ្យប្រតិបត្តិការប្រចាំថ្ងៃកាន់តែងាយស្រួល និងផ្តល់នូវបទពិសោធន៍បោកគក់ដ៏ងាយស្រួល។',
  },
};

export default function MarketplaceHeader() {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <div className="relative overflow-hidden rounded-[1.75rem] border border-blue-100 bg-[linear-gradient(135deg,#eef4ff_0%,#e4edff_50%,#dbeafe_100%)] px-6 py-10 shadow-[0_16px_40px_rgba(37,99,235,0.08)] sm:px-8 sm:py-12 lg:px-10">
      {/* Decorative layers */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-16 h-80 w-80 rounded-full bg-cyan-200/25 blur-3xl" />

      <div className="relative flex flex-col gap-10 lg:flex-row lg:items-center">
        <div className="max-w-2xl flex-1">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-1.5 text-sm font-medium text-blue-700 shadow-sm">
            <Sparkles className="h-4 w-4" />
            {t.badge}
          </span>

          <h1 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl lg:text-5xl">
            {t.title}
          </h1>

          <p className="mt-3 max-w-xl text-base text-slate-600 sm:text-lg">{t.description}</p>
        </div>

        <div className="hidden shrink-0 lg:block">
          <div className="relative">
            <div className="absolute inset-0 -rotate-6 rounded-[2rem] border border-blue-100 bg-white/70 backdrop-blur" />
            <img
              src="/images/hero-header-machine.png"
              alt="SAAT Wash washing machine"
              className="relative h-64 w-72 rotate-3 rounded-[2rem] object-cover shadow-xl shadow-blue-200/60 transition-transform duration-500 hover:rotate-0"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
