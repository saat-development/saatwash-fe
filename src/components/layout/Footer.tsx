import {
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { FaFacebook, FaLinkedin } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-blue-50">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          {/* Company */}
          <div>
            <div className="mb-4 flex items-center gap-3">
              <img
                src="/logo.png"
                alt="SAAT Wash"
                className="h-10 w-10"
              />

              <span className="text-xl font-bold text-blue-900">
                SAAT Wash
              </span>
            </div>

            <p className="mb-6 text-base leading-7 text-slate-700">
              Smart washing machine solutions for homes and businesses,
              providing reliable service and modern hygiene technology.
            </p>

            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/saatsdg?_rdc=1&_rdr"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="rounded-full border border-slate-300 p-2.5 text-slate-900 transition hover:bg-white"
              >
                <FaFacebook size={20} />
              </a>

              <a
                href="https://www.linkedin.com/company/saatcenter/"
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
            <h3 className="mb-4 text-xl font-semibold text-blue-900">
              Quick Links
            </h3>

            <ul className="space-y-3 text-base text-slate-700">
              <li>
                <Link
                  to="/privacy-policy"
                  className="hover:text-blue-700"
                >
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link
                  to="/terms-of-service"
                  className="hover:text-blue-700"
                >
                  Terms of Service
                </Link>
              </li>

              <li>
                <Link
                  to="/#faq"
                  className="hover:text-blue-700"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-4 text-xl font-semibold text-blue-900">
              Company
            </h3>

            <ul className="space-y-3 text-base text-slate-700">
              <li>
                <Link
                  to="/about"
                  className="hover:text-blue-700"
                >
                  About Us
                </Link>
              </li>

              <li>
                <Link
                  to="/#services"
                  className="hover:text-blue-700"
                >
                  Services
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="hover:text-blue-700"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-xl font-semibold text-blue-900">
              Contact Us
            </h3>

            <div className="space-y-4 text-base text-slate-700">
              <div className="flex items-start gap-3">
                <MapPin
                  size={18}
                  className="mt-0.5 text-blue-700"
                />
                <span>Phnom Penh, Cambodia</span>
              </div>

              <div className="flex items-start gap-3">
                <Mail
                  size={18}
                  className="mt-0.5 text-blue-700"
                />
                <span>contact@saatwash.com</span>
              </div>

              <div className="flex items-start gap-3">
                <Phone
                  size={18}
                  className="mt-0.5 text-blue-700"
                />
                <span>+855 12 345 678</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-10 border-t border-slate-300 pt-6 text-center text-base text-slate-600">
          © {new Date().getFullYear()} SAAT Wash. All rights reserved.
        </div>
      </div>
    </footer>
  );
}