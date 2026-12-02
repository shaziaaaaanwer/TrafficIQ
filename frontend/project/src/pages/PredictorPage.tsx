import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CalendarDays,
  CloudSun,
  Droplets,
  Info,
  Loader2,
  RotateCcw,
  Snowflake,
  Thermometer,
  TrafficCone,
  Waves,
} from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import {
  DAYS_OF_WEEK,
  MONTH_NAMES,
  WEATHER_CONDITIONS,
  buildFeatureVector,
  type DayOfWeek,
  type PredictionForm,
  type PredictionResult,
  type WeatherCondition,
} from '@/lib/prediction';
import { isBackendConfigured, predictTraffic } from '@/lib/api';

const initialForm: PredictionForm = {
  temperatureC: 12,
  rain1h: 0,
  snow1h: 0,
  cloudsAll: 40,
  weatherMain: 'Clouds',
  hour: 17,
  month: 12,
  day: 'Wednesday',
  isHoliday: false,
};

const WEATHER_HINTS: Record<WeatherCondition, string> = {
  Clear: 'Open sky, full visibility',
  Clouds: 'Partly to fully overcast',
  Mist: 'Thin haze, mild visibility loss',
  Rain: 'Steady or heavy rainfall',
  Snow: 'Active snowfall',
  Drizzle: 'Light intermittent rain',
  Haze: 'Dust or smoke haze',
  Thunderstorm: 'Storms with lightning risk',
  Fog: 'Dense fog, low visibility',
  Smoke: 'Smoke reduction in air',
  Squall: 'Sudden strong wind gusts',
};

interface NumberFieldProps {
  label: string;
  icon: typeof Thermometer;
  unit?: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
}

function NumberField({ label, icon: Icon, unit, value, onChange, min, max, step = 1 }: NumberFieldProps) {
  return (
    <div>
      <label className="field-label">
        <Icon className="mr-1.5 -mt-0.5 inline h-3.5 w-3.5 text-royal-500" />
        {label}
        {unit && <span className="ml-1 font-medium text-navy-400">({unit})</span>}
      </label>
      <input
        type="number"
        className="field-input"
        value={Number.isFinite(value) ? value : ''}
        min={min}
        max={max}
        step={step}
        onChange={(e) => {
          const next = e.target.value === '' ? min : Number(e.target.value);
          onChange(Math.min(max, Math.max(min, next)));
        }}
      />
    </div>
  );
}

export default function PredictorPage() {
  const [form, setForm] = useState<PredictionForm>(initialForm);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sentFeatures, setSentFeatures] = useState<Record<string, number | string> | null>(null);

  const update = <K extends keyof PredictionForm>(key: K, value: PredictionForm[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const featurePreview = useMemo(() => buildFeatureVector(form), [form]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSentFeatures(featurePreview);
    try {
      const prediction = await predictTraffic(form);
      setResult(prediction);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Prediction failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setForm(initialForm);
    setResult(null);
    setError(null);
    setSentFeatures(null);
  };

  useEffect(() => {
    if (result) {
      document.getElementById('prediction-result')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [result]);

  return (
    <div className="animate-fade-up">
      <SectionHeader
        eyebrow="Traffic Predictor"
        title="Predict hourly traffic volume"
        subtitle="Describe the conditions, and the model estimates vehicles per hour on the road."
      />

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
        {/* Form */}
        <form onSubmit={handleSubmit} className="card overflow-hidden">
          <div className="border-b border-navy-100 bg-gradient-to-r from-royal-50 to-white px-6 py-5">
            <h3 className="flex items-center gap-2 font-display text-[16px] font-bold text-navy-900">
              <CloudSun className="h-5 w-5 text-royal-600" /> Weather Information
            </h3>
            <p className="mt-0.5 text-[13px] text-navy-500">Conditions at the time you want to predict.</p>
          </div>
          <div className="grid gap-4 p-6 sm:grid-cols-2">
            <NumberField
              label="Temperature"
              icon={Thermometer}
              unit="°C"
              value={form.temperatureC}
              onChange={(v) => update('temperatureC', v)}
              min={-40}
              max={55}
              step={0.5}
            />
            <NumberField
              label="Rainfall in the last hour"
              icon={Droplets}
              unit="mm"
              value={form.rain1h}
              onChange={(v) => update('rain1h', v)}
              min={0}
              max={60}
              step={0.1}
            />
            <NumberField
              label="Snowfall in the last hour"
              icon={Snowflake}
              unit="mm"
              value={form.snow1h}
              onChange={(v) => update('snow1h', v)}
              min={0}
              max={30}
              step={0.1}
            />
            <NumberField
              label="Cloud coverage"
              icon={Waves}
              unit="%"
              value={form.cloudsAll}
              onChange={(v) => update('cloudsAll', v)}
              min={0}
              max={100}
            />
            <div className="sm:col-span-2">
              <label className="field-label">
                <CloudSun className="mr-1.5 -mt-0.5 inline h-3.5 w-3.5 text-royal-500" />
                Weather condition
              </label>
              <select
                className="field-input"
                value={form.weatherMain}
                onChange={(e) => update('weatherMain', e.target.value as WeatherCondition)}
              >
                {WEATHER_CONDITIONS.map((condition) => (
                  <option key={condition} value={condition}>
                    {condition}
                  </option>
                ))}
              </select>
              <p className="mt-1.5 text-[12px] text-navy-400">{WEATHER_HINTS[form.weatherMain]}</p>
            </div>
          </div>

          <div className="border-y border-navy-100 bg-gradient-to-r from-ice-50 to-white px-6 py-5">
            <h3 className="flex items-center gap-2 font-display text-[16px] font-bold text-navy-900">
              <CalendarDays className="h-5 w-5 text-royal-600" /> Time Information
            </h3>
            <p className="mt-0.5 text-[13px] text-navy-500">When on the calendar is this traffic happening?</p>
          </div>
          <div className="grid gap-4 p-6 sm:grid-cols-2">
            <NumberField
              label="Hour of the day"
              icon={CalendarDays}
              value={form.hour}
              onChange={(v) => update('hour', v)}
              min={0}
              max={23}
            />
            <div>
              <label className="field-label">Month</label>
              <select
                className="field-input"
                value={form.month}
                onChange={(e) => update('month', Number(e.target.value))}
              >
                {MONTH_NAMES.map((name, i) => (
                  <option key={name} value={i + 1}>
                    {i + 1} · {name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="field-label">Day of the week</label>
              <select
                className="field-input"
                value={form.day}
                onChange={(e) => update('day', e.target.value as DayOfWeek)}
              >
                {DAYS_OF_WEEK.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-end">
              <button
                type="button"
                onClick={() => update('isHoliday', !form.isHoliday)}
                className={`flex w-full items-center justify-between rounded-xl border px-4 py-2.5 text-[14px] font-semibold transition ${
                  form.isHoliday
                    ? 'border-royal-500 bg-royal-50 text-royal-700 ring-2 ring-royal-500/20'
                    : 'border-navy-200 bg-white text-navy-600 hover:border-navy-300'
                }`}
              >
                Public holiday
                <span
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
                    form.isHoliday ? 'bg-royal-500' : 'bg-navy-200'
                  }`}
                >
                  <span
                    className={`absolute h-[18px] w-[18px] rounded-full bg-white shadow transition-all ${
                      form.isHoliday ? 'left-[24px]' : 'left-[3px]'
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-navy-100 bg-ice-50/60 px-6 py-5 sm:flex-row sm:items-center">
            <button
              type="submit"
              disabled={loading}
              className="group inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-royal-600 px-6 py-3.5 text-[15px] font-semibold text-white shadow-glow transition hover:bg-royal-500 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? (
                <>
                  <Loader2 className="h-[18px] w-[18px] animate-spin" />
                  Analyzing conditions…
                </>
              ) : (
                <>
                  <TrafficCone className="h-[18px] w-[18px]" />
                  Predict Traffic Volume
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </>
              )}
            </button>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-navy-200 bg-white px-5 py-3.5 text-[14px] font-semibold text-navy-600 transition hover:border-navy-300 hover:text-navy-900"
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </button>
          </div>
        </form>

        {/* Result / empty state */}
        <div id="prediction-result" className="lg:sticky lg:top-24">
          {error && (
            <div className="card animate-fade-in border-red-200 bg-red-50 p-6">
              <p className="text-[14px] font-semibold text-red-700">Something went wrong</p>
              <p className="mt-1 text-[13px] text-red-600">{error}</p>
            </div>
          )}

          {loading && (
            <div className="card animate-pulse-soft p-8 text-center">
              <Loader2 className="mx-auto h-8 w-8 animate-spin text-royal-500" />
              <p className="mt-4 text-[14px] font-semibold text-navy-700">Running the model…</p>
              <p className="mt-1 text-[13px] text-navy-400">
                Converting inputs to feature space and estimating volume.
              </p>
            </div>
          )}

          {!loading && !result && !error && (
            <div className="card flex flex-col items-center p-10 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-royal-50">
                <TrafficCone className="h-7 w-7 text-royal-500" />
              </span>
              <h3 className="mt-5 font-display text-lg font-bold text-navy-900">No prediction yet</h3>
              <p className="mt-2 max-w-xs text-[14px] leading-relaxed text-navy-500">
                Fill in the weather and time details, then run the predictor to see the estimated
                traffic volume here.
              </p>
            </div>
          )}

          {!loading && result && !error && (
            <div className="card animate-fade-up overflow-hidden">
              <div className="relative overflow-hidden bg-gradient-to-br from-navy-900 to-royal-800 px-6 py-8 text-center text-white">
                <div
                  className="pointer-events-none absolute inset-0 opacity-40"
                  style={{
                    backgroundImage:
                      'radial-gradient(ellipse 70% 60% at 50% 0%, rgb(59 108 246 / 0.4), transparent)',
                  }}
                />
                <div className="relative">
                  <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-royal-300">
                    Predicted traffic volume
                  </p>
                  <p className="mt-3 font-display text-5xl font-bold tracking-tight sm:text-6xl">
                    {result.predictedVolume.toLocaleString()}
                  </p>
                  <p className="mt-2 text-[13.5px] font-medium text-navy-200">vehicles per hour</p>
                  <span className="mt-4 inline-block rounded-full bg-white/10 px-4 py-1.5 text-[13px] font-semibold text-white ring-1 ring-white/20">
                    {result.label} traffic
                  </span>
                </div>
              </div>

              <div className="p-6">
                <p className="text-[14px] leading-relaxed text-navy-600">{result.interpretation}</p>

                <div className="mt-5 rounded-xl bg-ice-50 p-4">
                  <p className="text-[12px] font-bold uppercase tracking-wide text-navy-500">
                    Estimated range
                  </p>
                  <div className="mt-2 flex items-baseline justify-between">
                    <span className="font-display text-lg font-bold text-navy-800">
                      {result.confidenceLow.toLocaleString()}
                    </span>
                    <span className="text-[12px] font-medium text-navy-400">±12%</span>
                    <span className="font-display text-lg font-bold text-navy-800">
                      {result.confidenceHigh.toLocaleString()}
                    </span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-navy-100">
                    <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-royal-400 to-royal-600" />
                  </div>
                </div>

                {sentFeatures && (
                  <details className="mt-4 rounded-xl border border-navy-100 px-4 py-3">
                    <summary className="cursor-pointer text-[13px] font-semibold text-navy-600">
                      Features sent to the model
                    </summary>
                    <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 font-mono text-[11.5px] text-navy-500">
                      {Object.entries(sentFeatures).map(([key, value]) => (
                        <div key={key} className="flex justify-between gap-2">
                          <span className="text-navy-400">{key}</span>
                          <span className="font-semibold text-navy-700">{String(value)}</span>
                        </div>
                      ))}
                    </div>
                  </details>
                )}

                <button
                  onClick={reset}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-royal-200 bg-royal-50 px-5 py-3 text-[14px] font-semibold text-royal-700 transition hover:bg-royal-100"
                >
                  <RotateCcw className="h-4 w-4" />
                  Make another prediction
                </button>

                <p className="mt-4 flex gap-2 text-[12px] leading-relaxed text-navy-400">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  Predictions are estimates generated by a machine learning model and are not live
                  traffic readings.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-2xl border border-navy-100 bg-white px-5 py-4 text-[12.5px] text-navy-500">
        <span className="font-semibold text-navy-700">Conversion preview:</span>
        <span>
          temp <code className="font-mono text-royal-700">{form.temperatureC}°C</code> →{' '}
          <code className="font-mono text-royal-700">{featurePreview.temp} K</code>
        </span>
        <span>
          {form.day} → <code className="font-mono text-royal-700">day_of_week={featurePreview.day_of_week}</code>
        </span>
        <span>
          is_weekend=<code className="font-mono text-royal-700">{featurePreview.is_weekend}</code>
        </span>
        <span>
          is_holiday=<code className="font-mono text-royal-700">{featurePreview.is_holiday}</code>
        </span>
        <span className="text-navy-400">
          {isBackendConfigured
            ? 'Connected to prediction backend.'
            : 'Backend not connected — showing simulated predictions.'}
        </span>
      </div>
    </div>
  );
}
