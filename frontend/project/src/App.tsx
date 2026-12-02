import { useState } from 'react';
import Sidebar, { type PageId } from '@/components/Sidebar';
import Topbar from '@/components/Topbar';
import OverviewPage from '@/pages/OverviewPage';
import PredictorPage from '@/pages/PredictorPage';
import AnalyticsPage from '@/pages/AnalyticsPage';
import AboutPage from '@/pages/AboutPage';
import SettingsPage from '@/pages/SettingsPage';

const VALID_PAGES: PageId[] = ['overview', 'predictor', 'analytics', 'about', 'settings'];

function initialPage(): PageId {
  const hash = window.location.hash.replace('#/', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'overview';
}

export default function App() {
  const [page, setPage] = useState<PageId>(initialPage);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigate = (next: PageId) => {
    setPage(next);
    setMobileOpen(false);
    window.location.hash = `#/${next}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen">
      <Sidebar
        activePage={page}
        onNavigate={navigate}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />
      <div className="lg:pl-[270px]">
        <Topbar page={page} onOpenMobile={() => setMobileOpen(true)} />
        <main className="mx-auto max-w-[1200px] px-4 py-6 sm:px-8 sm:py-8">
          {page === 'overview' && <OverviewPage onNavigate={navigate} />}
          {page === 'predictor' && <PredictorPage />}
          {page === 'analytics' && <AnalyticsPage />}
          {page === 'about' && <AboutPage />}
          {page === 'settings' && <SettingsPage />}
        </main>
      </div>
    </div>
  );
}
