import { ArrowRight, Camera, Maximize2, Play } from 'lucide-react';
import {
  BUSINESS_INFO,
  FACILITY_PHOTOS,
  FACILITY_VIDEO,
  FacilityPhoto,
  PageId,
} from '../data/facilityData';

interface FacilityPageProps {
  onNavigate: (page: PageId) => void;
  onSelectPhoto: (photo: FacilityPhoto) => void;
}

export function FacilityPage({ onNavigate, onSelectPhoto }: FacilityPageProps) {
  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-[#0F2942]">
            <span className="h-2 w-2 rounded-full bg-[#C8102E]" aria-hidden="true" />
            <span>Our Facility &middot; {BUSINESS_INFO.address}</span>
          </div>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0F2942] sm:text-4xl">
            13 Temperature-Controlled Cold Storage Rooms (-2°C to +5°C)
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600">
            Inspect our Sharjah commercial cold storage facility through genuine on-site
            photographs and our operations walkthrough video. Different rooms operate at
            different temperature settings within our -2°C to +5°C chilled range.
          </p>
        </div>
      </section>

      {/* Genuine Facility Photographs Gallery */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C8102E]">
                <Camera className="h-4 w-4" aria-hidden="true" />
                <span>Genuine Facility Photographs</span>
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#0F2942] sm:text-3xl">
                Inside AZAD Trading LLC, Industrial Area 17
              </h2>
            </div>
            <p className="text-xs text-slate-500">
              Click any photograph to view full resolution.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FACILITY_PHOTOS.map((photo) => (
              <figure
                key={photo.id}
                className="group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-2xs transition-colors hover:border-[#0F2942]"
              >
                <button
                  type="button"
                  onClick={() => onSelectPhoto(photo)}
                  className="relative aspect-[3/4] w-full overflow-hidden bg-slate-100 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C8102E]"
                >
                  <img
                    src={photo.src}
                    alt={photo.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-md bg-slate-950/70 text-white opacity-90 transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
                <figcaption className="flex flex-1 flex-col justify-between p-4 space-y-2 border-t border-slate-200">
                  <div>
                    <p className="text-xs font-medium text-[#C8102E]">{photo.areaLabel}</p>
                    <h3 className="mt-1 font-display text-sm font-bold text-[#0F2942]">
                      {photo.title}
                    </h3>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600">{photo.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Facility Video Walkthrough */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-[340px] overflow-hidden rounded-lg border border-slate-300 bg-[#0F2942] shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2.5 text-xs text-slate-200">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Play className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                    <span>Facility Walkthrough</span>
                  </span>
                  <span className="font-mono tabular-nums text-sky-200">Sharjah Ind. 17</span>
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
                <p className="text-xs font-semibold text-[#C8102E]">
                  Video Tour &middot; Chilled Units & Loading Yard
                </p>
                <h2 className="font-display text-2xl font-bold text-[#0F2942] sm:text-3xl">
                  {FACILITY_VIDEO.title}
                </h2>
                <p className="text-base leading-relaxed text-slate-600">
                  Watch our on-site video showing palletized chilled storage corridors,
                  insulated blue cold room sliding doors, forklift handling inside the bays, and
                  refrigerated vehicle access along Maleha Street in Industrial Area 17, Sharjah.
                </p>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-3 text-sm text-slate-700 shadow-2xs">
                <h3 className="font-display text-base font-bold text-[#0F2942]">
                  Confirmed Facility Specifications
                </h3>
                <ul className="space-y-2">
                  <li className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="text-slate-600">Number of Cold Storage Rooms</span>
                    <span className="font-mono tabular-nums font-semibold text-[#0F2942]">
                      13 Rooms
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="text-slate-600">Operating Temperature Range</span>
                    <span className="font-mono tabular-nums font-semibold text-[#0F2942]">
                      -2°C to +5°C
                    </span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span className="text-slate-600">Room Temperature Control</span>
                    <span className="font-semibold text-[#0F2942]">
                      Independent per Room
                    </span>
                  </li>
                </ul>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-[#C8102E] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#A30D25] cursor-pointer whitespace-nowrap"
                >
                  <span>Enquire About Room Availability</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <p className="text-xs leading-relaxed text-slate-500">
                Note: This facility provides chilled temperature-controlled storage (-2°C to +5°C) only and does not offer sub-zero deep-freezing.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
