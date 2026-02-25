import React from 'react';
import { MapPin, Wind, Droplets, Eye, Gauge, Sun, Thermometer } from 'lucide-react';
import { GlassCard } from '../common/GlassCard';
import { WeatherIcon } from './WeatherIcon';
import { LoadingSpinner } from '../common/LoadingSpinner';
import { ErrorMessage } from '../common/ErrorMessage';
import { useWeather } from '../../hooks/useWeather';
import {
  formatTemperature,
  formatWindSpeed,
  formatPressure,
  formatVisibility,
  formatHumidity,
  formatUVIndex,
  formatLocalTime,
  formatLocalDate,
  formatCoordinates,
  getWeatherDescription,
} from '../../utils/formatters';
import type { WeatherUnit } from '../../types/weather';

interface CurrentWeatherProps {
  location: string;
  unit?: WeatherUnit;
}

export const CurrentWeather: React.FC<CurrentWeatherProps> = ({
  location,
  unit = 'm',
}) => {
  const { data, loading, error, refetch } = useWeather(location, unit);

  if (loading) {
    return (
      <GlassCard className="p-8 flex items-center justify-center min-h-[400px]">
        <LoadingSpinner size="lg" />
      </GlassCard>
    );
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={refetch} />;
  }

  if (!data) {
    return (
      <GlassCard className="p-8 text-center">
        <p className="text-slate-400">Search for a location to see current weather</p>
      </GlassCard>
    );
  }

  const { location: loc, current } = data;
  const uvInfo = formatUVIndex(current.uv_index);

  return (
    <div className="space-y-6">
      {/* Main weather card */}
      <GlassCard className="p-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          {/* Location info */}
          <div>
            <div className="flex items-center gap-2 text-slate-400 mb-2">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">{loc.country}</span>
            </div>
            <h2 className="text-3xl font-bold text-white mb-1">{loc.name}</h2>
            <p className="text-slate-400">{loc.region}</p>
            <div className="mt-4 text-sm text-slate-500">
              <p>{formatLocalDate(loc.localtime)}</p>
              <p>Local time: {formatLocalTime(loc.localtime)}</p>
              <p className="mt-1">{formatCoordinates(loc.lat, loc.lon)}</p>
            </div>
          </div>

          {/* Weather main */}
          <div className="flex items-center gap-6">
            <div className="text-center">
              <WeatherIcon code={current.weather_code} size={80} />
              <p className="mt-2 text-slate-400 capitalize">
                {current.weather_descriptions[0] || getWeatherDescription(current.weather_code)}
              </p>
            </div>
            <div>
              <div className="text-6xl font-bold text-white">
                {formatTemperature(current.temperature, unit)}
              </div>
              <p className="text-slate-400 mt-1">
                Feels like {formatTemperature(current.feelslike, unit)}
              </p>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Weather details grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <GlassCard className="p-4 text-center">
          <Wind className="w-6 h-6 text-accent-cyan mx-auto mb-2" />
          <p className="text-2xl font-semibold text-white">
            {formatWindSpeed(current.wind_speed, unit)}
          </p>
          <p className="text-sm text-slate-400">Wind</p>
          <p className="text-xs text-slate-500 mt-1">{current.wind_dir}</p>
        </GlassCard>

        <GlassCard className="p-4 text-center">
          <Droplets className="w-6 h-6 text-blue-400 mx-auto mb-2" />
          <p className="text-2xl font-semibold text-white">
            {formatHumidity(current.humidity)}
          </p>
          <p className="text-sm text-slate-400">Humidity</p>
        </GlassCard>

        <GlassCard className="p-4 text-center">
          <Eye className="w-6 h-6 text-slate-400 mx-auto mb-2" />
          <p className="text-2xl font-semibold text-white">
            {formatVisibility(current.visibility, unit)}
          </p>
          <p className="text-sm text-slate-400">Visibility</p>
        </GlassCard>

        <GlassCard className="p-4 text-center">
          <Gauge className="w-6 h-6 text-violet-400 mx-auto mb-2" />
          <p className="text-2xl font-semibold text-white">
            {formatPressure(current.pressure, unit)}
          </p>
          <p className="text-sm text-slate-400">Pressure</p>
        </GlassCard>

        <GlassCard className="p-4 text-center">
          <Sun className="w-6 h-6 text-amber-400 mx-auto mb-2" />
          <p className="text-2xl font-semibold text-white">{uvInfo.value}</p>
          <p className="text-sm text-slate-400">UV Index</p>
          <p className="text-xs text-slate-500 mt-1">{uvInfo.level}</p>
        </GlassCard>

        <GlassCard className="p-4 text-center">
          <Thermometer className="w-6 h-6 text-rose-400 mx-auto mb-2" />
          <p className="text-2xl font-semibold text-white">
            {current.precip} {unit === 'f' ? 'in' : 'mm'}
          </p>
          <p className="text-sm text-slate-400">Precipitation</p>
        </GlassCard>
      </div>

      {/* Observation time */}
      <p className="text-right text-sm text-slate-500">
        Observation time: {current.observation_time}
      </p>
    </div>
  );
};

export default CurrentWeather;
