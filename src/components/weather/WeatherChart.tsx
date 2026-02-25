import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts';
import { GlassCard } from '../common/GlassCard';
import { formatShortDayName } from '../../utils/formatters';
import type { ForecastDay, WeatherUnit } from '../../types/weather';

interface WeatherChartProps {
  data: ForecastDay[];
  unit: WeatherUnit;
  type?: 'temperature' | 'precipitation';
}

export const WeatherChart: React.FC<WeatherChartProps> = ({
  data,
  unit,
  type = 'temperature',
}) => {
  const chartData = data.map((day) => ({
    date: formatShortDayName(day.date),
    maxTemp: day.maxtemp,
    minTemp: day.mintemp,
    avgTemp: day.avgtemp,
    precip: day.hourly?.reduce((sum, h) => sum + h.precip, 0) || 0,
  }));

  const unitLabel = unit === 'f' ? '°F' : '°C';

  const CustomTooltip = ({ active, payload, label }: {
    active?: boolean;
    payload?: Array<{ value: number; dataKey: string }>;
    label?: string;
  }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-navy-900/95 border border-white/[0.15] rounded-lg p-3 shadow-glass">
          <p className="text-white font-medium mb-2">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm text-slate-300">
              {entry.dataKey === 'maxTemp' && `High: ${entry.value}${unitLabel}`}
              {entry.dataKey === 'minTemp' && `Low: ${entry.value}${unitLabel}`}
              {entry.dataKey === 'avgTemp' && `Avg: ${entry.value}${unitLabel}`}
              {entry.dataKey === 'precip' && `Precip: ${entry.value.toFixed(1)}mm`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <GlassCard className="p-6">
      <h3 className="text-lg font-semibold text-white mb-6">
        {type === 'temperature' ? 'Temperature Trend' : 'Precipitation Forecast'}
      </h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          {type === 'temperature' ? (
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorMaxTemp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorMinTemp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis
                dataKey="date"
                stroke="#94a3b8"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="#94a3b8"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${value}°`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="maxTemp"
                stroke="#06b6d4"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorMaxTemp)"
              />
              <Area
                type="monotone"
                dataKey="minTemp"
                stroke="#8b5cf6"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorMinTemp)"
              />
            </AreaChart>
          ) : (
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorPrecip" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.5} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis
                dataKey="date"
                stroke="#94a3b8"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="#94a3b8"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${value}mm`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="precip"
                stroke="#3b82f6"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorPrecip)"
              />
            </AreaChart>
          )}
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
};

export default WeatherChart;
