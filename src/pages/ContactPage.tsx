import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { QuotationForm } from '../components/QuotationForm';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/facilityData';

interface ContactPageProps {
  defaultCategory?: string;
}

export function ContactPage({ defaultCategory }: ContactPageProps) {
  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-sky-800">
            Contact Us &middot; Direct Storage Quotations
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0A2240] sm:text-4xl">
            Contact AZAZ Trading LLC & Request a Storage Quotation
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600">
            Reach our management team at our Industrial Area 17 facility in Sharjah by telephone,
            email (<span className="font-semibold text-[#0A2240]">{BUSINESS_INFO.email}</span>),
            WhatsApp, or by completing the quotation form below.
          </p>
        </div>
      </section>

      {/* Contact Info + Quotation Form Split */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Column: Direct Contact Details & WhatsApp CTA */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-6 space-y-5">
                <h2 className="font-display text-xl font-bold text-[#0A2240]">
                  Facility Contact Information
                </h2>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-sky-700" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#0A2240]">Facility Address</p>
                      <p className="mt-0.5 text-slate-600">{BUSINESS_INFO.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-sky-700" aria-hidden="true" />
                    <div className="space-y-1">
                      <p className="font-semibold text-[#0A2240]">Telephone & Mobile</p>
                      <p className="text-slate-700">
                        <span className="text-xs font-medium text-slate-500">Telephone: </span>
                        <a
                          href={`tel:${BUSINESS_INFO.telephoneDisplay}`}
                          className="font-mono tabular-nums font-medium text-slate-800 hover:text-sky-700"
                        >
                          {BUSINESS_INFO.telephoneDisplay}
                        </a>
                      </p>
                      <p className="text-slate-700">
                        <span className="text-xs font-medium text-slate-500">Mobile: </span>
                        <a
                          href={`tel:${BUSINESS_INFO.phoneDisplay.replace(/[^+\d]/g, '')}`}
                          className="font-mono tabular-nums font-medium text-slate-800 hover:text-sky-700"
                        >
                          {BUSINESS_INFO.phoneDisplay}
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-sky-700" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#0A2240]">Management Email</p>
                      <p className="mt-0.5">
                        <a
                          href={`mailto:${BUSINESS_INFO.email}`}
                          className="font-medium text-sky-800 underline underline-offset-4 hover:text-[#0A2240]"
                        >
                          {BUSINESS_INFO.email}
                        </a>
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        All website quotation requests are addressed to this inbox.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-200 pt-5 space-y-3">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Enquire on WhatsApp</span>
                  </a>

                  <a
                    href={BUSINESS_INFO.mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0A2240] transition-colors hover:bg-slate-100"
                  >
                    <ExternalLink className="h-4 w-4 text-sky-700" aria-hidden="true" />
                    <span>Open Location in Google Maps</span>
                  </a>
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-5 text-xs leading-relaxed text-slate-600 space-y-1.5">
                <p className="font-semibold text-[#0A2240]">Operating Hours & Site Visits</p>
                <p className="font-medium text-slate-800">
                  {BUSINESS_INFO.operatingHoursTime} &middot; {BUSINESS_INFO.operatingHoursDays}
                </p>
                <p>
                  Please coordinate ahead via WhatsApp or email before dispatching commercial
                  samples or scheduling a facility walkthrough.
                </p>
              </div>
            </div>

            {/* Right Column: Request a Quotation Form */}
            <div className="lg:col-span-7">
              <div className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
                <div className="mb-6 border-b border-slate-100 pb-4">
                  <h2 className="font-display text-2xl font-bold text-[#0A2240]">
                    Request a Storage Quotation
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    Provide your commodity details and chilled temperature requirements (-2°C to
                    +5°C) for management review.
                  </p>
                </div>

                <QuotationForm defaultCategory={defaultCategory} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps Location Embed */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold text-sky-800">Facility Map & Directions</p>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#0A2240]">
                Maleha Street, Industrial Area 17, Sharjah, UAE
              </h2>
            </div>
            <a
              href={BUSINESS_INFO.mapsQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-800 hover:text-[#0A2240]"
            >
              <span>Get Driving Directions</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="overflow-hidden rounded-lg border border-slate-300 bg-white">
            <iframe
              title="AZAZ Trading LLC — Maleha Street, Industrial Area 17, Sharjah, UAE"
              src={BUSINESS_INFO.mapsEmbedUrl}
              className="h-[360px] w-full border-0 sm:h-[420px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </div>
  );
}
