import React, { useState } from 'react';
import { Cloud, Thermometer, Wind, Droplets } from 'lucide-react';
import { GlassCard } from '../components/common/GlassCard';
import { GlassButton } from '../components/common/GlassButton';
import { CurrentWeather } from '../components/weather/CurrentWeather';
import { LocationSearch } from '../components/search/LocationSearch';
import type { LocationResult, WeatherUnit } from '../types/weather';

const Current: React.FC = () => {
  const [location, setLocation] = useState<string>('London');
  const [unit, setUnit] = useState<WeatherUnit>('m');

  const handleLocationSelect = (loc: LocationResult | string) => {
    if (typeof loc === 'string') {
      setLocation(loc || 'London');
    } else {
      setLocation(loc.name);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
            <Cloud className="w-8 h-8 text-accent-cyan" />
            Current Weather
          </h1>
          <p className="text-slate-400">Real-time weather conditions for any location</p>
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

      {/* Current weather display */}
      <CurrentWeather location={location} unit={unit} />

      {/* Quick location buttons */}
      <GlassCard className="p-4">
        <h3 className="text-sm font-medium text-slate-400 mb-3">Quick Access</h3>
        <div className="flex flex-wrap gap-2">
          {['London', 'New York', 'Tokyo', 'Sydney', 'Paris', 'Dubai'].map((city) => (
            <GlassButton
              key={city}
              variant={location === city ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setLocation(city)}
            >
              {city}
            </GlassButton>
          ))}
        </div>
      </GlassCard>
    </div>
  );
};

export default Current;
