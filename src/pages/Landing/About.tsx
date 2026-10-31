import { Fragment, type ReactNode } from 'react';
import { Zap, Eye, Check, Leaf } from 'lucide-react';

import { usePublicContent } from '@/hooks/usePublicContent';
import { useMediaUrl } from '@/hooks/useMediaUrl';
import { useLanguage } from '@/context/LanguageContext';
import { pickTranslation, indexSectionsByPage, pickCardItems } from '@/lib/content';
import type { CardsContentJson } from '@/types/content';
import aboutHeroImage from '@/assets/images/about-hero.png';

const defaultHeroHighlights = [
  {
    title: 'What makes us different',
    description:
      'Practical features, durable construction, and responsive service for busy environments.',
  },
  {
    title: 'Designed for long-term use',
    description:
      'From enterprise laundry spaces to demanding home setups, SAAT Wash is built to keep running smoothly.',
  },
];

const defaultWhyChooseItems = [
  {
    title: 'Reliable Performance',
    description: 'Built with durable components to ensure smooth operation every day.',
  },
  {
    title: 'Business & Home Solutions',
    description: 'Flexible machines designed for commercial laundries and residential use.',
  },
  {
    title: 'Smart Technology',
    description: 'Modern features that simplify operation and improve user experience.',
  },
  {
    title: 'Energy Efficient',
    description: 'Reduce water and electricity consumption while maintaining excellent results.',
  },
  {
    title: 'Easy Maintenance',
    description: 'Designed for simple servicing to minimize downtime and operating costs.',
  },
  {
    title: 'Trusted Quality',
    description: 'Chosen by businesses and households for reliable and consistent performance.',
  },
];

const defaultEcoItems = [
  {
    title: 'Reliable Quality',
    description:
      'Durable materials and dependable components ensure consistent performance every day.',
  },
  {
    title: 'Customer-Focused Service',
    description:
      'Responsive support and practical solutions from product selection to after-sales service.',
  },
];

export default function About() {
  const { language } = useLanguage();
  const { data: contentSections } = usePublicContent();
  const sectionsByKey = indexSectionsByPage(contentSections, 'About');

  // Hero
  const heroSection = sectionsByKey.get('about-hero');
  const heroTranslation = pickTranslation(heroSection, language);
  const heroMediaUrl = useMediaUrl(heroSection?.primaryMediaId);
  const heroBadge = heroTranslation?.subtitle ?? 'About SAAT Wash';
  const heroTitle =
    heroTranslation?.title ?? 'Built for businesses that need reliability and efficiency';
  const heroDescription =
    heroTranslation?.description ??
    'SAAT Wash brings practical equipment, easy operation, and reliable support to commercial and household laundry operations. Our focus is on real-world performance, not just polished visuals.';
  const heroImage = heroMediaUrl ?? aboutHeroImage;
  const heroHighlights = pickCardItems(
    (heroTranslation?.contentJson as CardsContentJson | undefined)?.items,
    defaultHeroHighlights,
  );

  // Who We Are
  const whoWeAreTranslation = pickTranslation(sectionsByKey.get('about-who-we-are'), language);
  const whoWeAreTitle = whoWeAreTranslation?.title ?? 'Who We Are';
  const whoWeAreDescription =
    whoWeAreTranslation?.description ??
    'SAAT Wash is dedicated to making laundry simpler, cleaner, and more efficient. We provide reliable washing solutions for businesses that handle large volumes every day, while also offering practical options for homes that value quality and convenience.';

  // Mission / Vision
  const missionTranslation = pickTranslation(sectionsByKey.get('about-mission'), language);
  const missionTitle = missionTranslation?.title ?? 'Our Mission';
  const missionDescription =
    missionTranslation?.description ??
    'Our mission is to provide dependable laundry solutions that improve everyday life. We focus on delivering products and services that are easy to use, built to last, and designed to meet the needs of both commercial operations and modern households.';

  const visionTranslation = pickTranslation(sectionsByKey.get('about-vision'), language);
  const visionTitle = visionTranslation?.title ?? 'Our Vision';
  const visionDescription =
    visionTranslation?.description ??
    'We aim to become a trusted provider of smart laundry solutions by continuously improving our products, embracing practical technology, and building long-term relationships with customers who value quality, reliability, and excellent service.';

  // Why Choose
  const whyChooseTranslation = pickTranslation(sectionsByKey.get('about-why-choose'), language);
  const whyChooseTitle = whyChooseTranslation?.title ?? 'Why Choose SAAT Wash';
  const whyChooseDescription =
    whyChooseTranslation?.description ??
    'We provide dependable laundry solutions designed to improve efficiency, reduce operating costs, and deliver consistent performance for both businesses and households.';
  const whyChooseItems = pickCardItems(
    (whyChooseTranslation?.contentJson as CardsContentJson | undefined)?.items,
    defaultWhyChooseItems,
  );

  // Eco-Friendly Commitment
  const ecoTranslation = pickTranslation(sectionsByKey.get('about-eco'), language);
  const ecoTitle = ecoTranslation?.title ?? 'Eco-Friendly Commitment';
  const ecoDescription =
    ecoTranslation?.description ??
    'We are committed to delivering reliable laundry solutions that combine quality, efficiency, and sustainability while helping businesses and households achieve dependable everyday laundry performance.';
  const ecoItems = pickCardItems(
    (ecoTranslation?.contentJson as CardsContentJson | undefined)?.items,
    defaultEcoItems,
  );

  // Each CMS-backed section, keyed by the sectionKey the admin reorders in
  // "Reorder CMS Sections" — rendered below in displayOrder, not this fixed
  // declaration order. "Who We Are" + Mission + Vision share one DOM
  // wrapper/layout (Mission/Vision are a fixed left/right grid pair), so
  // they're treated as a single reorderable unit keyed by 'about-who-we-are'
  // rather than three independently-movable sections.
  const heroSectionJsx = (
    <section className="bg-gradient-to-b from-blue-50 to-slate-50 text-slate-900">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:px-8 lg:py-20">
        <div className="max-w-xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-blue-700">
            {heroBadge}
          </div>

          <h1 className="text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-slate-950 sm:text-5xl lg:text-5xl">
            {heroTitle}
          </h1>

          <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">{heroDescription}</p>

          <div className="mt-8 grid gap-3 sm:max-w-md">
            {heroHighlights.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                  {item.title}
                </p>
                <p className="mt-3 text-base leading-7 text-slate-700">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -left-4 top-12 hidden h-28 w-28 rounded-full bg-blue-200/40 blur-3xl lg:block" />
          <div className="absolute -right-6 bottom-8 hidden h-32 w-32 rounded-full bg-cyan-200/40 blur-3xl lg:block" />

          <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-4 shadow-[0_28px_60px_rgba(15,23,42,0.16)]">
            <img
              src={heroImage}
              alt="SAAT Wash equipment"
              className="rounded-[1.6rem] w-full max-h-[520px] object-contain bg-slate-100"
            />
          </div>
        </div>
      </div>
    </section>
  );

  const overviewSectionJsx = (
    <section className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-4xl font-bold text-slate-950 mb-8">{whoWeAreTitle}</h2>
          <p className="text-slate-600 leading-8 text-lg">{whoWeAreDescription}</p>
        </div>
      </div>

      <div className="mx-auto mt-16 grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
        <div className="rounded-2xl shadow-md p-8 border border-slate-200 hover:shadow-lg transition-shadow">
          <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center mb-6 text-blue-700">
            <Zap size={24} />
          </div>

          <h3 className="text-2xl font-semibold text-slate-900 mb-4">{missionTitle}</h3>
          <p className="text-slate-600 leading-7">{missionDescription}</p>
        </div>

        <div className="rounded-2xl shadow-md p-8 border border-slate-200 hover:shadow-lg transition-shadow">
          <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center mb-6 text-blue-700">
            <Eye size={24} />
          </div>

          <h3 className="text-2xl font-semibold text-slate-900 mb-4">{visionTitle}</h3>
          <p className="text-slate-600 leading-7">{visionDescription}</p>
        </div>
      </div>
    </section>
  );

  const whyChooseSectionJsx = (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <h2 className="mb-4 text-4xl font-bold text-slate-900">{whyChooseTitle}</h2>
          <p className="text-lg leading-8 text-slate-600">{whyChooseDescription}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {whyChooseItems.map((item) => (
            <div
              key={item.title}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 transition-colors group-hover:bg-blue-700">
                <Check className="text-blue-700 group-hover:text-white" size={22} />
              </div>

              <h3 className="mb-3 text-xl font-semibold text-slate-900">{item.title}</h3>
              <p className="leading-7 text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const ecoSectionJsx = (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] bg-[#0f3f9f] px-4 py-14 text-center text-white shadow-[0_24px_70px_rgba(15,63,159,0.25)] sm:px-6 lg:px-8">
          <div className="mb-5 flex items-center justify-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100">
              <Leaf size={18} className="text-green-600" />
            </div>

            <h2 className="text-3xl font-semibold text-white sm:text-4xl">{ecoTitle}</h2>
          </div>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/75">
            {ecoDescription}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {ecoItems.map((item) => (
              <div key={item.title} className="rounded-3xl border border-white/10 bg-white/10 p-5">
                <h3 className="text-lg font-semibold text-white text-center mb-2">{item.title}</h3>
                <p className="text-center text-white/80 leading-7 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );

  const aboutSectionRenderers: Record<string, ReactNode> = {
    'about-hero': heroSectionJsx,
    'about-who-we-are': overviewSectionJsx,
    'about-why-choose': whyChooseSectionJsx,
    'about-eco': ecoSectionJsx,
  };

  const fallbackAboutSectionOrder = [
    'about-hero',
    'about-who-we-are',
    'about-why-choose',
    'about-eco',
  ];
  const orderedAboutSectionKeys = [...fallbackAboutSectionOrder].sort((keyA, keyB) => {
    const orderA = sectionsByKey.get(keyA)?.displayOrder;
    const orderB = sectionsByKey.get(keyB)?.displayOrder;

    if (orderA == null && orderB == null) return 0;
    if (orderA == null) return 1;
    if (orderB == null) return -1;
    return orderA - orderB;
  });

  return (
    <>
      {orderedAboutSectionKeys.map((key) => (
        <Fragment key={key}>{aboutSectionRenderers[key]}</Fragment>
      ))}
    </>
  );
}
