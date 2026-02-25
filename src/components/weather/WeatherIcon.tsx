import React from 'react';
import {
  Sun,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudFog,
  CloudDrizzle,
  Wind,
  Droplets,
} from 'lucide-react';

interface WeatherIconProps {
  code: number;
  className?: string;
  size?: number;
}

// Map Weatherstack codes to icons
const getIconComponent = (code: number): React.ElementType => {
  // Sunny/Clear
  if (code === 113) return Sun;
  
  // Partly cloudy, cloudy, overcast
  if ([116, 119, 122].includes(code)) return Cloud;
  
  // Fog, mist, freezing fog
  if ([143, 248, 260].includes(code)) return CloudFog;
  
  // Drizzle, freezing drizzle
  if ([176, 263, 266, 281, 284, 185, 182].includes(code)) return CloudDrizzle;
  
  // Rain, freezing rain
  if ([293, 296, 299, 302, 305, 308, 311, 314, 353, 356, 359].includes(code)) return CloudRain;
  
  // Snow, sleet, ice pellets
  if ([179, 227, 230, 323, 326, 329, 332, 335, 338, 350, 362, 365, 368, 371, 374, 377, 317, 320].includes(code)) return CloudSnow;
  
  // Thunder
  if ([200, 386, 389, 392, 395].includes(code)) return CloudLightning;
  
  // Wind, blowing snow, blizzard
  if ([227, 230].includes(code)) return Wind;
  
  // Default
  return Cloud;
};

// Get color based on weather code
const getIconColor = (code: number): string => {
  if (code === 113) return 'text-amber-400'; // Sunny
  if ([116, 119, 122].includes(code)) return 'text-slate-400'; // Cloudy
  if ([143, 248, 260].includes(code)) return 'text-slate-500'; // Fog
  if ([176, 263, 266, 281, 284, 293, 296, 299, 302, 305, 308, 311, 314, 353, 356, 359].includes(code)) return 'text-blue-400'; // Rain
  if ([179, 227, 230, 323, 326, 329, 332, 335, 338, 350, 362, 365, 368, 371, 374, 377, 317, 320].includes(code)) return 'text-cyan-200'; // Snow
  if ([200, 386, 389, 392, 395].includes(code)) return 'text-violet-400'; // Thunder
  return 'text-slate-400';
};

export const WeatherIcon: React.FC<WeatherIconProps> = ({ code, className = '', size = 24 }) => {
  const IconComponent = getIconComponent(code);
  const colorClass = getIconColor(code);
  
  return <IconComponent size={size} className={`${colorClass} ${className}`} />;
};

export default WeatherIcon;
