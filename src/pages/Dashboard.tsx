import React from 'react';
import { Cloud, CalendarDays, History, Waves, TrendingUp, MapPin } from 'lucide-react';
import { GlassCard } from '../components/common/GlassCard';
import { CurrentWeather } from '../components/weather/CurrentWeather';
import { useWeather } from '../hooks/useWeather';
import { useForecast } from '../hooks/useForecast';
import { ForecastCard } from '../components/weather/ForecastCard';
import { WeatherChart } from '../components/weather/WeatherChart';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import type { LocationResult } from '../types/weather';

interface DashboardProps {
  selectedLocation: string;
}

const Dashboard: React.FC<DashboardProps> = ({ selectedLocation }) => {
  const defaultLocation = selectedLocation || 'London';
  const { data: currentData } = useWeather(defaultLocation);
  const { data: forecastData } = useForecast(defaultLocation, 5);

  const quickStats = [
    { label: 'Current', icon: Cloud, path: '/current', color: 'text-accent-cyan' },
    { label: 'Forecast', icon: CalendarDays, path: '/forecast', color: 'text-violet-400' },
    { label: 'Historical', icon: History, path: '/historical', color: 'text-amber-400' },
    { label: 'Marine', icon: Waves, path: '/marine', color: 'text-blue-400' },
  ];

  return (
    <div className="space-y-8">
      {/* Page header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-slate-400">Overview of weather conditions and quick access to all features</p>
      </div>

      {/* Quick access cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {quickStats.map((stat) => (
          <GlassCard
            key={stat.label}
            hover
            className="p-6 cursor-pointer"
            onClick={() => window.location.href = stat.path}
          >
            <stat.icon className={`w-8 h-8 ${stat.color} mb-3`} />
            <h3 className="text-lg font-semibold text-white">{stat.label}</h3>
            <p className="text-sm text-slate-400 mt-1">View {stat.label.toLowerCase()} data</p>
          </GlassCard>
        ))}
      </div>

      {/* Current weather summary */}
      {currentData && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <CurrentWeather location={defaultLocation} />
          </div>
          <div>
            <GlassCard className="p-6 h-full">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-accent-cyan" />
                Location Info
              </h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-slate-400">City</p>
                  <p className="text-white font-medium">{currentData.location.name}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Region</p>
                  <p className="text-white font-medium">{currentData.location.region}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Country</p>
                  <p className="text-white font-medium">{currentData.location.country}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Timezone</p>
                  <p className="text-white font-medium">{currentData.location.timezone_id}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Local Time</p>
                  <p className="text-white font-medium">{currentData.location.localtime}</p>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      )}

      {/* Forecast preview */}
      {forecastData && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-accent-cyan" />
              5-Day Forecast Preview
            </h2>
            <a href="/forecast" className="text-accent-cyan hover:text-accent-cyan/80 text-sm">
              View full forecast →
            </a>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {Object.values(forecastData.forecast).slice(0, 5).map((day) => (
              <ForecastCard key={day.date} day={day} unit="m" />
            ))}
          </div>
        </div>
      )}

      {/* Temperature chart */}
      {forecastData && (
        <WeatherChart
          data={Object.values(forecastData.forecast)}
          unit="m"
          type="temperature"
        />
      )}
    </div>
  );
};

export default Dashboard;
