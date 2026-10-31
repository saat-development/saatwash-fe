import { Mail, MapPin, Phone } from 'lucide-react';
import { FaFacebook, FaLinkedin } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useSiteSettings } from '@/hooks/useSiteSettings';
import { resolveMediaUrl } from '@/api/publicAxios';
import fallbackLogo from '@/assets/images/logo.png';
import { useLanguage } from '@/context/LanguageContext';

// `footerLabels.description` is the bilingual default shown only when the
// admin hasn't set Site Settings' footer text for the visitor's selected
// language (`footerTextEn`/`footerTextKm`).
const footerLabels = {
  en: {
    description:
      'Smart washing machine solutions for homes and businesses, providing reliable service and modern hygiene technology.',
    quickLinks: 'Quick Links',
    privacyPolicy: 'Privacy Policy',
    termsOfService: 'Terms of Service',
    faq: 'FAQ',
    company: 'Company',
    aboutUs: 'About Us',
    services: 'Services',
    contactUs: 'Contact Us',
    rightsReserved: 'All rights reserved.',
  },
  km: {
    description:
      'ដំណោះស្រាយម៉ាស៊ីនបោកគក់ឆ្លាតវៃសម្រាប់ផ្ទះ និងអាជីវកម្ម ដែលផ្តល់សេវាកម្មគួរឱ្យទុកចិត្ត និងបច្ចេកវិទ្យាអនាម័យទំនើប។',
    quickLinks: 'តំណភ្ជាប់រហ័ស',
    privacyPolicy: 'គោលការណ៍ភាពឯកជន',
    termsOfService: 'លក្ខខណ្ឌប្រើប្រាស់',
    faq: 'សំណួរញឹកញាប់',
    company: 'ក្រុមហ៊ុន',
    aboutUs: 'អំពីយើង',
    services: 'សេវាកម្ម',
    contactUs: 'ទាក់ទងមកយើង',
    rightsReserved: 'រក្សាសិទ្ធិគ្រប់យ៉ាង។',
  },
};

const defaultSocialLinks = {
  facebook: 'https://www.facebook.com/saatsdg?_rdc=1&_rdr',
  linkedin: 'https://www.linkedin.com/company/saatcenter/',
};

/** Reads a social link the admin configured in Site Settings, checking a few likely key spellings since socialLinks is free-form. */
function pickSocialLink(
  socialLinks: Record<string, unknown> | undefined,
  keys: string[],
): string | undefined {
  if (!socialLinks) return undefined;

  for (const key of keys) {
    const value = socialLinks[key];
    if (typeof value === 'string' && value.trim().length > 0) {
      return value;
    }
  }

  return undefined;
}

export default function Footer() {
  const { language } = useLanguage();
  const labels = footerLabels[language];
  const { data: siteSettings } = useSiteSettings();
  const logoUrl = resolveMediaUrl(siteSettings?.logoMedia?.url) ?? fallbackLogo;
  const brandName = siteSettings?.brandName ?? 'SAAT Wash';
  const contactEmail = siteSettings?.contactEmail ?? 'contact@saatwash.com';
  const contactPhone = siteSettings?.contactPhone ?? '+855 12 345 678';
  const addressText = siteSettings?.addressText ?? 'Phnom Penh, Cambodia';
  // Prefer the language-specific field; fall back to the deprecated global
  // `footerText` only when the API deployment hasn't rolled out the EN/KM
  // split yet (that field is OMITTED — `undefined` — from the response in
  // that case). A field the new API DOES send, but explicitly `null`
  // (deployed, just no translation set for this language), must NOT fall
  // back to the legacy value — that would show stale/wrong-language copy
  // instead of the intended bilingual default below.
  const localizedFooterText =
    language === 'km' ? siteSettings?.footerTextKm : siteSettings?.footerTextEn;
  const cmsFooterText =
    localizedFooterText !== undefined ? localizedFooterText : siteSettings?.footerText;
  const footerText = cmsFooterText?.trim() || labels.description;
  const facebookUrl =
    pickSocialLink(siteSettings?.socialLinks, ['facebook', 'Facebook']) ??
    defaultSocialLinks.facebook;
  const linkedinUrl =
    pickSocialLink(siteSettings?.socialLinks, ['linkedin', 'LinkedIn']) ??
    defaultSocialLinks.linkedin;

  return (
    <footer className="border-t border-slate-200 bg-blue-50">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          {/* Company */}
          <div>
            <div className="mb-4 flex items-center gap-3">
              <img src={logoUrl} alt={brandName} className="h-10 w-10" />

              <span className="text-xl font-bold text-blue-900">{brandName}</span>
            </div>

            <p className="mb-6 text-base leading-7 text-slate-700">{footerText}</p>

            <div className="flex gap-3">
              <a
                href={facebookUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="rounded-full border border-slate-300 p-2.5 text-slate-900 transition hover:bg-white"
              >
                <FaFacebook size={20} />
              </a>

              <a
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="rounded-full border border-slate-300 p-2.5 text-slate-900 transition hover:bg-white"
              >
                <FaLinkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-xl font-semibold text-blue-900">{labels.quickLinks}</h3>

            <ul className="space-y-3 text-base text-slate-700">
              <li>
                <Link to="/privacy-policy" className="hover:text-blue-700">
                  {labels.privacyPolicy}
                </Link>
              </li>

              <li>
                <Link to="/terms-of-service" className="hover:text-blue-700">
                  {labels.termsOfService}
                </Link>
              </li>

              <li>
                <Link to="/#faq" className="hover:text-blue-700">
                  {labels.faq}
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-4 text-xl font-semibold text-blue-900">{labels.company}</h3>

            <ul className="space-y-3 text-base text-slate-700">
              <li>
                <Link to="/about" className="hover:text-blue-700">
                  {labels.aboutUs}
                </Link>
              </li>

              <li>
                <Link to="/#services" className="hover:text-blue-700">
                  {labels.services}
                </Link>
              </li>

              <li>
                <Link to="/contact" className="hover:text-blue-700">
                  {labels.contactUs}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-xl font-semibold text-blue-900">{labels.contactUs}</h3>

            <div className="space-y-4 text-base text-slate-700">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-blue-700" />
                <span className="min-w-0 break-words">{addressText}</span>
              </div>

              <div className="flex items-start gap-3">
                <Mail size={18} className="mt-0.5 shrink-0 text-blue-700" />
                <span className="min-w-0 break-all">{contactEmail}</span>
              </div>

              <div className="flex items-start gap-3">
                <Phone size={18} className="mt-0.5 shrink-0 text-blue-700" />
                <span className="min-w-0 break-words">{contactPhone}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-10 border-t border-slate-300 pt-6 text-center text-base text-slate-600">
          © {new Date().getFullYear()} {brandName}. {labels.rightsReserved}
        </div>
      </div>
    </footer>
  );
}
