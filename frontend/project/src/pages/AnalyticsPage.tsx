import { useEffect, useState } from 'react';
import {
  BarChart3,
  CloudSun,
  GitCompareArrows,
  TrendingUp,
} from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';

interface HourlyItem {
  hour: string;
  value: number;
}

interface WeeklyItem {
  day: string;
  weekday: number;
  weekend: number;
}

interface WeatherItem {
  condition: string;
  volume: number;
}

interface ComparisonItem {
  label: string;
  a: number;
  b: number;
  aLabel: string;
  bLabel: string;
}

interface AnalyticsData {
  hourly_trend: HourlyItem[];
  weekly_distribution: WeeklyItem[];
  weather_impact: WeatherItem[];
  comparison: ComparisonItem[];
}

const API_BASE_URL =
  (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? '';

export default function AnalyticsPage() {
  const [activeTab, setActiveTab] = useState<
    'hourly' | 'weekly' | 'weather' | 'compare'
  >('hourly');

  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchAnalytics() {
      try {
        setLoading(true);
        setError('');

        const response = await fetch(`${API_BASE_URL}/analytics`);

        if (!response.ok) {
          throw new Error('Unable to load analytics data.');
        }

        const data: AnalyticsData = await response.json();
        setAnalytics(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Something went wrong.'
        );
      } finally {
        setLoading(false);
      }
    }

    fetchAnalytics();
  }, []);

  const tabs = [
    { id: 'hourly' as const, label: 'Hourly Trends', icon: TrendingUp },
    { id: 'weekly' as const, label: 'Weekly Distribution', icon: BarChart3 },
    { id: 'weather' as const, label: 'Weather vs Traffic', icon: CloudSun },
    { id: 'compare' as const, label: 'Comparisons', icon: GitCompareArrows },
  ];

  if (loading) {
    return (
      <div className="animate-fade-up">
        <SectionHeader
          eyebrow="Analytics"
          title="Traffic analytics"
          subtitle="Explore historical traffic patterns across hours, days and weather conditions."
        />
        <div className="card p-8 text-center text-navy-500">
          Loading traffic analytics...
        </div>
      </div>
    );
  }

  if (error || !analytics) {
    return (
      <div className="animate-fade-up">
        <SectionHeader
          eyebrow="Analytics"
          title="Traffic analytics"
          subtitle="Explore historical traffic patterns across hours, days and weather conditions."
        />
        <div className="card p-8 text-center text-red-600">
          {error || 'Analytics data is unavailable.'}
        </div>
      </div>
    );
  }

  const {
    hourly_trend: HOURLY_TREND,
    weekly_distribution: WEEK_DISTRIBUTION,
    weather_impact: WEATHER_IMPACT,
    comparison: COMPARISON,
  } = analytics;

  const maxHourly = Math.max(
    1,
    ...HOURLY_TREND.map((d) => d.value)
  );

  const maxWeek = Math.max(
    1,
    ...WEEK_DISTRIBUTION.map((d) =>
      Math.max(d.weekday, d.weekend)
    )
  );

  const maxWeather = Math.max(
    1,
    ...WEATHER_IMPACT.map((d) => d.volume)
  );

  const maxCompare = Math.max(
    1,
    ...COMPARISON.flatMap((d) => [d.a, d.b])
  );

  return (
    <div className="animate-fade-up">
      <SectionHeader
        eyebrow="Analytics"
        title="Traffic analytics"
        subtitle="Explore historical traffic patterns across hours, days and weather conditions."
      />

      <div className="mb-6 flex flex-wrap gap-2">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-[13.5px] font-semibold transition ${
              activeTab === id
                ? 'bg-navy-900 text-white shadow-soft'
                : 'border border-navy-200 bg-white text-navy-600 hover:border-navy-300 hover:text-navy-900'
            }`}
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
      </div>

      <div className="card animate-fade-in p-6 sm:p-8" key={activeTab}>

        {activeTab === 'hourly' && (
          <>
            <h3 className="font-display text-lg font-bold text-navy-900">
              Hourly traffic trend
            </h3>
            <p className="mt-1 text-[13.5px] text-navy-500">
              Average vehicles per hour across the entire dataset.
            </p>

            <div className="mt-8 flex h-64 items-end gap-2 sm:gap-3">
              {HOURLY_TREND.map(({ hour, value }) => (
                <div key={hour} className="group flex flex-1 flex-col items-center gap-2">
                  <span className="text-[11px] font-semibold text-navy-500 opacity-0 transition group-hover:opacity-100">
                    {value.toLocaleString()}
                  </span>
                  <div
                    className="w-full rounded-t-lg bg-gradient-to-t from-royal-600 to-royal-300 transition-all duration-500 hover:from-royal-700"
                    style={{ height: `${(value / maxHourly) * 210}px` }}
                  />
                  <span className="text-[11px] font-medium text-navy-400">
                    {hour}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === 'weekly' && (
          <>
            <h3 className="font-display text-lg font-bold text-navy-900">
              Traffic by day of week
            </h3>
            <p className="mt-1 text-[13.5px] text-navy-500">
              Average traffic volume for each day of the week.
            </p>

            <div className="mt-8 space-y-4">
              {WEEK_DISTRIBUTION.map(({ day, weekday, weekend }) => {
                const value = weekday || weekend;

                return (
                  <div key={day} className="flex items-center gap-4">
                    <span className="w-10 text-[12.5px] font-semibold text-navy-500">
                      {day}
                    </span>

                    <div className="relative h-9 flex-1 rounded-lg bg-ice-100">
                      <div
                        className={`h-full rounded-lg transition-all duration-500 ${
                          weekday > 0
                            ? 'bg-gradient-to-r from-navy-800 to-royal-500'
                            : 'bg-gradient-to-r from-royal-300 to-royal-200'
                        }`}
                        style={{ width: `${(value / maxWeek) * 100}%` }}
                      />

                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[12px] font-bold text-navy-700">
                        {value.toLocaleString()} veh/h
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex gap-5 text-[12.5px] font-medium text-navy-500">
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded bg-navy-800" /> Weekday
              </span>
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded bg-royal-300" /> Weekend
              </span>
            </div>
          </>
        )}

        {activeTab === 'weather' && (
          <>
            <h3 className="font-display text-lg font-bold text-navy-900">
              Weather versus traffic
            </h3>
            <p className="mt-1 text-[13.5px] text-navy-500">
              Average hourly traffic volume under each weather condition.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {WEATHER_IMPACT.map(({ condition, volume }) => (
                <div
                  key={condition}
                  className="rounded-xl border border-navy-100 p-4 transition hover:border-royal-200 hover:shadow-soft"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[13.5px] font-semibold text-navy-800">
                      {condition}
                    </span>
                    <span className="font-display text-[15px] font-bold text-royal-700">
                      {volume.toLocaleString()}
                    </span>
                  </div>

                  <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-ice-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-royal-400 to-royal-600 transition-all duration-500"
                      style={{ width: `${(volume / maxWeather) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === 'compare' && (
          <>
            <h3 className="font-display text-lg font-bold text-navy-900">
              Traffic volume comparisons
            </h3>
            <p className="mt-1 text-[13.5px] text-navy-500">
              Comparing average observed traffic across weather conditions.
            </p>

            <div className="mt-8 space-y-6">
              {COMPARISON.map(({ label, a, b, aLabel, bLabel }) => (
                <div key={label}>
                  <div className="mb-2 flex justify-between text-[13px] font-semibold text-navy-700">
                    <span>{label}</span>
                    <span className="text-[12px] font-medium text-navy-400">
                      {aLabel} vs {bLabel}
                    </span>
                  </div>

                  {[
                    {
                      name: aLabel,
                      value: a,
                      tone: 'bg-gradient-to-r from-navy-800 to-royal-500',
                    },
                    {
                      name: bLabel,
                      value: b,
                      tone: 'bg-gradient-to-r from-royal-300 to-ice-300',
                    },
                  ].map(({ name, value, tone }) => (
                    <div key={name + value} className="mb-1.5 flex items-center gap-3">
                      <div className="h-6 flex-1 overflow-hidden rounded-md bg-ice-100">
                        <div
                          className={`h-full rounded-md transition-all duration-500 ${tone}`}
                          style={{ width: `${(value / maxCompare) * 100}%` }}
                        />
                      </div>

                      <span className="w-14 text-right text-[12.5px] font-bold text-navy-700">
                        {value.toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
