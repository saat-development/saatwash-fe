import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Heart,
  Sparkles,
  TrendingDown,
  Users,
  Warehouse,
  Waves,
  Settings,
  Zap,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

import { homeData } from '../../lib/mock/home';

const trustItems = [
  'Industrial-grade machines',
  'Smart monitoring and reporting',
  'End-to-end installation support',
];

const faqItems = homeData.faq.map((item, index) => ({
  ...item,
  id: index,
}));

export default function Home() {
  const [activeFaq, setActiveFaq] = useState(0);
  const location = useLocation();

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

  return (
    <div className="bg-[linear-gradient(180deg,#f8fbff_0%,#f6f8fd_42%,#eef4ff_100%)] text-slate-900">
      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-8 lg:py-14">
        <div className="max-w-xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-blue-700">
            <Sparkles size={12} />
            Next-gen industrial care
          </div>

          <h1 className="max-w-lg whitespace-pre-line text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-slate-950 sm:text-5xl lg:text-6xl">
            {homeData.hero.title}
          </h1>

          <p className="mt-4 max-w-lg text-base leading-7 text-slate-600 sm:text-lg">
            {homeData.hero.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/marketplace"
              className="inline-flex items-center gap-2 rounded-full bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_35px_rgba(15,47,109,0.20)] transition hover:-translate-y-0.5 hover:bg-blue-800"
            >
              {homeData.hero.primaryButton}
              <ArrowRight size={16} />
            </Link>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:text-blue-800"
            >
              {homeData.hero.secondaryButton}
            </Link>
          </div>

          <div className="mt-6 grid gap-2 sm:grid-cols-3">
            {trustItems.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 rounded-xl border border-white/80 bg-white/90 px-3 py-2.5 text-sm text-slate-600 shadow-sm backdrop-blur"
              >
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                  <Check size={13} />
                </div>

                <span className="min-w-0 leading-5">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -left-4 top-10 hidden h-24 w-24 rounded-full bg-blue-200/40 blur-3xl lg:block" />

          <div className="absolute -right-4 bottom-6 hidden h-28 w-28 rounded-full bg-cyan-200/40 blur-3xl lg:block" />

          <div className="overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white p-3 shadow-[0_20px_45px_rgba(15,23,42,0.14)]">
            <div className="relative min-h-[460px] overflow-hidden rounded-[1.2rem] bg-[linear-gradient(180deg,#eff6ff_0%,#dbeafe_45%,#93c5fd_100%)]">
              <img
                src={homeData.hero.image}
                alt="SAAT Wash hero machine"
                className="absolute inset-0 h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.05)_0%,rgba(15,23,42,0.12)_100%)]" />

              <div className="absolute left-3 top-3 rounded-lg border border-white/60 bg-white/75 px-3 py-2 backdrop-blur">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Live machine overview
                </p>
              </div>

              <div className="absolute bottom-3 left-3 rounded-lg border border-white/70 bg-white/80 px-3 py-2 shadow-sm backdrop-blur">
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span className="font-semibold text-slate-800">Cycle efficiency</span>

                  <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-blue-700">
                    98%
                  </span>
                </div>

                <div className="mt-1.5 h-1.5 w-36 rounded-full bg-slate-200">
                  <div className="h-1.5 w-[98%] rounded-full bg-blue-700" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="benefits"
        className="scroll-mt-20 mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14"
      >
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-700">
            Benefits of SAAT Wash
          </p>

          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-slate-950 sm:text-4xl">
            Designed to Make Laundry Smarter
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600">
            Our solutions help businesses and property owners improve efficiency, reliability, and
            the overall laundry experience.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {homeData.benefits.map((benefit, index) => {
            const icons = [
              <TrendingDown size={21} />,
              <Users size={21} />,
              <Warehouse size={21} />,
              <Settings size={21} />,
            ];

            return (
              <article
                key={benefit.title}
                className="rounded-[1.4rem] border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  {icons[index]}
                </div>

                <h3 className="mt-4 text-lg font-semibold text-slate-950">{benefit.title}</h3>

                <p className="mt-2 text-sm leading-6 text-slate-600">{benefit.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section id="services" className="scroll-mt-20 mx-auto max-w-6xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="grid gap-4 rounded-[1.6rem] border border-slate-200 bg-white p-4 shadow-[0_16px_45px_rgba(15,23,42,0.05)] md:grid-cols-2">
          {homeData.services.map((service, index) => (
            <article
              key={service.title}
              className="rounded-[1.3rem] border border-slate-200 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                {index === 0 ? <Warehouse size={20} /> : <Waves size={20} />}
              </div>

              <h2 className="text-xl font-semibold tracking-[-0.03em] text-slate-950">
                {service.title}
              </h2>

              <p className="mt-2 max-w-md text-sm leading-6 text-slate-600">
                {service.description}
              </p>

              <ul className="mt-4 space-y-2 text-sm text-slate-700">
                <li className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                    <Check size={13} />
                  </span>

                  <span className="leading-5">Multi-site readiness</span>
                </li>

                <li className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                    <Check size={13} />
                  </span>

                  <span className="leading-5">Professional installation and handover</span>
                </li>
              </ul>

              <Link
                to="/marketplace"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition hover:text-blue-800"
              >
                {index === 0 ? 'Manage Fleet' : 'Shop Collection'}

                <ArrowRight size={14} />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section
        id="how-it-works"
        className="scroll-mt-20 mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14"
      >
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-700">
            How It Works
          </p>

          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-slate-950 sm:text-4xl">
            A Simple Path to Smarter Laundry
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600">
            From understanding your needs to getting your equipment ready, SAAT Wash helps make the
            process simple.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {homeData.howItWorks.map((step, index) => (
            <article
              key={step.title}
              className="relative rounded-[1.4rem] border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-700 text-sm font-bold text-white">
                {String(index + 1).padStart(2, '0')}
              </div>

              <h3 className="mt-4 text-lg font-semibold text-slate-950">{step.title}</h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">{step.description}</p>

              {index < homeData.howItWorks.length - 1 && (
                <div className="absolute right-[-17px] top-11 z-10 hidden h-8 w-8 items-center justify-center rounded-full border border-blue-100 bg-white text-blue-700 shadow-sm lg:flex">
                  <ArrowRight size={13} />
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-5 px-4 py-8 sm:px-6 lg:grid-cols-[0.95fr_1fr] lg:px-8 lg:py-12">
        <div className="relative overflow-hidden rounded-[1.5rem] border border-slate-200 bg-[linear-gradient(160deg,#eff6ff_0%,#ffffff_52%,#dbeafe_100%)] p-4 shadow-[0_14px_40px_rgba(15,23,42,0.07)]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.12),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(14,165,233,0.14),transparent_30%)]" />

          <div className="relative overflow-hidden rounded-[1.2rem] bg-white">
            <img
              src={homeData.about.image}
              alt="About SAAT Wash"
              loading="lazy"
              className="block h-[260px] w-full object-cover sm:h-[300px]"
            />
          </div>

          <div className="relative mt-4 rounded-[1.2rem] border border-white/80 bg-white/90 p-4 shadow-sm backdrop-blur">
            <p className="text-[12px] font-semibold uppercase tracking-[0.24em] text-blue-700">
              Feature spotlight
            </p>

            <h3 className="mt-1.5 text-xl font-semibold text-slate-950">The SAAT One Ultra</h3>

            <p className="mt-1.5 max-w-sm text-base leading-6 text-slate-600">
              A premium solution for homes and smaller facilities that want clean cycles, quiet
              operation, and polished results.
            </p>

            <Link
              to="/marketplace"
              className="mt-3 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-blue-700 shadow-sm ring-1 ring-blue-100"
            >
              Learn More
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>

        <div className="space-y-3 rounded-[1.5rem] border border-slate-200 bg-white p-6 text-center shadow-[0_14px_40px_rgba(15,23,42,0.05)]">
          <h2 className="text-3xl font-semibold tracking-[-0.04em] text-slate-950">
            {homeData.about.title}
          </h2>

          <p className="text-base leading-7 text-slate-600">{homeData.about.description}</p>

          <div className="grid gap-3 pt-4 sm:grid-cols-2">
            <div className="rounded-[1.2rem] bg-blue-700 p-4 text-white">
              <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600">
                <Heart size={20} />
              </div>

              <h3 className="text-xl font-semibold">{homeData.about.features[0].title}</h3>

              <p className="mt-2 text-sm leading-6 text-blue-100">
                {homeData.about.features[0].description}
              </p>
            </div>

            <div className="rounded-[1.2rem] bg-slate-200 p-4">
              <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-slate-300 text-slate-600">
                <Zap size={20} />
              </div>

              <h3 className="text-xl font-semibold text-slate-900">
                {homeData.about.features[1].title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-700">
                {homeData.about.features[1].description}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="faq"
        className="scroll-mt-20 mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14"
      >
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-700">
            Frequently Asked Questions
          </p>

          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-slate-950 sm:text-4xl">
            Everything You Need to Know
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600">
            Find answers to common questions about SAAT Wash services, machines, installation, and
            support.
          </p>
        </div>

        <div className="mt-8 space-y-3">
          {faqItems.map((item) => {
            const open = item.id === activeFaq;
            const answerId = `faq-answer-${item.id}`;
            const buttonId = `faq-question-${item.id}`;

            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-[1.1rem] border border-slate-200 bg-white shadow-sm"
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={open}
                  aria-controls={answerId}
                  onClick={() => setActiveFaq(open ? -1 : item.id)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
                >
                  <span>{item.question}</span>

                  <ChevronDown
                    size={16}
                    className={`shrink-0 text-slate-400 transition ${open ? 'rotate-180' : ''}`}
                  />
                </button>

                {open ? (
                  <div
                    id={answerId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-5 pb-5 text-sm leading-7 text-slate-600"
                  >
                    {item.answer}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="rounded-[1.7rem] bg-[#0f3f9f] px-5 py-12 text-center text-white shadow-[0_24px_60px_rgba(15,63,159,0.22)] sm:px-8">
          <div className="mx-auto max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-200">
              Ready to get started?
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
              {homeData.cta.title}
            </h2>

            <p className="mt-4 text-sm leading-7 text-white/75 sm:text-base">
              {homeData.cta.description}
            </p>

            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#0f3f9f] transition hover:-translate-y-0.5 hover:bg-blue-50"
              >
                {homeData.cta.button1}
                <ArrowRight size={15} />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
              >
                {homeData.cta.button2}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
