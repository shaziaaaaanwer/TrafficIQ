import {
  LayoutDashboard,
  Radar,
  BarChart3,
  BrainCircuit,
  Settings,
  X,
} from 'lucide-react';
import Logo from './Logo';

export type PageId = 'overview' | 'predictor' | 'analytics' | 'about' | 'settings';

const NAV_ITEMS: { id: PageId; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'predictor', label: 'Traffic Predictor', icon: Radar },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'about', label: 'About the Model', icon: BrainCircuit },
  { id: 'settings', label: 'Settings', icon: Settings },
];

interface SidebarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export default function Sidebar({ activePage, onNavigate, mobileOpen, onCloseMobile }: SidebarProps) {
  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-navy-950/50 backdrop-blur-sm lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col bg-navy-900 transition-transform duration-300 lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-6 pb-2 pt-6">
          <Logo />
          <button
            onClick={onCloseMobile}
            className="rounded-lg p-1.5 text-navy-300 transition hover:bg-white/10 hover:text-white lg:hidden"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="mt-6 flex-1 space-y-1 px-3">
          <p className="px-3 pb-2 text-[10.5px] font-bold uppercase tracking-[0.16em] text-navy-400">
            Menu
          </p>
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = activePage === id;
            return (
              <button
                key={id}
                onClick={() => onNavigate(id)}
                className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] font-medium transition duration-200 ${
                  active
                    ? 'bg-royal-600 text-white shadow-glow'
                    : 'text-navy-200 hover:bg-white/[0.07] hover:text-white'
                }`}
              >
                <Icon
                  className={`h-[18px] w-[18px] transition ${active ? 'text-white' : 'text-navy-300 group-hover:text-royal-300'}`}
                  strokeWidth={2}
                />
                {label}
                {active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-white/80" />}
              </button>
            );
          })}
        </nav>

<div className="mx-3 mb-4 rounded-2xl bg-white/[0.06] p-4 ring-1 ring-white/10">
  <div className="flex items-center gap-2.5">
    <span className="relative flex h-2 w-2">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
    </span>
    <p className="text-[12.5px] font-semibold text-white">Model online</p>
  </div>
  <p className="mt-1.5 text-[12px] leading-relaxed text-navy-300">
    Random Forest v1.0 — connected to the trained ML model and ready for predictions.
  </p>
</div>
      </aside>
    </>
  );
}
