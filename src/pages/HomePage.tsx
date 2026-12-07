import {
  ArrowRight,
  Building2,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Package,
  Play,
  Snowflake,
  Thermometer,
} from 'lucide-react';
import { AzazGroupLogo } from '../components/AzazGroupLogo';
import {
  BUSINESS_INFO,
  FACILITY_PHOTOS,
  FACILITY_VIDEO,
  FacilityPhoto,
  PRODUCT_CATEGORIES,
  PageId,
  buildWhatsAppUrl,
} from '../data/facilityData';

interface HomePageProps {
  onNavigate: (page: PageId, defaultCategory?: string) => void;
  onSelectPhoto: (photo: FacilityPhoto) => void;
}

export function HomePage({ onNavigate, onSelectPhoto }: HomePageProps) {
  const heroPhoto = FACILITY_PHOTOS[0];

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-[#F8FAFC] to-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between space-y-8 lg:col-span-7">
              <div className="space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-semibold tracking-wide text-[#0F2942] shadow-2xs">
                  <span className="h-2 w-2 rounded-full bg-[#C8102E]" aria-hidden="true" />
                  <span>Maleha Street, Industrial Area 17 &middot; Sharjah, UAE</span>
                </div>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="shrink-0 rounded-lg border border-slate-200 bg-white p-2 shadow-2xs">
                    <AzazGroupLogo className="h-24 w-24 sm:h-28 sm:w-28" />
                  </div>

                  <h1
                    className="font-display font-bold tracking-tight text-[#0F2942] leading-[1.12]"
                    style={{ fontSize: 'clamp(2rem, 3.6vw, 3.1rem)', textWrap: 'balance' }}
                  >
                    AZAD Trading LLC — Commercial Cold Storage Sharjah
                  </h1>
                </div>

                <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                  AZAD Trading LLC operates 13 temperature-controlled cold storage rooms in
                  Industrial Area 17, Sharjah, maintaining steady chilled temperatures from{' '}
                  <span className="font-mono tabular-nums font-semibold text-[#0F2942]">
                    -2°C to +5°C
                  </span>{' '}
                  for commercial food importers, wholesalers, and distributors across the UAE.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#C8102E] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-[#A30D25] cursor-pointer whitespace-nowrap"
                  >
                    <span>Request Storage Quotation</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-[#0F2942]/20 bg-white px-5 py-3 text-sm font-semibold text-[#0F2942] transition-colors duration-150 hover:bg-slate-50 whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4 text-[#C8102E]" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>

                <p className="text-xs text-slate-500">
                  Direct enquiries:{' '}
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="font-medium text-slate-700 underline underline-offset-4 hover:text-[#0F2942]"
                  >
                    {BUSINESS_INFO.email}
                  </a>{' '}
                  &middot; Temperature-controlled chilled storage only (-2°C to +5°C)
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="group relative h-full min-h-[320px] overflow-hidden rounded-lg border border-slate-200 bg-slate-100 shadow-xs lg:min-h-[420px]">
                <img
                  src={heroPhoto.src}
                  alt={heroPhoto.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-[50%_14%] transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F2942]/90 via-[#0F2942]/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="text-xs font-medium text-sky-200">{heroPhoto.areaLabel}</p>
                  <p className="mt-1 font-display text-base font-semibold">{heroPhoto.title}</p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectPhoto(heroPhoto)}
                      className="text-xs font-semibold text-white underline underline-offset-4 hover:text-sky-200 cursor-pointer"
                    >
                      View Full Facility Photo
                    </button>
                    <span className="text-slate-400" aria-hidden="true">
                      &middot;
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate('facility')}
                      className="text-xs font-semibold text-sky-200 underline underline-offset-4 hover:text-white cursor-pointer"
                    >
                      Explore All 13 Rooms
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width 4-column facility highlights strip */}
          <div className="mt-12 grid grid-cols-1 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-md border border-slate-200 bg-white p-5 shadow-2xs">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#C8102E]">
                <Building2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Chilled Chambers</span>
              </div>
              <p className="mt-2 font-mono tabular-nums text-2xl font-bold text-[#0F2942]">
                13 Rooms
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Separate insulated cold rooms inside our Sharjah warehouse.
              </p>
            </div>

            <div className="rounded-md border border-slate-200 bg-white p-5 shadow-2xs">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#C8102E]">
                <Thermometer className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Operating Range</span>
              </div>
              <p className="mt-2 font-mono tabular-nums text-2xl font-bold text-[#0F2942]">
                -2°C to +5°C
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Temperature-controlled chilled holding (non-frozen).
              </p>
            </div>

            <div className="rounded-md border border-slate-200 bg-white p-5 shadow-2xs">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#C8102E]">
                <Snowflake className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Room Flexibility</span>
              </div>
              <p className="mt-2 font-display text-2xl font-bold text-[#0F2942]">
                Multi-Setting
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Different rooms set to different chilled temperatures as required.
              </p>
            </div>
                         <div className="rounded-md border border-slate-200 bg-slate-50/70 p-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-sky-800">
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Sharjah Location</span>
              </div>
              <p className="mt-2 font-display text-2xl font-bold text-[#0A2240]">
                Industrial 17
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Positioned on Maleha Street for direct commercial freight access.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Facility Operations Video & Chilled Storage Overview */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-[340px] overflow-hidden rounded-lg border border-slate-300 bg-[#0A2240] shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2.5 text-xs text-slate-200">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Play className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                    <span>Facility Operations Video</span>
                  </span>
                  <span className="font-mono tabular-nums text-sky-200">-2°C to +5°C</span>
                </div>
                <video
                  controls
                  playsInline
                  preload="metadata"
                  className="aspect-[9/16] w-full bg-slate-950 object-cover"
                >
                  <source src={FACILITY_VIDEO.src} type="video/mp4" />
                  Your browser does not support embedded video playback.
                </video>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-7">
              <div className="space-y-3">
                <p className="text-xs font-semibold text-sky-800">
                  Real Facility Walkthrough &middot; Maleha Street, Sharjah
                </p>
                <h2 className="font-display text-3xl font-bold tracking-tight text-[#0A2240]">
                  Inside Our Commercial Food Storage Warehouse in Sharjah
                </h2>
                <p className="text-base leading-relaxed text-slate-600">
                  Inspect our operating chilled corridors, insulated cold room doors, multi-tier
                  racking, and yard access in Industrial Area 17. Each of our 13 cold storage
                  rooms is configured for temperature-controlled commercial goods between -2°C
                  and +5°C.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-md border border-slate-200 bg-white p-4">
                  <h3 className="font-display text-sm font-semibold text-[#0A2240]">
                    Independent Room Settings
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    Individual rooms can operate at distinct chilled setpoints within -2°C to
                    +5°C to suit different food product categories.
                  </p>
                </div>

                <div className="rounded-md border border-slate-200 bg-white p-4">
                  <h3 className="font-display text-sm font-semibold text-[#0A2240]">
                    Transparent Specifications
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    Room sizing, pallet allocations, and availability are confirmed directly by
                    management upon enquiry.
                  </p>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-slate-500">
                {FACILITY_VIDEO.note}
              </p>

              <div className="flex flex-wrap gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('facility')}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#0A2240] bg-white px-5 py-2.5 text-sm font-semibold text-[#0A2240] transition-colors hover:bg-sky-50 cursor-pointer"
                >
                  <span>View 13 Rooms & Photo Gallery</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories Section */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold text-sky-800">
                Suitable Chilled Goods &middot; -2°C to +5°C
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#0A2240]">
                Product Categories We Accommodate
              </h2>
              <p className="text-base text-slate-600">
                Tailored for commercial food traders requiring reliable dry fruit cold storage,
                nut storage in Sharjah, chocolate storage in the UAE, and packaged food
                warehousing—subject to product-specific storage requirements.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="inline-flex min-h-[42px] items-center gap-1.5 text-sm font-semibold text-sky-800 hover:text-[#0A2240] cursor-pointer whitespace-nowrap"
            >
              <span>View Suitability Details</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {PRODUCT_CATEGORIES.map((category, index) => (
              <div
                key={category.id}
                className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-6 transition-colors hover:border-sky-300"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-mono tabular-nums font-semibold text-sky-800">
                      0{index + 1}
                    </span>
                    <span className="font-mono tabular-nums">
                      {category.suggestedTempNote}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#0A2240]">
                    {category.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">{category.summary}</p>
                  <ul className="space-y-1.5 pt-1 text-sm text-slate-700">
                    {category.storageGuidance.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-sky-700"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-xs text-slate-500">Subject to packaging review</span>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact', category.name)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A2240] hover:text-sky-700 cursor-pointer"
                  >
                    <span>Enquire for {category.name}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Summary & CTA Band */}
      <section className="bg-[#0A2240] text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <p className="text-xs font-semibold text-sky-300">
                Commercial Chilled Warehousing &middot; Sharjah, UAE
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-white">
                Need Chilled Storage Space in Industrial Area 17, Sharjah?
              </h2>
              <p className="max-w-2xl text-base leading-relaxed text-slate-300">
                Share your product category, required temperature within -2°C to +5°C, estimated
                pallet volume, and expected storage duration. Our management team will confirm room
                availability, service scope, and quotation terms directly.
              </p>
              <div className="flex flex-wrap items-center gap-6 pt-1 text-sm text-slate-300">
                <span className="inline-flex items-center gap-2">
                  <Package className="h-4 w-4 text-sky-300" aria-hidden="true" />
                  <span>13 Chilled Storage Rooms</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <Thermometer className="h-4 w-4 text-sky-300" aria-hidden="true" />
                  <span className="font-mono tabular-nums">-2°C to +5°C</span>
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-sky-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-500 cursor-pointer"
              >
                <span>Request a Quotation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-slate-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 cursor-pointer"
              >
                Review Services & Availability
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
