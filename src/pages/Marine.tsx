import React, { useState } from 'react';
import { Waves, Anchor, MapPin } from 'lucide-react';
import { GlassCard } from '../components/common/GlassCard';
import { GlassButton } from '../components/common/GlassButton';
import { MarineWeatherDisplay } from '../components/weather/MarineWeather';
import { LocationSearch } from '../components/search/LocationSearch';
import { MARINE_LOCATIONS } from '../utils/constants';
import type { LocationResult, WeatherUnit } from '../types/weather';

const Marine: React.FC = () => {
  const [location, setLocation] = useState<string>('Miami');
  const [unit, setUnit] = useState<WeatherUnit>('m');

  const handleLocationSelect = (loc: LocationResult | string) => {
    if (typeof loc === 'string') {
      setLocation(loc || 'Miami');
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
            <Waves className="w-8 h-8 text-blue-400" />
            Marine Weather
          </h1>
          <p className="text-slate-400">Specialized weather data for marine and coastal locations</p>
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

      {/* Quick marine locations */}
      <GlassCard className="p-4">
        <div className="flex items-center gap-2 text-blue-400 mb-3">
          <Anchor className="w-5 h-5" />
          <h3 className="font-semibold">Popular Marine Locations</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {MARINE_LOCATIONS.map((loc) => (
            <GlassButton
              key={loc.name}
              variant={location === loc.name ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setLocation(loc.name)}
              icon={<MapPin className="w-3 h-3" />}
            >
              {loc.name}
            </GlassButton>
          ))}
        </div>
      </GlassCard>

      {/* Marine weather display */}
      <MarineWeatherDisplay location={location} unit={unit} />

      {/* Marine info */}
      <GlassCard className="p-6">
        <h3 className="text-lg font-semibold text-white mb-4">About Marine Weather</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-slate-400">
          <div>
            <h4 className="text-white font-medium mb-2">Sea Temperature</h4>
            <p className="text-sm">
              Sea surface temperature is a critical factor for marine activities including 
              fishing, diving, and water sports. It affects marine life distribution and 
              weather patterns.
            </p>
          </div>
          <div>
            <h4 className="text-white font-medium mb-2">Wind Conditions</h4>
            <p className="text-sm">
              Wind speed and direction are essential for sailing, boating safety, and 
              predicting wave conditions. Marine forecasts include detailed wind data 
              for coastal and offshore areas.
            </p>
          </div>
          <div>
            <h4 className="text-white font-medium mb-2">Visibility</h4>
            <p className="text-sm">
              Marine visibility affects navigation safety and is influenced by fog, 
              precipitation, and sea spray. Good visibility is crucial for safe maritime 
              operations.
            </p>
          </div>
          <div>
            <h4 className="text-white font-medium mb-2">UV Index</h4>
            <p className="text-sm">
              The UV index at sea can be significantly higher due to reflection from 
              the water surface. Extra precautions are recommended for extended time 
              on the water.
            </p>
          </div>
        </div>
      </GlassCard>
    </div>
  );
};

export default Marine;
