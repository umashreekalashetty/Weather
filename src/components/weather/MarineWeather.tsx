import React from 'react';
import { Waves, Wind, Thermometer, Navigation, Droplets } from 'lucide-react';
import { GlassCard } from '../common/GlassCard';
import { WeatherIcon } from './WeatherIcon';
import { LoadingSpinner } from '../common/LoadingSpinner';
import { ErrorMessage } from '../common/ErrorMessage';
import { useMarine } from '../../hooks/useMarine';
import {
  formatTemperature,
  formatWindSpeed,
  formatCoordinates,
  getWindDirectionArrow,
} from '../../utils/formatters';
import type { WeatherUnit } from '../../types/weather';

interface MarineWeatherProps {
  location: string;
  unit?: WeatherUnit;
}

export const MarineWeatherDisplay: React.FC<MarineWeatherProps> = ({
  location,
  unit = 'm',
}) => {
  const { data, loading, error, refetch } = useMarine(location, unit);

  if (loading) {
    return (
      <GlassCard className="p-8 flex items-center justify-center min-h-[300px]">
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
        <p className="text-slate-400">Search for a marine location to see weather data</p>
      </GlassCard>
    );
  }

  const { location: loc, current } = data;

  return (
    <div className="space-y-6">
      {/* Header */}
      <GlassCard className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white">{loc.name}</h2>
            <p className="text-slate-400">{loc.region}, {loc.country}</p>
            <p className="text-sm text-slate-500 mt-1">
              {formatCoordinates(loc.lat, loc.lon)}
            </p>
          </div>
          <div className="text-right">
            <WeatherIcon code={current.weather_code} size={60} />
            <p className="text-slate-400 mt-2 capitalize">
              {current.weather_descriptions[0]}
            </p>
          </div>
        </div>
      </GlassCard>

      {/* Marine conditions grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <GlassCard className="p-6 text-center">
          <Waves className="w-8 h-8 text-blue-400 mx-auto mb-3" />
          <p className="text-3xl font-bold text-white">
            {current.sea_temperature !== undefined
              ? formatTemperature(current.sea_temperature, unit)
              : formatTemperature(current.temperature, unit)}
          </p>
          <p className="text-sm text-slate-400">Sea Temperature</p>
        </GlassCard>

        <GlassCard className="p-6 text-center">
          <Wind className="w-8 h-8 text-accent-cyan mx-auto mb-3" />
          <p className="text-3xl font-bold text-white">
            {formatWindSpeed(current.wind_speed, unit)}
          </p>
          <p className="text-sm text-slate-400">Wind Speed</p>
          <p className="text-xs text-slate-500 mt-1">
            {getWindDirectionArrow(current.wind_dir)} {current.wind_dir}
          </p>
        </GlassCard>

        <GlassCard className="p-6 text-center">
          <Thermometer className="w-8 h-8 text-amber-400 mx-auto mb-3" />
          <p className="text-3xl font-bold text-white">
            {formatTemperature(current.temperature, unit)}
          </p>
          <p className="text-sm text-slate-400">Air Temperature</p>
          <p className="text-xs text-slate-500 mt-1">
            Feels like {formatTemperature(current.feelslike, unit)}
          </p>
        </GlassCard>

        <GlassCard className="p-6 text-center">
          <Droplets className="w-8 h-8 text-blue-300 mx-auto mb-3" />
          <p className="text-3xl font-bold text-white">{current.humidity}%</p>
          <p className="text-sm text-slate-400">Humidity</p>
        </GlassCard>
      </div>

      {/* Additional marine info */}
      <GlassCard className="p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Marine Conditions</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div className="flex items-center gap-3">
            <Navigation className="w-5 h-5 text-slate-400" />
            <div>
              <p className="text-sm text-slate-400">Wind Direction</p>
              <p className="text-white font-medium">
                {getWindDirectionArrow(current.wind_dir)} {current.wind_dir} ({current.wind_degree}°)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Waves className="w-5 h-5 text-slate-400" />
            <div>
              <p className="text-sm text-slate-400">Visibility</p>
              <p className="text-white font-medium">
                {current.visibility} {unit === 'f' ? 'mi' : 'km'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Thermometer className="w-5 h-5 text-slate-400" />
            <div>
              <p className="text-sm text-slate-400">Pressure</p>
              <p className="text-white font-medium">
                {current.pressure} {unit === 'f' ? 'in' : 'mb'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Droplets className="w-5 h-5 text-slate-400" />
            <div>
              <p className="text-sm text-slate-400">Precipitation</p>
              <p className="text-white font-medium">
                {current.precip} {unit === 'f' ? 'in' : 'mm'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Wind className="w-5 h-5 text-slate-400" />
            <div>
              <p className="text-sm text-slate-400">UV Index</p>
              <p className="text-white font-medium">{current.uv_index}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Waves className="w-5 h-5 text-slate-400" />
            <div>
              <p className="text-sm text-slate-400">Cloud Cover</p>
              <p className="text-white font-medium">{current.cloudcover}%</p>
            </div>
          </div>
        </div>
      </GlassCard>
    </div>
  );
};

export default MarineWeatherDisplay;
