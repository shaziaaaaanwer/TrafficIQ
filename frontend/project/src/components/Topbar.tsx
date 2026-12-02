import { Menu } from 'lucide-react';
import type { PageId } from './Sidebar';

const PAGE_TITLES: Record<PageId, string> = {
  overview: 'Overview',
  predictor: 'Traffic Predictor',
  analytics: 'Analytics',
  about: 'About the Model',
  settings: 'Settings',
};

interface TopbarProps {
  page: PageId;
  onOpenMobile: () => void;
}

export default function Topbar({ page, onOpenMobile }: TopbarProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-navy-100/70 bg-white/80 px-4 backdrop-blur-xl sm:px-8">
      <button
        onClick={onOpenMobile}
        className="rounded-lg p-2 text-navy-600 transition hover:bg-ice-100 lg:hidden"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </button>
      <h1 className="font-display text-[15px] font-bold text-navy-900 sm:text-base">{PAGE_TITLES[page]}</h1>
      <div className="ml-auto flex items-center gap-2">
        <span className="hidden text-[12.5px] font-medium text-navy-500 sm:block">
          TrafficIQ Platform
        </span>
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-royal-500 to-navy-700 text-[12px] font-bold text-white">
          TI
        </span>
      </div>
    </header>
  );
}
