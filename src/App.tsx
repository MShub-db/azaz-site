import { MessageCircle } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { MediaModal } from './components/MediaModal';
import {
  FacilityPhoto,
  NAV_ITEMS,
  PageId,
  buildWhatsAppUrl,
} from './data/facilityData';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { FacilityPage } from './pages/FacilityPage';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ServicesPage } from './pages/ServicesPage';
import { WhyChooseUsPage } from './pages/WhyChooseUsPage';

function parseHashToPage(hash: string): PageId {
  const cleaned = hash.replace(/^#\/?/, '').trim().toLowerCase();
  const match = NAV_ITEMS.find((item) => item.id === cleaned);
  return match ? match.id : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() =>
    parseHashToPage(window.location.hash)
  );
  const [defaultProductCategory, setDefaultProductCategory] = useState<string | undefined>(
    undefined
  );
  const [selectedPhoto, setSelectedPhoto] = useState<FacilityPhoto | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(parseHashToPage(window.location.hash));
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const navMeta = NAV_ITEMS.find((item) => item.id === currentPage);
    if (navMeta) {
      document.title = navMeta.pageTitle;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', navMeta.metaDescription);
      }
    }
  }, [currentPage]);

  const handleNavigate = useCallback((page: PageId, category?: string) => {
    setDefaultProductCategory(category);
    setCurrentPage(page);
    window.location.hash = `#/${page}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Header currentPage={currentPage} onNavigate={(page) => handleNavigate(page)} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage onNavigate={handleNavigate} onSelectPhoto={setSelectedPhoto} />
        )}
        {currentPage === 'about' && (
          <AboutPage onNavigate={handleNavigate} onSelectPhoto={setSelectedPhoto} />
        )}
        {currentPage === 'services' && <ServicesPage onNavigate={handleNavigate} />}
        {currentPage === 'products' && (
          <ProductsPage onNavigate={handleNavigate} onSelectPhoto={setSelectedPhoto} />
        )}
        {currentPage === 'facility' && (
          <FacilityPage onNavigate={handleNavigate} onSelectPhoto={setSelectedPhoto} />
        )}
        {currentPage === 'why-choose-us' && <WhyChooseUsPage onNavigate={handleNavigate} />}
        {currentPage === 'contact' && (
          <ContactPage defaultCategory={defaultProductCategory} />
        )}
      </main>

      <Footer onNavigate={(page) => handleNavigate(page)} />

      {/* Compact WhatsApp quick-action button */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Enquiry — AZAZ Trading LLC"
        className="fixed bottom-5 right-5 z-30 inline-flex h-12 items-center gap-2 rounded-md border border-emerald-800 bg-emerald-700 px-4 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
      </a>

      <MediaModal photo={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
    </div>
  );
}
