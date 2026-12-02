import { useState } from 'react';
import { Check, Info, Plug, Server, SlidersHorizontal } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import { isBackendConfigured } from '@/lib/api';

export default function SettingsPage() {
  const [apiUrl, setApiUrl] = useState('');
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="animate-fade-up">
      <SectionHeader
        eyebrow="Settings"
        title="Platform settings"
        subtitle="Configure how TrafficIQ connects to the prediction service."
      />

      <div className="grid items-start gap-6 lg:grid-cols-2">
        <div className="card p-6 sm:p-7">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-royal-50">
              <Plug className="h-5 w-5 text-royal-600" />
            </span>
            <div>
              <h3 className="font-display text-[16px] font-bold text-navy-900">Prediction backend</h3>
              <p className="text-[13px] text-navy-500">Where live predictions will come from.</p>
            </div>
          </div>

          <div
            className={`mt-5 flex items-center gap-2.5 rounded-xl px-4 py-3 text-[13.5px] font-semibold ${
              isBackendConfigured
                ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
                : 'bg-amber-50 text-amber-700 ring-1 ring-amber-200'
            }`}
          >
            {isBackendConfigured ? (
              <>
                <Check className="h-4 w-4" /> Backend URL detected — live predictions enabled.
              </>
            ) : (
              <>
                <Info className="h-4 w-4" /> No backend configured. Predictions are simulated locally.
              </>
            )}
          </div>

          <form onSubmit={handleSave} className="mt-5">
            <label className="field-label">API base URL</label>
            <input
              type="url"
              className="field-input"
              placeholder="https://api.yourdomain.com"
              value={apiUrl}
              onChange={(e) => setApiUrl(e.target.value)}
            />
            <p className="mt-2 text-[12.5px] leading-relaxed text-navy-400">
              In production this is set through the deployment environment. The app calls{' '}
              <code className="font-mono text-royal-700">POST /predict</code> with the model's exact
              feature names.
            </p>
            <button
              type="submit"
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-royal-600 px-5 py-2.5 text-[14px] font-semibold text-white transition hover:bg-royal-500 active:scale-[0.98]"
            >
              {saved ? (
                <>
                  <Check className="h-4 w-4" /> Saved
                </>
              ) : (
                'Save configuration'
              )}
            </button>
          </form>
        </div>

        <div className="space-y-6">
          <div className="card p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ice-100">
                <Server className="h-5 w-5 text-navy-700" />
              </span>
              <div>
                <h3 className="font-display text-[16px] font-bold text-navy-900">Expected API contract</h3>
                <p className="text-[13px] text-navy-500">For the future FastAPI service.</p>
              </div>
            </div>
            <pre className="mt-5 overflow-x-auto rounded-xl bg-navy-900 p-4 font-mono text-[12px] leading-relaxed text-royal-200">
{`POST /predict
{
  "temp": 285.15,
  "rain_1h": 0.0,
  "snow_1h": 0.0,
  "clouds_all": 40,
  "weather_main": "clouds",
  "hour": 17,
  "month": 12,
  "day_of_week": 2,
  "is_weekend": 0,
  "is_holiday": 0
}`}
            </pre>
          </div>

          <div className="card p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-royal-50">
                <SlidersHorizontal className="h-5 w-5 text-royal-600" />
              </span>
              <div>
                <h3 className="font-display text-[16px] font-bold text-navy-900">Defaults</h3>
                <p className="text-[13px] text-navy-500">Starting values used by the predictor form.</p>
              </div>
            </div>
            <ul className="mt-4 space-y-2 text-[13.5px] text-navy-600">
              {[
                'Temperature: 12 °C',
                'Condition: Clouds, 40% coverage',
                'Time: 17:00, December, Wednesday',
                'Holiday: off',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-royal-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
