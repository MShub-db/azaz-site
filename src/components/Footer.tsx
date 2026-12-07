import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, NAV_ITEMS, PageId, buildWhatsAppUrl } from '../data/facilityData';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-[#0F2942] text-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <h2 className="font-display text-xl font-bold tracking-tight text-white">
              {BUSINESS_INFO.name}
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-slate-300">
              Commercial chilled storage and cold storage facility operating 13
              temperature-controlled rooms ({BUSINESS_INFO.temperatureRange}) in Sharjah,
              United Arab Emirates.
            </p>
            <div className="pt-2 space-y-2 text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                <span>{BUSINESS_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="hover:text-white underline-offset-4 hover:underline"
                >
                  {BUSINESS_INFO.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                <a
                  href={`tel:${BUSINESS_INFO.phoneDisplay.replace(/[^+\d]/g, '')}`}
                  className="font-mono tabular-nums hover:text-white"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">Navigation</h3>
            <ul className="space-y-2 text-sm text-slate-300">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#/${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h3 className="text-sm font-semibold text-white">Storage Scope & Enquiries</h3>
            <p className="text-sm leading-relaxed text-slate-300">
              Chilled storage suitable for dry fruits, nuts and kernels, chocolates,
              confectionery, and packaged food products subject to product-specific storage
              requirements.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[42px] items-center justify-center rounded-md bg-[#C8102E] px-4 py-2 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#A30D25] cursor-pointer whitespace-nowrap"
              >
                Request a Quotation
              </button>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md border border-slate-500 bg-transparent px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10 whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 text-sky-300" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-700/80 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. Maleha Street, Industrial
            Area 17, Sharjah, UAE.
          </p>
          <p>
            Operating range: <span className="font-mono tabular-nums text-slate-300">-2°C to +5°C</span>{' '}
            &middot; Temperature-controlled chilled storage only (non-frozen).
          </p>
        </div>
      </div>
    </footer>
  );
}
