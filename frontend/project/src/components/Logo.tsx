import { CloudSun } from 'lucide-react';

export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-royal-500 to-navy-800 shadow-glow">
        <CloudSun className="h-5 w-5 text-white" strokeWidth={2.2} />
      </span>
      {!compact && (
        <span className="font-display text-[17px] font-bold tracking-tight text-white">
          Traffic<span className="text-royal-300">IQ</span>
        </span>
      )}
    </div>
  );
}
