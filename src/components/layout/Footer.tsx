import {
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#dce6fb]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-10 py-14 md:grid-cols-4">
        {/* Company */}
        <div>
          <div className="mb-4 flex items-center gap-2">
            <img
              src="/logo.png"
              alt="SAAT Wash"
              className="h-8 w-8"
            />

            <span className="text-lg font-bold leading-none text-blue-900">
              SAAT Wash
            </span>
          </div>

          <p className="mb-6 text-gray-700">
            Your trusted source for high‑quality washing machines and reliable cleaning solutions.

          </p>

          <div className="flex gap-4">
            <a
              href="https://www.facebook.com/saatsdg?_rdc=1&_rdr"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="rounded-full p-2 text-black transition hover:bg-white/70 hover:text-gray-800"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full border border-current text-[11px] font-bold leading-none">
                f
              </span>
            </a>

            <a
              href="https://www.linkedin.com/company/saatcenter/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-full p-2 text-black transition hover:bg-white/70 hover:text-gray-800"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full border border-current text-[10px] font-bold leading-none">
                in
              </span>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-4 font-bold text-blue-900">
            Quick Links
          </h3>

          <ul className="space-y-3 text-gray-700">
            <li>
              <Link to="/privacy-policy">Privacy Policy</Link>
            </li>

            <li>
              <Link to="/terms-of-service">Terms of Service</Link>
            </li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="mb-4 font-bold text-blue-900">
            Company
          </h3>

          <ul className="space-y-3 text-gray-700">
            <li>
              <Link to="/sustainability">Sustainability</Link>
            </li>

            <li>
              <Link to="/contact">Contact Us</Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-4 font-bold text-blue-900">
            Contact Us
          </h3>

          <div className="space-y-4 text-gray-700">
            <div className="flex items-center gap-2">
              <MapPin size={18} />
              Phnom Penh, Cambodia
            </div>

            <div className="flex items-center gap-2">
              <Mail size={18} />
              contact@saatwash.com
            </div>

            <div className="flex items-center gap-2">
              <Phone size={18} />
              +855 12 345 678
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}