import { AlertTriangle, ArrowRight, CheckCircle2, Thermometer } from 'lucide-react';
import { FACILITY_PHOTOS, FacilityPhoto, PRODUCT_CATEGORIES, PageId } from '../data/facilityData';

interface ProductsPageProps {
  onNavigate: (page: PageId, defaultCategory?: string) => void;
  onSelectPhoto: (photo: FacilityPhoto) => void;
}

export function ProductsPage({ onNavigate, onSelectPhoto }: ProductsPageProps) {
  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-sky-800">
            Products We Store &middot; Chilled Range -2°C to +5°C
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0A2240] sm:text-4xl">
            Suitable Product Categories for Chilled Storage
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600">
            Our Sharjah chilled storage rooms are suited for dry fruits, nuts and kernels,
            chocolates and confectionery, and packaged food products—always subject to
            product-specific storage requirements, commercial packaging integrity, and our
            operating temperature range of -2°C to +5°C.
          </p>
        </div>
      </section>

      {/* Product Categories Detailed Grid */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {PRODUCT_CATEGORIES.map((category, idx) => {
              const photo = FACILITY_PHOTOS[idx % FACILITY_PHOTOS.length];
              return (
                <article
                  key={category.id}
                  className="flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white"
                >
                  <div className="relative h-56 overflow-hidden border-b border-slate-200 bg-slate-100">
                    <img
                      src={photo.src}
                      alt={`${category.name} — ${photo.title}`}
                      referrerPolicy="no-referrer"
                      onClick={() => onSelectPhoto(photo)}
                      className="h-full w-full object-cover object-[50%_75%] cursor-pointer transition-transform duration-300 hover:scale-[1.02]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                    <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white">
                      <span className="font-mono tabular-nums font-semibold">
                        Category 0{idx + 1}
                      </span>
                      <span className="font-mono tabular-nums text-sky-200">-2°C to +5°C</span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 space-y-5">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-xs font-medium text-sky-800">
                        <Thermometer className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span className="font-mono tabular-nums">{category.suggestedTempNote}</span>
                      </div>
                      <h2 className="font-display text-2xl font-bold text-[#0A2240]">
                        {category.name}
                      </h2>
                      <p className="text-sm leading-relaxed text-slate-600">{category.summary}</p>

                      <ul className="space-y-2 pt-2 text-sm text-slate-700">
                        {category.storageGuidance.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-sky-700"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-4 border-t border-slate-100 pt-4">
                      <p className="text-xs leading-relaxed text-slate-500">
                        {category.packagingNote}
                      </p>
                      <button
                        type="button"
                        onClick={() => onNavigate('contact', category.name)}
                        className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-md bg-[#0A2240] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#13355F] cursor-pointer"
                      >
                        <span>Request Quote for {category.name}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Important Storage Limitations & Exclusions */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <AlertTriangle
                className="mt-0.5 h-6 w-6 shrink-0 text-amber-700"
                aria-hidden="true"
              />
              <div className="space-y-3">
                <h2 className="font-display text-xl font-bold text-[#0A2240]">
                  Storage Exclusions & Environmental Conditions
                </h2>
                <p className="text-sm leading-relaxed text-slate-600">
                  To ensure product safety and clear expectations for every client, AZAD Trading
                  LLC enforces operational standards across all 13 rooms:
                </p>
                <div className="pt-2 text-sm text-slate-700">
                  <div className="rounded-md border border-slate-200 bg-slate-50 p-4">
                    <p className="font-semibold text-[#0A2240]">Chilled Range Only (-2°C to +5°C)</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      Deep-frozen storage at -18°C is not offered at this facility.
                    </p>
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
