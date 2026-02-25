import { format, parseISO } from 'date-fns';
import { WEATHER_CODES, UNIT_LABELS } from './constants';
import type { WeatherUnit } from '../types/weather';

// Format temperature with unit
export const formatTemperature = (
  temp: number,
  unit: WeatherUnit = 'm'
): string => {
  return `${Math.round(temp)}${UNIT_LABELS[unit].temperature}`;
};

// Format wind speed with unit
export const formatWindSpeed = (
  speed: number,
  unit: WeatherUnit = 'm'
): string => {
  return `${Math.round(speed)} ${UNIT_LABELS[unit].speed}`;
};

// Format pressure with unit
export const formatPressure = (
  pressure: number,
  unit: WeatherUnit = 'm'
): string => {
  return `${pressure} ${UNIT_LABELS[unit].pressure}`;
};

// Format precipitation with unit
export const formatPrecipitation = (
  precip: number,
  unit: WeatherUnit = 'm'
): string => {
  return `${precip} ${UNIT_LABELS[unit].precipitation}`;
};

// Format visibility with unit
export const formatVisibility = (
  visibility: number,
  unit: WeatherUnit = 'm'
): string => {
  return `${visibility} ${UNIT_LABELS[unit].visibility}`;
};

// Format humidity as percentage
export const formatHumidity = (humidity: number): string => {
  return `${humidity}%`;
};

// Format cloud cover as percentage
export const formatCloudCover = (cloudcover: number): string => {
  return `${cloudcover}%`;
};

// Format UV index with description
export const formatUVIndex = (uvIndex: number): { value: string; level: string } => {
  let level = '';
  if (uvIndex <= 2) level = 'Low';
  else if (uvIndex <= 5) level = 'Moderate';
  else if (uvIndex <= 7) level = 'High';
  else if (uvIndex <= 10) level = 'Very High';
  else level = 'Extreme';

  return { value: uvIndex.toString(), level };
};

// Get weather description from code
export const getWeatherDescription = (code: number): string => {
  return WEATHER_CODES[code] || 'Unknown';
};

// Format date for display
export const formatDate = (
  dateString: string,
  formatStr: string = 'MMM dd, yyyy'
): string => {
  try {
    const date = parseISO(dateString);
    return format(date, formatStr);
  } catch {
    return dateString;
  }
};

// Format time from API time string
export const formatTime = (timeString: string): string => {
  try {
    // Handle "12:34 PM" format
    return timeString;
  } catch {
    return timeString;
  }
};

// Format localtime from location
export const formatLocalTime = (localtime: string): string => {
  try {
    const date = new Date(localtime);
    return format(date, 'h:mm a');
  } catch {
    return localtime;
  }
};

// Format local date from location
export const formatLocalDate = (localtime: string): string => {
  try {
    const date = new Date(localtime);
    return format(date, 'EEEE, MMMM do, yyyy');
  } catch {
    return localtime;
  }
};

// Format day name from date
export const formatDayName = (dateString: string): string => {
  try {
    const date = parseISO(dateString);
    return format(date, 'EEEE');
  } catch {
    return dateString;
  }
};

// Format short day name from date
export const formatShortDayName = (dateString: string): string => {
  try {
    const date = parseISO(dateString);
    return format(date, 'EEE');
  } catch {
    return dateString;
  }
};

// Get wind direction arrow
export const getWindDirectionArrow = (direction: string): string => {
  const arrows: Record<string, string> = {
    N: '↑',
    NNE: '↑',
    NE: '↗',
    ENE: '↗',
    E: '→',
    ESE: '↘',
    SE: '↘',
    SSE: '↓',
    S: '↓',
    SSW: '↓',
    SW: '↙',
    WSW: '↙',
    W: '←',
    WNW: '↖',
    NW: '↖',
    NNW: '↑',
  };
  return arrows[direction] || '•';
};

// Format coordinates
export const formatCoordinates = (lat: string | number, lon: string | number): string => {
  const latitude = typeof lat === 'string' ? parseFloat(lat) : lat;
  const longitude = typeof lon === 'string' ? parseFloat(lon) : lon;
  
  const latDir = latitude >= 0 ? 'N' : 'S';
  const lonDir = longitude >= 0 ? 'E' : 'W';
  
  return `${Math.abs(latitude).toFixed(2)}° ${latDir}, ${Math.abs(longitude).toFixed(2)}° ${lonDir}`;
};

// Capitalize first letter
export const capitalize = (str: string): string => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

// Truncate text
export const truncate = (str: string, maxLength: number): string => {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength) + '...';
};

// Format number with commas
export const formatNumber = (num: number): string => {
  return num.toLocaleString();
};
