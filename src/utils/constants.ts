// App Constants

export const APP_NAME = 'Weatherstack Pro';
export const APP_VERSION = '1.0.0';

// Weather condition codes mapping to descriptions
export const WEATHER_CODES: Record<number, string> = {
  113: 'Sunny/Clear',
  116: 'Partly Cloudy',
  119: 'Cloudy',
  122: 'Overcast',
  143: 'Mist',
  176: 'Patchy Rain',
  179: 'Patchy Snow',
  182: 'Patchy Sleet',
  185: 'Patchy Freezing Drizzle',
  200: 'Thundery Outbreaks',
  227: 'Blowing Snow',
  230: 'Blizzard',
  248: 'Fog',
  260: 'Freezing Fog',
  263: 'Patchy Light Drizzle',
  266: 'Light Drizzle',
  281: 'Freezing Drizzle',
  284: 'Heavy Freezing Drizzle',
  293: 'Patchy Light Rain',
  296: 'Light Rain',
  299: 'Moderate Rain',
  302: 'Heavy Rain',
  305: 'Heavy Rain at Times',
  308: 'Very Heavy Rain',
  311: 'Light Freezing Rain',
  314: 'Heavy Freezing Rain',
  317: 'Light Sleet',
  320: 'Moderate/Heavy Sleet',
  323: 'Patchy Light Snow',
  326: 'Light Snow',
  329: 'Patchy Moderate Snow',
  332: 'Moderate Snow',
  335: 'Patchy Heavy Snow',
  338: 'Heavy Snow',
  350: 'Ice Pellets',
  353: 'Light Rain Shower',
  356: 'Moderate/Heavy Rain Shower',
  359: 'Torrential Rain Shower',
  362: 'Light Sleet Shower',
  365: 'Moderate/Heavy Sleet Shower',
  368: 'Light Snow Shower',
  371: 'Moderate/Heavy Snow Shower',
  374: 'Light Shower of Ice Pellets',
  377: 'Moderate/Heavy Shower of Ice Pellets',
  386: 'Patchy Light Rain with Thunder',
  389: 'Moderate/Heavy Rain with Thunder',
  392: 'Patchy Light Snow with Thunder',
  395: 'Moderate/Heavy Snow with Thunder',
};

// Unit labels
export const UNIT_LABELS = {
  m: {
    temperature: '°C',
    speed: 'km/h',
    pressure: 'mb',
    precipitation: 'mm',
    visibility: 'km',
  },
  s: {
    temperature: '°C',
    speed: 'km/h',
    pressure: 'mb',
    precipitation: 'mm',
    visibility: 'km',
  },
  f: {
    temperature: '°F',
    speed: 'mph',
    pressure: 'in',
    precipitation: 'in',
    visibility: 'mi',
  },
};

// Local storage keys
export const STORAGE_KEYS = {
  RECENT_SEARCHES: 'weather_recent_searches',
  FAVORITE_LOCATIONS: 'weather_favorite_locations',
  USER_PREFERENCES: 'weather_user_preferences',
};

// Default locations for quick access
export const DEFAULT_LOCATIONS = [
  { name: 'London', country: 'United Kingdom' },
  { name: 'New York', country: 'United States' },
  { name: 'Tokyo', country: 'Japan' },
  { name: 'Sydney', country: 'Australia' },
  { name: 'Paris', country: 'France' },
  { name: 'Dubai', country: 'United Arab Emirates' },
];

// Marine locations (coastal cities)
export const MARINE_LOCATIONS = [
  { name: 'Miami', coords: '25.7617,-80.1918' },
  { name: 'Honolulu', coords: '21.3099,-157.8581' },
  { name: 'Barcelona', coords: '41.3851,2.1734' },
  { name: 'Cape Town', coords: '-33.9249,18.4241' },
  { name: 'Sydney Harbour', coords: '-33.8688,151.2093' },
  { name: 'Maldives', coords: '3.2028,73.2207' },
];

// Forecast days options
export const FORECAST_DAYS_OPTIONS = [3, 7, 10, 14];

// Date formats
export const DATE_FORMATS = {
  DISPLAY: 'MMM dd, yyyy',
  API: 'yyyy-MM-dd',
  FULL: 'EEEE, MMMM do, yyyy',
  SHORT: 'MMM dd',
};

// Animation durations
export const ANIMATION_DURATION = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
};

// Debounce delay for search
export const SEARCH_DEBOUNCE_MS = 300;

// Max recent searches to store
export const MAX_RECENT_SEARCHES = 10;
