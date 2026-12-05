import { ArrowRight, Building2, CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO, FACILITY_PHOTOS, FacilityPhoto, PageId } from '../data/facilityData';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
  onSelectPhoto: (photo: FacilityPhoto) => void;
}

export function AboutPage({ onNavigate, onSelectPhoto }: AboutPageProps) {
  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-sky-800">
            About Us &middot; {BUSINESS_INFO.name}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0A2240] sm:text-4xl">
            Commercial Chilled Storage Operations in Sharjah
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600">
            {BUSINESS_INFO.name} operates a commercial chilled storage and cold storage facility on
            Maleha Street in Industrial Area 17, Sharjah, United Arab Emirates, serving food
            importers, distributors, and trading businesses requiring steady temperature-controlled
            storage between -2°C and +5°C.
          </p>
        </div>
      </section>

      {/* Company Background & Facility Overview */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-7">
              <div className="space-y-3">
                <h2 className="font-display text-2xl font-bold text-[#0A2240]">
                  Company Background & Corporate Details
                </h2>
                <p className="text-base leading-relaxed text-slate-600">
                  Established to support regional wholesale food trade and chilled supply chains
                  in the UAE, {BUSINESS_INFO.name} provides commercial cold room storage at a
                  single dedicated Industrial Area 17 address. Rather than publishing unverified
                  historical claims, our management team provides verified corporate registration,
                  trade licence copies, and room specifications directly during onboarding.
                </p>
              </div>

              {/* Transparent Placeholder Table for Management-Confirmed Corporate Records */}
              <div className="overflow-hidden rounded-lg border border-slate-200">
                <div className="border-b border-slate-200 bg-slate-50 px-5 py-3">
                  <h3 className="text-sm font-semibold text-[#0A2240]">
                    Facility & Corporate Reference Summary
                  </h3>
                </div>
                <dl className="divide-y divide-slate-200 text-sm">
                  <div className="grid grid-cols-1 gap-1 px-5 py-3.5 sm:grid-cols-3">
                    <dt className="font-medium text-slate-500">Registered Business Name</dt>
                    <dd className="font-semibold text-slate-900 sm:col-span-2">
                      {BUSINESS_INFO.name}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 px-5 py-3.5 sm:grid-cols-3">
                    <dt className="font-medium text-slate-500">Facility Address</dt>
                    <dd className="text-slate-900 sm:col-span-2">{BUSINESS_INFO.address}</dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 px-5 py-3.5 sm:grid-cols-3">
                    <dt className="font-medium text-slate-500">Confirmed Rooms</dt>
                    <dd className="font-mono tabular-nums text-slate-900 sm:col-span-2">
                      13 Temperature-Controlled Rooms (-2°C to +5°C)
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="space-y-3">
                <h2 className="font-display text-2xl font-bold text-[#0A2240]">
                  Our Business Commitment
                </h2>
                <p className="text-base leading-relaxed text-slate-600">
                  We focus on straightforward commercial reliability: clean storage chambers,
                  consistent temperature regulation across our -2°C to +5°C chilled range, and
                  transparent communication regarding what our facility does and does not support.
                </p>
                <ul className="space-y-2.5 pt-2 text-sm text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-sky-700"
                      aria-hidden="true"
                    />
                    <span>
                      Dedicated 13-room infrastructure allowing separate temperature settings within
                      the -2°C to +5°C range.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-sky-700"
                      aria-hidden="true"
                    />
                    <span>
                      Direct access to facility management at{' '}
                      <span className="font-medium text-[#0A2240]">{BUSINESS_INFO.email}</span>{' '}
                      for availability verification and bespoke quotations.
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
                <img
                  src={FACILITY_PHOTOS[1].src}
                  alt={FACILITY_PHOTOS[1].title}
                  referrerPolicy="no-referrer"
                  className="aspect-[3/4] w-full object-cover cursor-pointer"
                  onClick={() => onSelectPhoto(FACILITY_PHOTOS[1])}
                />
                <div className="border-t border-slate-200 p-4 space-y-2">
                  <p className="text-xs font-medium text-sky-800">
                    {FACILITY_PHOTOS[1].areaLabel}
                  </p>
                  <p className="text-sm text-slate-600">{FACILITY_PHOTOS[1].caption}</p>
                  <button
                    type="button"
                    onClick={() => onSelectPhoto(FACILITY_PHOTOS[1])}
                    className="text-xs font-semibold text-[#0A2240] underline underline-offset-4 hover:text-sky-700 cursor-pointer"
                  >
                    Inspect Full Image
                  </button>
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50 p-6 space-y-4">
                <div className="flex items-center gap-2.5 text-[#0A2240]">
                  <ShieldCheck className="h-5 w-5 text-sky-700" aria-hidden="true" />
                  <h3 className="font-display text-base font-bold">Arrange a Site Inspection</h3>
                </div>
                <p className="text-sm leading-relaxed text-slate-600">
                  Prospective commercial clients are welcome to inspect our Industrial Area 17 cold
                  rooms prior to confirming storage allocation.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#0A2240] px-4 py-2 text-sm font-semibold text-white hover:bg-[#13355F] cursor-pointer"
                  >
                    <span>Contact Management</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('facility')}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100 cursor-pointer"
                  >
                    <Building2 className="h-4 w-4 text-sky-700" aria-hidden="true" />
                    <span>View 13 Rooms</span>
                  </button>
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-5 text-sm text-slate-600">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-700" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#0A2240]">{BUSINESS_INFO.address}</p>
                    <p className="mt-1.5 text-xs font-medium text-slate-700">
                      {BUSINESS_INFO.operatingHoursTime}
                    </p>
                    <p className="text-xs text-slate-600">{BUSINESS_INFO.operatingHoursDays}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
