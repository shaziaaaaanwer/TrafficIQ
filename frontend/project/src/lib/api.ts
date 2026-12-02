
import {
  buildFeatureVector,
  describeVolume,
  DAYS_OF_WEEK,
  type PredictionForm,
  type PredictionResult,
} from './prediction';

const API_BASE_URL =
  (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? '';

const PREDICT_ENDPOINT = '/predict';

export const isBackendConfigured = API_BASE_URL.length > 0;
console.log('TrafficIQ API URL:', API_BASE_URL);

function mockPredict(form: PredictionForm): PredictionResult {
  const weekendBias = DAYS_OF_WEEK.indexOf(form.day) <= 4 ? 1 : 0.82;
  const { hour, month } = form;

  const commute =
    Math.exp(-Math.pow(hour - 8, 2) / 7) * 1500 +
    Math.exp(-Math.pow(hour - 17, 2) / 9) * 1800;

  const midday = hour >= 10 && hour <= 15 ? 700 : 0;
  const lateNight = hour <= 5 ? -750 : 0;
  const seasonal =
    Math.sin(((month - 1) / 12) * Math.PI * 2 - Math.PI / 2) * 250 + 250;

  let base = (2400 + commute + midday + lateNight + seasonal) * weekendBias;

  base *= 1 - (Math.min(form.cloudsAll, 100) / 100) * 0.12;

  if (form.rain1h > 0) {
    base *= 0.93 - (Math.min(form.rain1h, 20) / 20) * 0.08;
  }

  if (form.snow1h > 0) {
    base *= 0.85 - (Math.min(form.snow1h, 10) / 10) * 0.1;
  }

  if (form.isHoliday) base *= 0.8;

  if (
    form.weatherMain === 'Thunderstorm' ||
    form.weatherMain === 'Squall'
  ) {
    base *= 0.82;
  }

  const predictedVolume = Math.max(120, Math.round(base / 10) * 10);
  const { label, interpretation } = describeVolume(predictedVolume);

  return {
    predictedVolume,
    confidenceLow: Math.round(predictedVolume * 0.88),
    confidenceHigh: Math.round(predictedVolume * 1.12),
    label,
    interpretation,
  };
}

async function requestPrediction(
  features: Record<string, number | string>
): Promise<Response> {
  return fetch(`${API_BASE_URL}${PREDICT_ENDPOINT}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(features),
  });
}

export async function predictTraffic(
  form: PredictionForm
): Promise<PredictionResult> {
  const features = buildFeatureVector(form);

  if (isBackendConfigured) {
    const response = await requestPrediction(features);

    if (!response.ok) {
      throw new Error(
        `Prediction service responded with status ${response.status}`
      );
    }

    const data = (await response.json()) as {
      predicted_traffic_volume?: number;
    };

    const volume = data.predicted_traffic_volume;

    if (typeof volume !== 'number' || !Number.isFinite(volume)) {
      throw new Error('Prediction service returned an unexpected response.');
    }

    const { label, interpretation } = describeVolume(volume);

    return {
      predictedVolume: Math.round(volume),
      confidenceLow: Math.round(volume * 0.88),
      confidenceHigh: Math.round(volume * 1.12),
      label,
      interpretation,
    };
  }

  await new Promise((resolve) => setTimeout(resolve, 900));
  return mockPredict(form);
}

export { buildFeatureVector };
