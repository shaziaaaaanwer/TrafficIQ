export const WEATHER_CONDITIONS = [
  'Clear',
  'Clouds',
  'Mist',
  'Rain',
  'Snow',
  'Drizzle',
  'Haze',
  'Thunderstorm',
  'Fog',
  'Smoke',
  'Squall',
] as const;

export type WeatherCondition = (typeof WEATHER_CONDITIONS)[number];

export const DAYS_OF_WEEK = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
] as const;

export type DayOfWeek = (typeof DAYS_OF_WEEK)[number];

export interface PredictionForm {
  temperatureC: number;
  rain1h: number;
  snow1h: number;
  cloudsAll: number;
  weatherMain: WeatherCondition;
  hour: number;
  month: number;
  day: DayOfWeek;
  isHoliday: boolean;
}

export const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

export type PredictionFeatureVector = PredictionFeatureVectorBase &
  Record<string, number | string>;

interface PredictionFeatureVectorBase {
  temp: number;
  rain_1h: number;
  snow_1h: number;
  clouds_all: number;
  weather_main: string;
  hour: number;
  month: number;
  day_of_week: number;
  is_weekend: number;
  is_holiday: number;
}

export interface PredictionResult {
  predictedVolume: number;
  confidenceLow: number;
  confidenceHigh: number;
  label: string;
  interpretation: string;
}

export function buildFeatureVector(form: PredictionForm): PredictionFeatureVector {
  const dayOfWeek = DAYS_OF_WEEK.indexOf(form.day);
  return {
    temp: Math.round((form.temperatureC + 273.15) * 100) / 100,
    rain_1h: form.rain1h,
    snow_1h: form.snow1h,
    clouds_all: form.cloudsAll,
    weather_main: form.weatherMain,
    hour: form.hour,
    month: form.month,
    day_of_week: dayOfWeek,
    is_weekend: dayOfWeek >= 5 ? 1 : 0,
    is_holiday: form.isHoliday ? 1 : 0,
  };
}

export function describeVolume(volume: number): { label: string; interpretation: string } {
  if (volume < 1000) {
    return {
      label: 'Light',
      interpretation:
        'Roads are expected to be quiet — typical of late-night hours or low-demand conditions.',
    };
  }
  if (volume < 2500) {
    return {
      label: 'Moderate',
      interpretation:
        'Steady traffic flow with regular gaps. Most routes should move at or near free-flow speed.',
    };
  }
  if (volume < 4000) {
    return {
      label: 'Busy',
      interpretation:
        'Heavier demand expected. Expect slower lanes during peaks and longer merging times.',
    };
  }
  return {
    label: 'Heavy',
    interpretation:
      'Congestion is likely. Consider shifting travel earlier or later to avoid the busiest window.',
  };
}
