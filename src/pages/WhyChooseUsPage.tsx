import {
  ArrowRight,
  Building2,
  CheckCircle2,
  HeadphonesIcon,
  MapPin,
  MessageCircle,
  Thermometer,
} from 'lucide-react';
import { BUSINESS_INFO, PageId, buildWhatsAppUrl } from '../data/facilityData';

interface WhyChooseUsPageProps {
  onNavigate: (page: PageId) => void;
}

const ADVANTAGES = [
  {
    code: '01',
    icon: MapPin,
    title: 'Strategic Location on Maleha Street, Industrial Area 17, Sharjah',
    summary:
      'Positioned inside one of Sharjah’s primary commercial logistics corridors with direct access for refrigerated transport serving Sharjah, Dubai, and the wider UAE.',
    bullets: [
      'Accessible commercial yard for incoming containers and delivery trucks',
      'Convenient staging point for food importers and regional wholesale distributors',
      'Clear, verifiable physical location in Industrial Area 17, Sharjah',
    ],
  },
  {
    code: '02',
    icon: Thermometer,
    title: '13 Temperature-Controlled Rooms (-2°C to +5°C)',
    summary:
      'Instead of a single shared warehouse hall, our facility is divided into 13 separate cold storage rooms with independent temperature settings.',
    bullets: [
      'Operating range spanning -2°C to +5°C tailored to chilled food products',
      'Different rooms set to different temperatures to suit dry fruits, nuts, chocolates, or packaged goods',
      'Insulated sliding doors and strip curtains helping protect chamber stability',
    ],
  },
  {
    code: '03',
    icon: Building2,
    title: 'Multi-Room Storage Allocation & Transparent Capacity',
    summary:
      'Our 13-room layout allows management to coordinate room assignments based on your product category, pallet estimate, and expected duration.',
    bullets: [
      'Room-by-room organization supporting distinct commercial accounts',
      'Honest capacity confirmation—exact room dimensions and pallet allocations confirmed directly by management rather than estimated online',
      'Clean racking infrastructure inside chilled chambers',
    ],
  },
  {
    code: '04',
    icon: HeadphonesIcon,
    title: 'Direct Management Communication & Service Clarity',
    summary:
      'Work directly with our Sharjah management team via info@azazgroup.ae or WhatsApp to confirm room availability, scheduling, and quotation terms.',
    bullets: [
      'Direct quotation review based on your product, temperature, pallet count, and duration',
      'Clear communication on confirmed storage capabilities and service scope',
      'Dedicated telephone and WhatsApp contact (+971-50-355-7947)',
    ],
  },
];

export function WhyChooseUsPage({ onNavigate }: WhyChooseUsPageProps) {
  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-sky-800">
            Why Choose Us &middot; {BUSINESS_INFO.name}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0A2240] sm:text-4xl">
            Practical Commercial Advantages for UAE Chilled Supply Chains
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600">
            Businesses seeking cold storage in Sharjah and chilled storage across the UAE rely on
            location convenience, consistent chamber temperatures, flexible room separation, and
            responsive management coordination.
          </p>
        </div>
      </section>

      {/* Four Key Pillars */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {ADVANTAGES.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.code}
                  className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-6 sm:p-8 space-y-5"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono tabular-nums text-xs font-bold text-sky-800">
                        {item.code}.
                      </span>
                      <Icon className="h-5 w-5 text-[#0A2240]" aria-hidden="true" />
                    </div>
                    <h2 className="font-display text-xl font-bold text-[#0A2240]">
                      {item.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-slate-600">{item.summary}</p>
                    <ul className="space-y-2 pt-1 text-sm text-slate-700">
                      {item.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-sky-700"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom Enquiry CTA */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-lg border border-slate-200 bg-[#0A2240] p-8 text-white lg:flex-row lg:items-center">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-display text-2xl font-bold text-white">
                Discuss Your Chilled Storage Requirements with Management
              </h2>
              <p className="text-sm leading-relaxed text-slate-300">
                Request a tailored quotation for dry fruits, nuts, chocolates, or packaged foods
                in our Sharjah facility.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-500 cursor-pointer whitespace-nowrap"
              >
                <span>Request a Quotation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-slate-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 text-sky-300" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
