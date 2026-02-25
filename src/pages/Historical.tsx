import React, { useState } from 'react';
import { History, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import { format, subDays } from 'date-fns';
import { GlassCard } from '../components/common/GlassCard';
import { GlassButton } from '../components/common/GlassButton';
import { LocationSearch } from '../components/search/LocationSearch';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { ErrorMessage } from '../components/common/ErrorMessage';
import { WeatherIcon } from '../components/weather/WeatherIcon';
import { useHistorical } from '../hooks/useHistorical';
import {
  formatTemperature,
  formatDate,
  formatDayName,
} from '../utils/formatters';
import type { LocationResult, WeatherUnit, HistoricalDay } from '../types/weather';

const Historical: React.FC = () => {
  const [location, setLocation] = useState<string>('London');
  const [selectedDate, setSelectedDate] = useState<string>(
    format(subDays(new Date(), 1), 'yyyy-MM-dd')
  );
  const [unit, setUnit] = useState<WeatherUnit>('m');

  const { data, loading, error, refetch } = useHistorical(location, selectedDate, unit);

  const handleLocationSelect = (loc: LocationResult | string) => {
    if (typeof loc === 'string') {
      setLocation(loc || 'London');
    } else {
      setLocation(loc.name);
    }
  };

  const handleDateChange = (days: number) => {
    const currentDate = new Date(selectedDate);
    const newDate = subDays(currentDate, days);
    setSelectedDate(format(newDate, 'yyyy-MM-dd'));
  };

  const historicalDay = data?.historical?.[selectedDate];

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
            <History className="w-8 h-8 text-amber-400" />
            Historical Weather
          </h1>
          <p className="text-slate-400">Access past weather data for any location</p>
        </div>

        {/* Unit selector */}
        <div className="flex items-center gap-2 bg-white/[0.05] rounded-xl p-1">
          {(['m', 's', 'f'] as WeatherUnit[]).map((u) => (
            <button
              key={u}
              onClick={() => setUnit(u)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                unit === u
                  ? 'bg-accent-cyan/20 text-white border border-accent-cyan/50'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {u === 'm' ? 'Metric' : u === 's' ? 'Scientific' : 'Imperial'}
            </button>
          ))}
        </div>
      </div>

      {/* Search */}
      <LocationSearch
        onLocationSelect={handleLocationSelect}
        selectedLocation={location}
      />

      {/* Date selector */}
      <GlassCard className="p-4">
        <div className="flex items-center justify-between">
          <GlassButton
            variant="secondary"
            size="sm"
            onClick={() => handleDateChange(1)}
            icon={<ChevronLeft className="w-4 h-4" />}
          >
            Previous Day
          </GlassButton>

          <div className="flex items-center gap-3">
            <Calendar className="w-5 h-5 text-accent-cyan" />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              max={format(subDays(new Date(), 1), 'yyyy-MM-dd')}
              className="bg-white/[0.08] border border-white/[0.15] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-accent-cyan/50"
            />
          </div>

          <GlassButton
            variant="secondary"
            size="sm"
            onClick={() => handleDateChange(-1)}
            icon={<ChevronRight className="w-4 h-4" />}
          >
            Next Day
          </GlassButton>
        </div>
      </GlassCard>

      {/* Loading state */}
      {loading && (
        <GlassCard className="p-12 flex items-center justify-center">
          <LoadingSpinner size="lg" />
        </GlassCard>
      )}

      {/* Error state */}
      {error && <ErrorMessage message={error} onRetry={refetch} />}

      {/* Historical data */}
      {historicalDay && !loading && (
        <div className="space-y-6">
          {/* Date header */}
          <GlassCard className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white">
                  {formatDayName(selectedDate)}
                </h2>
                <p className="text-slate-400">{formatDate(selectedDate, 'MMMM dd, yyyy')}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-slate-400">Location</p>
                <p className="text-white font-medium">{data?.location.name}</p>
              </div>
            </div>
          </GlassCard>

          {/* Weather summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <GlassCard className="p-6 text-center">
              <WeatherIcon
                code={historicalDay.hourly?.[0]?.weather_code || 113}
                size={64}
                className="mx-auto mb-4"
              />
              <p className="text-4xl font-bold text-white mb-2">
                {formatTemperature(historicalDay.avgtemp, unit)}
              </p>
              <p className="text-slate-400">Average Temperature</p>
            </GlassCard>

            <GlassCard className="p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Temperature Range</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">High</span>
                  <span className="text-2xl font-bold text-rose-400">
                    {formatTemperature(historicalDay.maxtemp, unit)}
                  </span>
                </div>
                <div className="w-full h-2 bg-white/[0.1] rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-blue-400 to-rose-400 rounded-full" style={{ width: '100%' }} />
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Low</span>
                  <span className="text-2xl font-bold text-blue-400">
                    {formatTemperature(historicalDay.mintemp, unit)}
                  </span>
                </div>
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Day Details</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-slate-400">Sunrise</span>
                  <span className="text-white">{historicalDay.astro.sunrise}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Sunset</span>
                  <span className="text-white">{historicalDay.astro.sunset}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Moon Phase</span>
                  <span className="text-white">{historicalDay.astro.moon_phase}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">UV Index</span>
                  <span className="text-white">{historicalDay.uv_index}</span>
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Hourly data table */}
          {historicalDay.hourly && historicalDay.hourly.length > 0 && (
            <GlassCard className="p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Hourly Data</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/[0.1]">
                      <th className="text-left py-3 px-4 text-slate-400 font-medium">Time</th>
                      <th className="text-left py-3 px-4 text-slate-400 font-medium">Temp</th>
                      <th className="text-left py-3 px-4 text-slate-400 font-medium">Condition</th>
                      <th className="text-left py-3 px-4 text-slate-400 font-medium">Wind</th>
                      <th className="text-left py-3 px-4 text-slate-400 font-medium">Humidity</th>
                      <th className="text-left py-3 px-4 text-slate-400 font-medium">Precip</th>
                    </tr>
                  </thead>
                  <tbody>
                    {historicalDay.hourly.slice(0, 12).map((hour, index) => (
                      <tr key={index} className="border-b border-white/[0.05] hover:bg-white/[0.02]">
                        <td className="py-3 px-4 text-white">
                          {hour.time.slice(0, 2)}:{hour.time.slice(2)}
                        </td>
                        <td className="py-3 px-4 text-white">
                          {formatTemperature(hour.temperature, unit)}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <WeatherIcon code={hour.weather_code} size={20} />
                            <span className="text-slate-300 text-sm">
                              {hour.weather_descriptions[0]}
                            </span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-slate-300">
                          {hour.wind_speed} {unit === 'f' ? 'mph' : 'km/h'} {hour.wind_dir}
                        </td>
                        <td className="py-3 px-4 text-slate-300">{hour.humidity}%</td>
                        <td className="py-3 px-4 text-slate-300">{hour.precip} mm</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </GlassCard>
          )}
        </div>
      )}
    </div>
  );
};

export default Historical;
