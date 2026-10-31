import { Fragment, type ReactNode } from 'react';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

import { usePublicContent } from '@/hooks/usePublicContent';
import { useMediaUrl } from '@/hooks/useMediaUrl';
import { useAnalytics } from '@/hooks/useAnalytics';
import { useLanguage } from '@/context/LanguageContext';
import {
  pickTranslation,
  indexSectionsByPage,
  pickContactInfoItems,
  pickOfficeDetails,
} from '@/lib/content';
import supportImage from '@/assets/images/support.png';

const iconMap = { Phone, Mail, MapPin, Clock } as const;
type IconName = keyof typeof iconMap;

function resolveIcon(name: string | undefined, fallback: IconName): IconName {
  return name && name in iconMap ? (name as IconName) : fallback;
}

const isEmailLike = (value: string) =>
  /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(value);

/**
 * Builds the direct-contact link (mailto:/tel:) for a card, when its icon
 * and value make that unambiguous — this is the on-page contact action
 * (email/call directly) that replaces the removed inquiry form. Excludes
 * URI delimiters from the email check so a value like
 * "a@b.com?cc=x@y.com" can't smuggle extra mailto: headers into the link.
 */
function resolveContactHref(item: ContactInfoItem): string | undefined {
  if (item.icon === 'Mail' && isEmailLike(item.value)) {
    return `mailto:${item.value}`;
  }

  if (item.icon === 'Phone') {
    const digits = item.value.replace(/[^\d+]/g, '');
    if (digits.length >= 6) {
      return `tel:${digits}`;
    }
  }

  return undefined;
}

interface ContactInfoItem {
  icon?: string;
  title: string;
  value: string;
  description: string;
}

interface OfficeDetailItem {
  icon?: string;
  title: string;
  lines: string[];
}

const defaultContactInfo: ContactInfoItem[] = [
  {
    icon: 'Phone',
    title: 'Phone Number',
    value: '+855 962 343 888',
    description: 'Monday - Saturday\n8:00 AM - 5:00 PM',
  },
  {
    icon: 'Mail',
    title: 'Email Address',
    value: 'support@saatwash.com',
    description: 'We usually reply within one business day.',
  },
  {
    icon: 'MapPin',
    title: 'Company Location',
    value: 'Saat R&D Center, Phnom Penh',
    description: 'SAAT Wash Headquarters',
  },
];

const defaultOfficeDetails: OfficeDetailItem[] = [
  {
    icon: 'MapPin',
    title: 'Office Address',
    lines: ['Saat R&D Center', 'Phnom Penh, Cambodia'],
  },
  {
    icon: 'Clock',
    title: 'Business Hours',
    lines: ['Monday - Friday: 8:00 AM - 5:00 PM', 'Saturday: 8:00 AM - 5:00 PM'],
  },
];

const defaultMapQuery = 'Saat R&D Center, Phnom Penh, Cambodia';

interface ContactOfficeContentJson {
  details?: OfficeDetailItem[];
  mapQuery?: string;
}

export default function Contact() {
  const { language } = useLanguage();
  const { track } = useAnalytics();
  const {
    data: contentSections,
    isError: isContentError,
    refetch: refetchContent,
  } = usePublicContent();
  const sectionsByKey = indexSectionsByPage(contentSections, 'Contact');

  // Hero
  const heroTranslation = pickTranslation(sectionsByKey.get('contact-hero'), language);
  const heroEyebrow = heroTranslation?.subtitle ?? 'Get in Touch';
  const heroTitle = heroTranslation?.title ?? 'Contact Information';
  const heroDescription =
    heroTranslation?.description ??
    "Have a question or need assistance? Our team is here to help with product inquiries, technical support, and general questions. Contact us today, and we'll respond as quickly as possible.";

  // Contact info cards
  const infoTranslation = pickTranslation(sectionsByKey.get('contact-info'), language);
  const contactInfo = pickContactInfoItems(
    (infoTranslation?.contentJson as { items?: unknown } | undefined)?.items,
    defaultContactInfo,
  );
  // Office section
  const officeSection = sectionsByKey.get('contact-office');
  const officeTranslation = pickTranslation(officeSection, language);
  const officeContentJson = (officeTranslation?.contentJson ?? {}) as ContactOfficeContentJson;
  const officeEyebrow = officeTranslation?.subtitle ?? 'Office Details';
  const officeTitle = officeTranslation?.title ?? 'Visit Our Office';
  const officeDescription =
    officeTranslation?.description ?? "We'd love to meet you and discuss your smart laundry needs.";
  const officeDetails = pickOfficeDetails(officeContentJson.details, defaultOfficeDetails);
  const mapQuery =
    typeof officeContentJson.mapQuery === 'string' && officeContentJson.mapQuery.length > 0
      ? officeContentJson.mapQuery
      : defaultMapQuery;
  const mapEmbedSrc = `https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`;

  // Help section
  const helpSection = sectionsByKey.get('contact-help');
  const helpTranslation = pickTranslation(helpSection, language);
  const helpTitle = helpTranslation?.title ?? "We're Here to Help";
  const helpDescription =
    helpTranslation?.description ??
    'Whether you have questions about our products, need technical support, or want to learn more about SaatWash, our team is here to assist you. We are committed to providing friendly, reliable, and timely support to ensure you have the best experience with our services.';
  const helpImage = useMediaUrl(helpSection?.primaryMediaId) ?? supportImage;

  // Each CMS-backed section, keyed by the sectionKey the admin reorders in
  // "Reorder CMS Sections" — rendered below in displayOrder, not this fixed
  // declaration order.
  const heroSectionJsx = (
    <section className="bg-gradient-to-b from-blue-50 to-slate-50 py-20">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <p className="text-sm uppercase tracking-[0.35em] text-blue-600 font-semibold">
          {heroEyebrow}
        </p>
        <h1 className="mt-3 text-4xl md:text-5xl font-bold text-gray-900">{heroTitle}</h1>
        <p className="mt-4 text-base md:text-lg text-gray-600 leading-8">{heroDescription}</p>
      </div>
    </section>
  );

  const infoSectionJsx = (
    <section className="pt-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-5">
          {contactInfo.map((item) => {
            const Icon = iconMap[resolveIcon(item.icon, 'Phone')];
            const href = resolveContactHref(item);
            return (
              <div key={item.title} className="bg-white rounded-xl border p-6">
                <div className="h-11 w-11 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-blue-600" />
                </div>
                <p className="text-[11px] uppercase tracking-wider text-blue-600 font-semibold">
                  {item.title}
                </p>
                {href ? (
                  <a
                    href={href}
                    onClick={() =>
                      track('CONTACT_CLICK', { metadata: { method: item.icon ?? 'unknown' } })
                    }
                    className="mt-1 block font-semibold text-gray-900 underline-offset-2 hover:text-blue-700 hover:underline"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="mt-1 font-semibold text-gray-900">{item.value}</p>
                )}
                <p className="mt-1 text-sm text-gray-500 whitespace-pre-line">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );

  const officeSectionJsx = (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-blue-600 font-semibold">
              {officeEyebrow}
            </p>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold text-gray-900">{officeTitle}</h2>
            <p className="mt-4 text-gray-600 leading-7">{officeDescription}</p>
            <div className="mt-8 space-y-6">
              {officeDetails.map((item) => {
                const Icon = iconMap[resolveIcon(item.icon, 'MapPin')];
                return (
                  <div key={item.title} className="flex gap-4">
                    <div className="h-9 w-9 shrink-0 rounded-lg bg-blue-100 flex items-center justify-center">
                      <Icon className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 text-sm">{item.title}</h3>
                      {item.lines.map((line) => (
                        <p key={line} className="text-sm text-gray-500 mt-0.5">
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden border shadow-sm h-[360px] lg:h-[420px]">
            <iframe
              title="SaatWash Office Location"
              src={mapEmbedSrc}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );

  const helpSectionJsx = (
    <section className="pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-5">{helpTitle}</h2>
            <p className="mt-6 text-gray-600 leading-8">{helpDescription}</p>
          </div>
          <div className="flex justify-center lg:justify-end">
            <img
              src={helpImage}
              alt="Support agent wearing a headset"
              className="rounded-2xl w-full max-w-md h-auto object-cover shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );

  const contactSectionRenderers: Record<string, ReactNode> = {
    'contact-hero': heroSectionJsx,
    'contact-info': infoSectionJsx,
    'contact-office': officeSectionJsx,
    'contact-help': helpSectionJsx,
  };

  const fallbackContactSectionOrder = [
    'contact-hero',
    'contact-info',
    'contact-office',
    'contact-help',
  ];
  const orderedContactSectionKeys = [...fallbackContactSectionOrder].sort((keyA, keyB) => {
    const orderA = sectionsByKey.get(keyA)?.displayOrder;
    const orderB = sectionsByKey.get(keyB)?.displayOrder;

    if (orderA == null && orderB == null) return 0;
    if (orderA == null) return 1;
    if (orderB == null) return -1;
    return orderA - orderB;
  });

  return (
    <div className="bg-slate-50 text-slate-900">
      {isContentError && (
        <div className="bg-amber-50 border-y border-amber-200">
          <div className="max-w-7xl mx-auto px-6 py-3 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-amber-800" role="alert">
              We couldn't load the latest contact details. Showing default information, which may be
              out of date.
            </p>
            <button
              type="button"
              onClick={() => refetchContent()}
              className="text-sm font-semibold text-amber-900 underline underline-offset-2 hover:text-amber-950"
            >
              Retry
            </button>
          </div>
        </div>
      )}

      {orderedContactSectionKeys.map((key) => (
        <Fragment key={key}>{contactSectionRenderers[key]}</Fragment>
      ))}
    </div>
  );
}
