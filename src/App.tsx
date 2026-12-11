import { useEffect, useState } from 'react';
import { CloudVsLocalSection } from './components/CloudVsLocalSection';
import { FaqAndFooter } from './components/FaqAndFooter';
import { FeatureLedgerSection } from './components/FeatureLedgerSection';
import { HeroStage } from './components/HeroStage';
import { Navbar } from './components/Navbar';
import { PlaygroundSection } from './components/PlaygroundSection';
import { PricingSection } from './components/PricingSection';
import { fetchPublicCatalog, getInitialCatalog } from './lib/catalogClient';
import type { PublicCatalogData } from './types/landing';

export function App() {
  const [catalog, setCatalog] = useState<PublicCatalogData>(() => getInitialCatalog());
  const [isLiveSynced, setIsLiveSynced] = useState<boolean>(false);

  useEffect(() => {
    const controller = new AbortController();
    fetchPublicCatalog(controller.signal).then((res) => {
      setCatalog(res.catalog);
      setIsLiveSynced(res.isLiveSynced);
    });
    return () => controller.abort();
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0E131A] text-[#EEF2F6]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#2DD49F] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#062017]"
      >
        Langsung ke isi utama
      </a>

      <div
        aria-hidden="true"
        className="film-grain pointer-events-none fixed inset-0 z-30 opacity-[0.025]"
      />

      <Navbar downloadUrl={catalog.setup_download_url} />

      <main id="main-content">
        <HeroStage
          version={catalog.version}
          setupDownloadUrl={catalog.setup_download_url}
        />

        <PlaygroundSection setupDownloadUrl={catalog.setup_download_url} />

        <FeatureLedgerSection />

        <CloudVsLocalSection />

        <PricingSection
          plans={catalog.plans}
          packages={catalog.packages}
          isLiveSynced={isLiveSynced}
          setupDownloadUrl={catalog.setup_download_url}
        />
      </main>

      <FaqAndFooter
        version={catalog.version}
        setupDownloadUrl={catalog.setup_download_url}
        portableDownloadUrl={catalog.portable_download_url}
      />
    </div>
  );
}

export default App;
