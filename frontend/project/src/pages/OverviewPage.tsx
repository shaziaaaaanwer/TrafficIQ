import {
  ArrowRight,
  BrainCircuit,
  CloudRain,
  Gauge,
  TrendingUp,
  Zap,
} from 'lucide-react';
import FeatureCard from '@/components/FeatureCard';
import SectionHeader from '@/components/SectionHeader';
import type { PageId } from '@/components/Sidebar';

interface OverviewPageProps {
  onNavigate: (page: PageId) => void;
}

const HOURLY_PATTERN = [
  320, 260, 210, 180, 240, 480, 950, 1900, 3100, 2600, 2100, 1950,
  2150, 2300, 2200, 2350, 2900, 3600, 3200, 2400, 1800, 1300, 900, 620,
];

function ActivityChart() {
  const max = Math.max(...HOURLY_PATTERN);
  return (
    <div className="flex h-40 items-end gap-1.5">
      {HOURLY_PATTERN.map((value, hour) => {
        const isPeak = value === max;
        return (
          <div key={hour} className="group relative flex-1">
            <div
              className={`w-full rounded-t-md transition-all duration-500 ${
                isPeak
                  ? 'bg-gradient-to-t from-royal-600 to-royal-400'
                  : 'bg-gradient-to-t from-royal-200 to-ice-200 group-hover:from-royal-300'
              }`}
              style={{ height: `${(value / max) * 150}px` }}
            />
            <div className="pointer-events-none absolute -top-9 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-lg bg-navy-900 px-2 py-1 text-[11px] font-semibold text-white opacity-0 shadow-lift transition group-hover:opacity-100">
              {String(hour).padStart(2, '0')}:00 · {value.toLocaleString()} veh/h
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function OverviewPage({ onNavigate }: OverviewPageProps) {
  const stats = [
    { icon: Gauge, label: 'Avg. daily volume', value: '38,400', delta: '+4.2%', unit: 'vehicles' },
    { icon: TrendingUp, label: 'Peak hour', value: '17:00', delta: '3,600', unit: 'veh/h' },
    { icon: CloudRain, label: 'Rain impact', value: '-9%', delta: 'vs. clear', unit: 'on volume' },
    { icon: Zap, label: 'Avg. inference', value: '38', delta: 'ms', unit: 'latency' },
  ];

  return (
    <div className="animate-fade-up">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-900 via-navy-800 to-royal-800 px-6 py-10 text-white shadow-lift sm:px-10 sm:py-14">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 60% 50% at 80% 10%, rgb(59 108 246 / 0.35), transparent), radial-gradient(ellipse 50% 60% at 10% 90%, rgb(34 211 238 / 0.15), transparent)',
          }}
        />
        <div className="relative max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[12px] font-semibold text-royal-200 ring-1 ring-white/15">
            <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-emerald-400" />
            AI model active · v1.0
          </span>
          <h1 className="mt-5 font-display text-3xl font-bold leading-[1.15] tracking-tight sm:text-[2.6rem]">
            Welcome to TrafficIQ
          </h1>
          <p className="mt-3 text-[16px] leading-relaxed text-navy-100/90 sm:text-lg">
            Understand traffic patterns. Predict smarter. Estimate hourly road traffic from
            weather conditions and time-of-day signals with a machine learning model.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button
              onClick={() => onNavigate('predictor')}
              className="group inline-flex items-center gap-2 rounded-xl bg-royal-500 px-5 py-3 text-[14.5px] font-semibold text-white shadow-glow transition hover:bg-royal-400 active:scale-[0.98]"
            >
              Try the predictor
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
            <button
              onClick={() => onNavigate('analytics')}
              className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-5 py-3 text-[14.5px] font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/15"
            >
              View analytics
            </button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mt-8 grid grid-cols-2 gap-4 xl:grid-cols-4">
        {stats.map(({ icon: Icon, label, value, delta, unit }) => (
          <div key={label} className="card p-5 transition duration-300 hover:shadow-lift">
            <div className="flex items-center gap-2 text-navy-400">
              <Icon className="h-4 w-4" />
              <span className="text-[12.5px] font-semibold">{label}</span>
            </div>
            <p className="mt-3 font-display text-2xl font-bold text-navy-900">
              {value}
              <span className="ml-1.5 text-[13px] font-semibold text-navy-400">{unit}</span>
            </p>
            <p className="mt-1 text-[12.5px] font-medium text-emerald-600">{delta}</p>
          </div>
        ))}
      </section>

      {/* Prediction spotlight */}
      <section className="mt-10">
        <SectionHeader
          eyebrow="Prediction engine"
          title="Traffic Volume Prediction"
          subtitle="Instant, explainable estimates of vehicles per hour for any condition."
        />
        <div className="grid gap-4 lg:grid-cols-3">
          <button
            onClick={() => onNavigate('predictor')}
            className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-royal-600 to-navy-800 p-6 text-left text-white shadow-lift transition duration-300 hover:-translate-y-1 sm:p-7 lg:col-span-2"
          >
            <div
              className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full opacity-30 blur-2xl"
              style={{ background: 'radial-gradient(circle, rgb(34 211 238 / 0.5), transparent 70%)' }}
            />
            <BrainCircuit className="h-8 w-8 text-royal-200" />
            <h3 className="mt-4 font-display text-xl font-bold sm:text-2xl">
              Run a prediction in seconds
            </h3>
            <p className="mt-2 max-w-md text-[14.5px] leading-relaxed text-navy-100/90">
              Enter temperature, rain, snow, cloud cover and the time of day. TrafficIQ converts
              everything into the exact feature set the Random Forest model was trained on and
              returns vehicles per hour with an interpretation.
            </p>
            <span className="mt-5 inline-flex items-center gap-2 text-[14px] font-semibold text-royal-200 transition group-hover:gap-3">
              Open the predictor <ArrowRight className="h-4 w-4" />
            </span>
          </button>

          <div className="card flex flex-col justify-between p-6">
            <div>
              <p className="text-[12.5px] font-semibold text-navy-500">Typical hourly demand</p>
              <p className="mt-1 text-[13px] text-navy-400">Sample weekday pattern (demo data)</p>
            </div>
            <ActivityChart />
            <p className="text-[12px] text-navy-400">Illustrative sample — not live measurements.</p>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="mt-10 pb-4">
        <SectionHeader
          eyebrow="Capabilities"
          title="What TrafficIQ can do"
          subtitle="Built for planners, analysts and curious commuters alike."
        />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <FeatureCard
            icon={BrainCircuit}
            title="Machine learning core"
            description="A Random Forest regression model trained on historical road data maps conditions to hourly vehicle counts."
            iconClassName="bg-royal-50 text-royal-600"
          />
          <FeatureCard
            icon={CloudRain}
            title="Weather-aware inputs"
            description="Temperature, rain, snowfall, cloud coverage and ten weather categories directly shape each forecast."
            iconClassName="bg-sky-50 text-sky-600"
          />
          <FeatureCard
            icon={Gauge}
            title="Interpretable results"
            description="Every prediction arrives with a plain-language reading and an estimated range, not just a bare number."
            iconClassName="bg-emerald-50 text-emerald-600"
          />
        </div>
      </section>
    </div>
  );
}
