import {
  ArrowRight,
  CheckCircle2,
  Edit3,
  RotateCcw,
  Thermometer,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { INITIAL_SERVICES, PageId, ServiceItem } from '../data/facilityData';

interface ServicesPageProps {
  onNavigate: (page: PageId) => void;
}

const STORAGE_KEY = 'azaz_management_services_v2';

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [services, setServices] = useState<ServiceItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ServiceItem[];
        if (Array.isArray(parsed) && parsed.length === INITIAL_SERVICES.length) {
          return parsed;
        }
      }
    } catch {
      // Fallback to initial state
    }
    return INITIAL_SERVICES;
  });

  const [managementMode, setManagementMode] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(services));
    } catch {
      // Ignore storage write errors
    }
  }, [services]);

  const toggleServiceStatus = (id: string) => {
    setServices((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: item.status === 'pending' ? 'confirmed' : 'pending',
            }
          : item
      )
    );
  };

  const updateServiceNote = (id: string, note: string) => {
    setServices((prev) =>
      prev.map((item) => (item.id === id ? { ...item, managementNote: note } : item))
    );
  };

  const resetToDefault = () => {
    setServices(INITIAL_SERVICES);
  };

  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-sky-800">
            Our Services &middot; Temperature-Controlled Commercial Storage
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0A2240] sm:text-4xl">
            Chilled Storage Services
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600">
            AZAZ Trading LLC operates temperature-controlled chilled storage across 13 cold rooms
            (-2°C to +5°C) in Sharjah, alongside flexible handling and storage arrangements
            coordinated directly with management.
          </p>
        </div>
      </section>

      {/* Confirmed Core Service */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="rounded-lg border border-sky-200 bg-sky-50/50 p-6 sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-3 max-w-3xl">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-900">
                  <CheckCircle2 className="h-4 w-4 text-sky-700" aria-hidden="true" />
                  <span>Confirmed Facility Operation</span>
                </div>
                <h2 className="font-display text-2xl font-bold text-[#0A2240]">
                  Multi-Room Temperature-Controlled Chilled Storage (-2°C to +5°C)
                </h2>
                <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                  13 cold storage rooms located on Maleha Street, Industrial Area 17, Sharjah.
                  Different rooms operate at different chilled temperature settings within the{' '}
                  <span className="font-mono tabular-nums font-semibold text-[#0A2240]">
                    -2°C to +5°C
                  </span>{' '}
                  range for dry fruits, nuts and kernels, chocolates and confectionery, and
                  packaged food products.
                </p>
              </div>

              <div className="shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#0A2240] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#13355F] cursor-pointer whitespace-nowrap"
                >
                  <span>Enquire About Room Availability</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2 border-t border-sky-200/80 pt-5 text-xs text-slate-600">
              <Thermometer className="h-4 w-4 shrink-0 text-sky-700" aria-hidden="true" />
              <span>Operating Range: -2°C to +5°C across 13 temperature-controlled rooms</span>
            </div>
          </div>
        </div>
      </section>

      {/* 7 Separate Service Sections */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold text-slate-500">
                Service Availability Directory
              </p>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#0A2240] sm:text-3xl">
                Storage & Handling Service Categories
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                Review each service category below and contact AZAD Trading LLC management to
                confirm availability and operational terms for your consignment.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setManagementMode((prev) => !prev)}
                className={`inline-flex min-h-[42px] items-center gap-2 rounded-md border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  managementMode
                    ? 'border-[#0A2240] bg-[#0A2240] text-white'
                    : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
                }`}
              >
                <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {managementMode ? 'Close Management Editor' : 'Management Verification Mode'}
                </span>
              </button>

              {managementMode && (
                <button
                  type="button"
                  onClick={resetToDefault}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset Defaults</span>
                </button>
              )}
            </div>
          </div>

          <div className="mt-8 space-y-6">
            {services.map((service) => {
              const isConfirmed = service.status === 'confirmed';
              return (
                <article
                  key={service.id}
                  id={`service-${service.id}`}
                  className={`rounded-lg border p-6 transition-colors ${
                    isConfirmed
                      ? 'border-sky-200 bg-white'
                      : 'border-slate-200 bg-slate-50/70'
                  }`}
                >
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div className="space-y-2 max-w-3xl">
                      <div className="flex flex-wrap items-center gap-3 text-xs">
                        <span className="font-mono tabular-nums font-semibold text-slate-500">
                          {service.code}.
                        </span>
                        {isConfirmed && (
                          <span className="inline-flex items-center gap-1.5 font-semibold text-sky-800">
                            <CheckCircle2 className="h-4 w-4 text-sky-700" aria-hidden="true" />
                            <span>Confirmed Available by Management</span>
                          </span>
                        )}
                      </div>

                      <h3 className="font-display text-xl font-bold text-[#0A2240]">
                        {service.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-slate-600">
                        {service.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      {managementMode ? (
                        <button
                          type="button"
                          onClick={() => toggleServiceStatus(service.id)}
                          className={`inline-flex min-h-[40px] items-center justify-center rounded-md border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                            isConfirmed
                              ? 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100'
                              : 'border-sky-600 bg-sky-700 text-white hover:bg-sky-800'
                          }`}
                        >
                          {isConfirmed ? 'Unmark Confirmed' : 'Confirm Service Available'}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onNavigate('contact')}
                          className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#0A2240] hover:bg-slate-50 cursor-pointer whitespace-nowrap"
                        >
                          <span>
                            {isConfirmed ? 'Request Quote' : 'Ask Management About Availability'}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 border-t border-slate-200/80 pt-3.5">
                    {managementMode ? (
                      <div>
                        <label
                          htmlFor={`note-${service.id}`}
                          className="block text-xs font-medium text-slate-700"
                        >
                          Management Verification Note (Editable)
                        </label>
                        <input
                          id={`note-${service.id}`}
                          type="text"
                          value={service.managementNote}
                          onChange={(e) => updateServiceNote(service.id, e.target.value)}
                          className="mt-1.5 w-full min-h-[40px] rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 focus:border-sky-600 focus:outline-none focus:ring-1 focus:ring-sky-600"
                        />
                      </div>
                    ) : (
                      <p className="text-xs leading-relaxed text-slate-600">
                        <span className="font-semibold text-slate-800">Details:</span>{' '}
                        {service.managementNote}
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
