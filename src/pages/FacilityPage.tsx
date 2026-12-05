import { ArrowRight, Camera, Maximize2, Play, Thermometer } from 'lucide-react';
import { useState } from 'react';
import {
  BUSINESS_INFO,
  FACILITY_PHOTOS,
  FACILITY_VIDEO,
  FacilityPhoto,
  PageId,
  STORAGE_ROOMS,
} from '../data/facilityData';

interface FacilityPageProps {
  onNavigate: (page: PageId) => void;
  onSelectPhoto: (photo: FacilityPhoto) => void;
}

const TEMP_FILTERS = [
  'All 13 Rooms',
  '-2°C to +1°C',
  '0°C to +3°C',
  '+2°C to +5°C',
  '-2°C to +5°C (Configurable)',
];

export function FacilityPage({ onNavigate, onSelectPhoto }: FacilityPageProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>('All 13 Rooms');

  const filteredRooms =
    selectedFilter === 'All 13 Rooms'
      ? STORAGE_ROOMS
      : STORAGE_ROOMS.filter((r) => r.temperatureRange === selectedFilter);

  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-sky-800">
            Our Facility &middot; {BUSINESS_INFO.address}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0A2240] sm:text-4xl">
            13 Temperature-Controlled Cold Storage Rooms (-2°C to +5°C)
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600">
            Inspect our Sharjah commercial cold storage facility through genuine on-site
            photographs, our operations walkthrough video, and our 13-room chilled storage
            directory. Different rooms operate at different temperature settings within our -2°C
            to +5°C chilled range.
          </p>
        </div>
      </section>

      {/* Genuine Facility Photographs Gallery */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-800">
                <Camera className="h-4 w-4" aria-hidden="true" />
                <span>Genuine Facility Photographs</span>
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#0A2240] sm:text-3xl">
                Inside AZAZ Trading LLC, Industrial Area 17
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
                className="group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white transition-colors hover:border-sky-400"
              >
                <button
                  type="button"
                  onClick={() => onSelectPhoto(photo)}
                  className="relative aspect-[3/4] w-full overflow-hidden bg-slate-100 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-700"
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
                    <p className="text-xs font-medium text-sky-800">{photo.areaLabel}</p>
                    <h3 className="mt-1 font-display text-sm font-bold text-[#0A2240]">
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
              <div className="w-full max-w-[340px] overflow-hidden rounded-lg border border-slate-300 bg-[#0A2240]">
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
                <p className="text-xs font-semibold text-sky-800">
                  Video Tour &middot; Chilled Units & Loading Yard
                </p>
                <h2 className="font-display text-2xl font-bold text-[#0A2240] sm:text-3xl">
                  {FACILITY_VIDEO.title}
                </h2>
                <p className="text-base leading-relaxed text-slate-600">
                  Watch our on-site video showing palletized chilled storage corridors,
                  insulated blue cold room sliding doors, forklift handling inside the bays, and
                  refrigerated vehicle access along Maleha Street in Industrial Area 17, Sharjah.
                </p>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-3 text-sm text-slate-700">
                <h3 className="font-display text-base font-bold text-[#0A2240]">
                  Confirmed Facility Specifications
                </h3>
                <ul className="space-y-2">
                  <li className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="text-slate-600">Number of Cold Storage Rooms</span>
                    <span className="font-mono tabular-nums font-semibold text-[#0A2240]">
                      13 Rooms
                    </span>
                  </li>
                  <li className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="text-slate-600">Operating Temperature Range</span>
                    <span className="font-mono tabular-nums font-semibold text-[#0A2240]">
                      -2°C to +5°C
                    </span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span className="text-slate-600">Room Temperature Control</span>
                    <span className="font-semibold text-[#0A2240]">
                      Independent per Room
                    </span>
                  </li>
                </ul>
              </div>

              <p className="text-xs leading-relaxed text-slate-500">
                Note: This facility confirms 13 operational cold storage rooms in the -2°C to +5°C
                range. Exact room dimensions, pallet capacities, and service terms are confirmed
                directly by management upon enquiry.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 13 Cold Storage Rooms Directory */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold text-sky-800">
                Chilled Chamber Directory &middot; Rooms 01 to 13
              </p>
              <h2 className="font-display text-2xl font-bold text-[#0A2240] sm:text-3xl">
                13 Temperature-Controlled Storage Rooms
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                Each room operates within the -2°C to +5°C range and can be set to distinct
                chilled temperatures. Filter by temperature setting profile below.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter rooms by temperature profile"
              className="flex flex-wrap gap-1.5 rounded-lg bg-slate-100 p-1"
            >
              {TEMP_FILTERS.map((filter) => {
                const active = selectedFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setSelectedFilter(filter)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-[#0A2240] shadow-xs font-semibold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredRooms.map((room) => (
              <div
                key={room.roomNumber}
                className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-5 space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono tabular-nums text-xs font-bold text-sky-800">
                      {room.roomNumber}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono tabular-nums text-xs font-semibold text-[#0A2240]">
                      <Thermometer className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
                      {room.temperatureRange}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0A2240]">
                    {room.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-600">
                    {room.configurationNote}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-lg border border-slate-200 bg-slate-50 p-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-lg font-bold text-[#0A2240]">
                Confirm Current Room Occupancy & Sizing
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Contact AZAZ Trading LLC management to verify which of the 13 rooms match your
                pallet count and target temperature.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0A2240] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#13355F] cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Check Room Availability</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
