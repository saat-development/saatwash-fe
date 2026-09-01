import { useState, useEffect, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Share2, Globe2, Settings } from 'lucide-react';

const iconMap = { Phone, Mail, MapPin, Clock } as const;
type IconName = keyof typeof iconMap;

interface ContactInfoItem {
  icon: IconName;
  title: string;
  value: string;
  description: string;
}
interface OfficeDetailItem {
  icon: IconName;
  title: string;
  lines: string[];
}
interface ContactPageData {
  contactInfo: ContactInfoItem[];
  officeDetails: OfficeDetailItem[];
  mapQuery: string;
}

const MOCK_DATA: ContactPageData = {
  contactInfo: [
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
  ],
  officeDetails: [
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
  ],
  mapQuery: 'Saat R&D Center, Phnom Penh, Cambodia',
};

async function getContactPageData(): Promise<ContactPageData> {
  return MOCK_DATA;
}

export default function Contact() {
  const [searchParams] = useSearchParams();
  const [copyStatus, setCopyStatus] = useState('');
  const [subject, setSubject] = useState(() => searchParams.get('subject') ?? '');
  const [message, setMessage] = useState(() => searchParams.get('message') ?? '');

  const [data, setData] = useState<ContactPageData | null>(null);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    getContactPageData()
      .then((result) => {
        if (!cancelled) setData(result);
      })
      .catch(() => {
        if (!cancelled) {
          setData(MOCK_DATA);
          setLoadError(true);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);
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
  const handleEmailSupport = () => {
    window.location.href = 'mailto:support@saatwash.com?subject=Support%20Request';
  };
  const handleInquirySubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const mailto = new URLSearchParams({ subject: subject, body: message });
    window.location.href = `mailto:support@saatwash.com?${mailto.toString()}`;
  };
  if (!data) {
    return (
      <div className="bg-slate-50 min-h-[50vh] flex items-center justify-center text-slate-500">
        Loading contact information...
      </div>
    );
  }
  const { contactInfo, officeDetails, mapQuery } = data;
  const mapEmbedSrc = `https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`;

  return (
    <div className="bg-slate-50 text-slate-900">
      {loadError && (
        <div className="bg-amber-50 text-amber-800 text-xs text-center py-2">
          Showing default contact info - live data unavailable.
        </div>
      )}
      <section className="bg-gradient-to-b from-blue-50 to-slate-50 py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-blue-600 font-semibold">
            Get in Touch
          </p>
          <h1 className="mt-3 text-4xl md:text-5xl font-bold text-gray-900">Contact Information</h1>
          <p className="mt-4 text-base md:text-lg text-gray-600 leading-8">
            Have a question or need assistance? Our team is here to help with product inquiries,
            technical support, and general questions. Contact us today, and we'll respond as quickly
            as possible.
          </p>
        </div>
      </section>
      <section className="pt-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-5">
            {contactInfo.map((item) => {
              const Icon = iconMap[item.icon];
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
                Office Details
              </p>
              <h2 className="mt-2 text-3xl md:text-4xl font-bold text-gray-900">
                Visit Our Office
              </h2>
              <p className="mt-4 text-gray-600 leading-7">
                We'd love to meet you and discuss your smart laundry needs.
              </p>
              <div className="mt-8 space-y-6">
                {officeDetails.map((item) => {
                  const Icon = iconMap[item.icon];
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
          <form
            onSubmit={handleInquirySubmit}
            className="mx-auto mt-12 max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
          >
            <h2 className="text-2xl font-bold text-slate-900">Send an Inquiry</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Tell us what you need and your email app will open with your inquiry ready to send.
            </p>
            <label
              className="mt-6 block text-sm font-semibold text-slate-700"
              htmlFor="inquiry-subject"
            >
              Subject
            </label>
            <input
              id="inquiry-subject"
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
              required
              className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring:blue-100"
            />
            <label
              className="mt-5 block text-sm font-semibold text-slate-700"
              htmlFor="inquiry-message"
            >
              Message
            </label>
            <textarea
              id="inquiry-message"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              required
              rows={7}
              className="mt-2 w-full resize-y rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
            <button
              type="submit"
              className="mt-6 inline-flex rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800"
            >
              Email Inquiry
            </button>
          </form>
        </div>
      </section>
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-5">
                We're Here to Help
              </h2>
              <p className="mt-6 text-gray-600 leading-8">
                Whether you have questions about our products, need technical support, or want to
                learn more about SaatWash, our team is here to assist you. We are committed to
                providing friendly, reliable, and timely support to ensure you have the best
                experience with our services.
              </p>
              <div className="flex gap-3 mt-8">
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
                <button
                  type="button"
                  onClick={handleEmailSupport}
                  aria-label="Email support"
                  className="w-11 h-11 rounded-full border border-slate-300 flex items-center justify-center text-slate-600 hover:bg-blue-600 hover:text-white transition"
                >
                  <Settings size={18} />
                </button>
              </div>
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
