import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Share2, Globe2, Send } from 'lucide-react';

import { usePublicContent } from '@/hooks/usePublicContent';
import { useLanguage } from '@/context/LanguageContext';
import {
  pickTranslation,
  indexSectionsByPage,
  pickContactInfoItems,
  pickOfficeDetails,
} from '@/lib/content';

const iconMap = { Phone, Mail, MapPin, Clock } as const;
type IconName = keyof typeof iconMap;

function resolveIcon(name: string | undefined, fallback: IconName): IconName {
  return name && name in iconMap ? (name as IconName) : fallback;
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
const defaultSupportEmail = 'support@saatwash.com';

interface ContactOfficeContentJson {
  details?: OfficeDetailItem[];
  mapQuery?: string;
}

export default function Contact() {
  const [copyStatus, setCopyStatus] = useState('');
  const [searchParams] = useSearchParams();
  const [subject, setSubject] = useState(searchParams.get('subject') ?? '');
  const [message, setMessage] = useState(searchParams.get('message') ?? '');

  const { language } = useLanguage();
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
  // Only treat a card as the support email source when it's explicitly
  // tagged icon: 'Mail' AND its value actually looks like an email address —
  // resolveIcon's render-time fallback (defaulting an unrecognized/missing
  // icon to 'Mail') must not leak into this lookup, or a phone/address card
  // with no icon set could get used as the mailto target.
  // Excludes URI delimiters (?, &, =, #, /, :, etc.), not just whitespace,
  // so a value like "support@example.com?cc=attacker@example.com" can't be
  // used as-is to smuggle extra mailto: headers (cc, bcc, body) into the link.
  const isEmailLike = (value: string) =>
    /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(value);
  const supportEmail =
    contactInfo.find((item) => item.icon === 'Mail' && isEmailLike(item.value))?.value ??
    defaultSupportEmail;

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
  const helpTranslation = pickTranslation(sectionsByKey.get('contact-help'), language);
  const helpTitle = helpTranslation?.title ?? "We're Here to Help";
  const helpDescription =
    helpTranslation?.description ??
    'Whether you have questions about our products, need technical support, or want to learn more about SaatWash, our team is here to assist you. We are committed to providing friendly, reliable, and timely support to ensure you have the best experience with our services.';

  const handleCopyLink = async () => {
    try {
      if (!navigator.clipboard) {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(window.location.href);
      setCopyStatus('Contact page link copied to clipboard.');
    } catch {
      setCopyStatus(
        'Unable to copy the contact page link. Please copy the address from your browser.',
      );
    }
  };
  const handleGoHome = () => {
    window.location.href = '/';
  };
  const handleSendInquiry = (e: FormEvent) => {
    e.preventDefault();
    const trimmedMessage = message.trim();
    if (!trimmedMessage) return;

    const params = new URLSearchParams();
    params.set('subject', subject.trim() || 'Support Request');
    params.set('body', trimmedMessage);
    window.location.href = `mailto:${supportEmail}?${params.toString().replace(/\+/g, '%20')}`;
  };

  return (
    <div className="bg-slate-50 text-slate-900">
      <section className="bg-gradient-to-b from-blue-50 to-slate-50 py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-blue-600 font-semibold">
            {heroEyebrow}
          </p>
          <h1 className="mt-3 text-4xl md:text-5xl font-bold text-gray-900">{heroTitle}</h1>
          <p className="mt-4 text-base md:text-lg text-gray-600 leading-8">{heroDescription}</p>
        </div>
      </section>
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
      <section className="pt-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-5">
            {contactInfo.map((item) => {
              const Icon = iconMap[resolveIcon(item.icon, 'Phone')];
              return (
                <div key={item.title} className="bg-white rounded-xl border p-6">
                  <div className="h-11 w-11 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-blue-600" />
                  </div>
                  <p className="text-[11px] uppercase tracking-wider text-blue-600 font-semibold">
                    {item.title}
                  </p>
                  <p className="mt-1 font-semibold text-gray-900">{item.value}</p>
                  <p className="mt-1 text-sm text-gray-500 whitespace-pre-line">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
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
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-5">{helpTitle}</h2>
              <p className="mt-6 text-gray-600 leading-8">{helpDescription}</p>
              <form onSubmit={handleSendInquiry} className="mt-8 space-y-4">
                <div>
                  <label htmlFor="contact-subject" className="text-sm font-semibold text-gray-700">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Support Request"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-slate-700 outline-none focus:border-blue-600"
                  />
                </div>
                <div>
                  <label htmlFor="contact-message" className="text-sm font-semibold text-gray-700">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={4}
                    placeholder="How can we help?"
                    required
                    className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-slate-700 outline-none focus:border-blue-600"
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    type="submit"
                    aria-label="Send inquiry via email"
                    className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 font-semibold text-white transition hover:bg-blue-700"
                  >
                    <Send size={16} />
                    Send Inquiry
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    aria-label="Copy contact page link"
                    className="w-11 h-11 rounded-full border border-slate-300 flex items-center justify-center text-slate-600 hover:bg-blue-600 hover:text-white transition"
                  >
                    <Share2 size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={handleGoHome}
                    aria-label="Visit home page"
                    className="w-11 h-11 rounded-full border border-slate-300 flex items-center justify-center text-slate-600 hover:text-white transition"
                  >
                    <Globe2 size={18} />
                  </button>
                </div>
              </form>
              <p className="sr-only" role="status" aria-live="polite">
                {copyStatus}
              </p>
            </div>
            <div className="flex justify-center lg:justify-end">
              <img
                src="/images/support.png"
                alt="Support agent wearing a headset"
                className="rounded-2xl w-full max-w-md h-auto object-cover shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
