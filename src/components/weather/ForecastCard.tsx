import React from 'react';
import { GlassCard } from '../common/GlassCard';
import { WeatherIcon } from './WeatherIcon';
import { formatTemperature, formatShortDayName, formatDate } from '../../utils/formatters';
import type { ForecastDay, WeatherUnit } from '../../types/weather';

interface ForecastCardProps {
  day: ForecastDay;
  unit: WeatherUnit;
}

export const ForecastCard: React.FC<ForecastCardProps> = ({ day, unit }) => {
  // Get midday weather for the icon (around 12:00)
  const middayHour = day.hourly?.find(h => h.time === '1200') || day.hourly?.[0];
  const weatherCode = middayHour?.weather_code || 113;

  return (
    <GlassCard className="p-4 hover:shadow-glow transition-all duration-300">
      <div className="text-center">
        <p className="text-sm font-medium text-slate-400 mb-1">
          {formatShortDayName(day.date)}
        </p>
        <p className="text-xs text-slate-500 mb-3">
          {formatDate(day.date, 'MMM dd')}
        </p>
        
        <div className="flex justify-center mb-3">
          <WeatherIcon code={weatherCode} size={40} />
        </div>
        
        <div className="space-y-1">
          <p className="text-xl font-bold text-white">
            {formatTemperature(day.maxtemp, unit)}
          </p>
          <p className="text-sm text-slate-400">
            {formatTemperature(day.mintemp, unit)}
          </p>
        </div>
        
        {day.hourly && day.hourly[0]?.chanceofrain > 0 && (
          <p className="text-xs text-blue-400 mt-2">
            {day.hourly[0].chanceofrain}% rain
          </p>
        )}
        
        <div className="mt-3 pt-3 border-t border-white/[0.08]">
          <div className="flex justify-between text-xs text-slate-500">
            <span>{day.astro.sunrise}</span>
            <span>{day.astro.sunset}</span>
          </div>
        </div>
      </div>
    </GlassCard>
  );
};

export default ForecastCard;
