import { useState, useEffect, useCallback } from 'react';
import { weatherApi } from '../services/weatherApi';
import type { CurrentWeatherResponse, WeatherUnit } from '../types/weather';

interface UseWeatherReturn {
  data: CurrentWeatherResponse | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useWeather(
  query: string,
  unit: WeatherUnit = 'm'
): UseWeatherReturn {
  const [data, setData] = useState<CurrentWeatherResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchWeather = useCallback(async () => {
    if (!query.trim()) {
      setData(null);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await weatherApi.getCurrentWeather(query, unit);
      setData(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch weather data');
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [query, unit]);

  useEffect(() => {
    fetchWeather();
  }, [fetchWeather]);

  return {
    data,
    loading,
    error,
    refetch: fetchWeather,
  };
}

export default useWeather;
