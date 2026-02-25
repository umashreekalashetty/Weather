import React, { useState } from 'react';
import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react';
import { GlassCard } from '../components/common/GlassCard';
import { GlassButton } from '../components/common/GlassButton';
import { ForecastCard } from '../components/weather/ForecastCard';
import { WeatherChart } from '../components/weather/WeatherChart';
import { LocationSearch } from '../components/search/LocationSearch';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { ErrorMessage } from '../components/common/ErrorMessage';
import { useForecast } from '../hooks/useForecast';
import { FORECAST_DAYS_OPTIONS } from '../utils/constants';
import type { LocationResult, WeatherUnit } from '../types/weather';

const Forecast: React.FC = () => {
  const [location, setLocation] = useState<string>('London');
  const [days, setDays] = useState<number>(7);
  const [unit, setUnit] = useState<WeatherUnit>('m');

  const { data, loading, error, refetch } = useForecast(location, days, unit);

  const handleLocationSelect = (loc: LocationResult | string) => {
    if (typeof loc === 'string') {
      setLocation(loc || 'London');
    } else {
      setLocation(loc.name);
    }
  };

  const forecastDays = data ? Object.values(data.forecast) : [];

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
            <CalendarDays className="w-8 h-8 text-violet-400" />
            Weather Forecast
          </h1>
          <p className="text-slate-400">Multi-day weather predictions and trends</p>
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

      {/* Days selector */}
      <GlassCard className="p-4">
        <div className="flex items-center justify-between">
          <span className="text-slate-400">Forecast Period:</span>
          <div className="flex items-center gap-2">
            {FORECAST_DAYS_OPTIONS.map((d) => (
              <button
                key={d}
                onClick={() => setDays(d)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  days === d
                    ? 'bg-violet-500/20 text-white border border-violet-500/50'
                    : 'text-slate-400 hover:text-white hover:bg-white/[0.05]'
                }`}
              >
                {d} Days
              </button>
            ))}
          </div>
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

      {/* Forecast data */}
      {data && !loading && (
        <div className="space-y-6">
          {/* Location info */}
          <GlassCard className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white">{data.location.name}</h2>
                <p className="text-slate-400">{data.location.region}, {data.location.country}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-slate-400">Local Time</p>
                <p className="text-white font-medium">{data.location.localtime}</p>
              </div>
            </div>
          </GlassCard>

          {/* Forecast cards */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Daily Forecast</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
              {forecastDays.map((day) => (
                <ForecastCard key={day.date} day={day} unit={unit} />
              ))}
            </div>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <WeatherChart data={forecastDays} unit={unit} type="temperature" />
            <WeatherChart data={forecastDays} unit={unit} type="precipitation" />
          </div>
        </div>
      )}
    </div>
  );
};

export default Forecast;
