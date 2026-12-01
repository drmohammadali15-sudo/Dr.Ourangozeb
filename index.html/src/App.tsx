import { useCallback, useEffect, useState } from 'react';
import { Navbar, type ActivePage } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { TreatmentsSection } from './components/TreatmentsSection';
import { HomeVideosSection, VideosPage } from './components/VideosSection';
import { GallerySection } from './components/GallerySection';
import { ChamberSection } from './components/ChamberSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';

function getInitialPage(): ActivePage {
  if (typeof window !== 'undefined' && window.location.hash === '#videos') {
    return 'videos';
  }
  return 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>(getInitialPage);

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#videos') {
        setActivePage('videos');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigatePage = useCallback((page: ActivePage, sectionId?: string) => {
    if (page === 'videos') {
      setActivePage('videos');
      if (window.location.hash !== '#videos') {
        window.history.replaceState(null, '', '#videos');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setActivePage('home');
    const targetHash = sectionId && sectionId !== 'top' ? `#${sectionId}` : '';
    window.history.replaceState(null, '', targetHash || window.location.pathname);

    if (!sectionId || sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Wait a frame so Home sections mount before scrolling when returning from Page 2
    window.requestAnimationFrame(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FBFBF9] text-[#0B1F2A]">
      <Navbar activePage={activePage} onNavigatePage={handleNavigatePage} />

      <main>
        {activePage === 'videos' ? (
          <VideosPage onBackHome={(sectionId) => handleNavigatePage('home', sectionId)} />
        ) : (
          <>
            {/* 1st Landing Screen: Prominent Doctor Portrait & Proposition */}
            <HeroSection onOpenVideosPage={() => handleNavigatePage('videos')} />
            {/* 2nd Landing Screen: Embedded Health Guidance Videos */}
            <HomeVideosSection onOpenVideosPage={() => handleNavigatePage('videos')} />
            <AboutSection />
            <TreatmentsSection />
            <GallerySection />
            <ChamberSection />
            <FaqSection />
          </>
        )}
      </main>

      <Footer onNavigatePage={handleNavigatePage} />
    </div>
  );
}
