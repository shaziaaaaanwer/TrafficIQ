import { BrainCircuit, CloudSun, Clock, ListChecks, ShieldCheck } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';

const FEATURES = [
  { name: 'temp', note: 'Temperature in Kelvin' },
  { name: 'rain_1h', note: 'Rainfall in the last hour (mm)' },
  { name: 'snow_1h', note: 'Snowfall in the last hour (mm)' },
  { name: 'clouds_all', note: 'Cloud coverage (0–100)' },
  { name: 'weather_main', note: 'Weather category label' },
  { name: 'hour', note: 'Hour of day (0–23)' },
  { name: 'month', note: 'Month (1–12)' },
  { name: 'day_of_week', note: 'Monday = 0 … Sunday = 6' },
  { name: 'is_weekend', note: 'Auto-derived from day' },
  { name: 'is_holiday', note: '0 or 1' },
];

export default function AboutPage() {
  return (
    <div className="animate-fade-up">
      <SectionHeader
        eyebrow="About the Model"
        title="How TrafficIQ predicts"
        subtitle="A look inside the machine learning engine behind every estimate."
      />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div className="space-y-4">
          <div className="card p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-royal-50">
                <BrainCircuit className="h-5 w-5 text-royal-600" />
              </span>
              <div>
                <h3 className="font-display text-[16px] font-bold text-navy-900">Random Forest regression</h3>
                <p className="text-[13px] text-navy-500">Scikit-learn pipeline · model version 1.0</p>
              </div>
            </div>
            <p className="mt-4 text-[14.5px] leading-relaxed text-navy-600">
              TrafficIQ uses a Random Forest regressor trained on historical hourly road data. The
              model combines weather observations with calendar signals to learn how traffic
              behaves across different times of day, seasons and conditions. It runs server-side
              as a saved pipeline and is served through an API — nothing is executed in your
              browser.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="card p-5">
              <Clock className="h-5 w-5 text-royal-600" />
              <h4 className="mt-3 text-[14.5px] font-bold text-navy-900">Fast inference</h4>
              <p className="mt-1 text-[13px] leading-relaxed text-navy-500">
                Trained trees answer in milliseconds, making interactive what-if exploration easy.
              </p>
            </div>
            <div className="card p-5">
              <ShieldCheck className="h-5 w-5 text-emerald-600" />
              <h4 className="mt-3 text-[14.5px] font-bold text-navy-900">Clear limitations</h4>
              <p className="mt-1 text-[13px] leading-relaxed text-navy-500">
                Outputs are statistical estimates for a typical road, not measurements of any
                specific street in real time.
              </p>
            </div>
          </div>

          <div className="card p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50">
                <CloudSun className="h-5 w-5 text-sky-600" />
              </span>
              <div>
                <h3 className="font-display text-[16px] font-bold text-navy-900">Why weather matters</h3>
              </div>
            </div>
            <p className="mt-4 text-[14.5px] leading-relaxed text-navy-600">
              Weather reshapes road demand and capacity. Rain and snow typically suppress overall
              volume while slowing travel speed; clear skies keep flow near capacity. The model
              captures these relationships, along with strong daily and seasonal rhythms — morning
              and evening commuter peaks, quiet overnight hours, and lighter weekends.
            </p>
          </div>
        </div>

        <div className="card h-fit p-6 sm:p-7">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-royal-50">
              <ListChecks className="h-5 w-5 text-royal-600" />
            </span>
            <div>
              <h3 className="font-display text-[16px] font-bold text-navy-900">Model feature set</h3>
              <p className="text-[13px] text-navy-500">Exactly what the pipeline expects, in order.</p>
            </div>
          </div>
          <ul className="mt-5 divide-y divide-navy-100">
            {FEATURES.map(({ name, note }, index) => (
              <li key={name} className="flex items-center gap-3 py-3">
                <span className="w-6 text-[12px] font-bold text-navy-300">{index + 1}</span>
                <code className="rounded-md bg-ice-100 px-2 py-0.5 font-mono text-[12.5px] font-semibold text-royal-800">
                  {name}
                </code>
                <span className="ml-auto text-right text-[12.5px] text-navy-500">{note}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 rounded-xl bg-ice-50 p-4 text-[12.5px] leading-relaxed text-navy-500">
            The predictor form converts your inputs automatically: °C to Kelvin, weekday names to
            numbers, and weekend/holiday flags — so the API always receives these exact fields.
          </p>
        </div>
      </div>
    </div>
  );
}
