import { useState, useEffect, useCallback } from 'react';
import { weatherApi } from '../services/weatherApi';
import type { ForecastResponse, WeatherUnit } from '../types/weather';

interface UseForecastReturn {
  data: ForecastResponse | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useForecast(
  query: string,
  days: number = 7,
  unit: WeatherUnit = 'm'
): UseForecastReturn {
  const [data, setData] = useState<ForecastResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchForecast = useCallback(async () => {
    if (!query.trim()) {
      setData(null);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await weatherApi.getForecast(query, days, unit);
      setData(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch forecast data');
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [query, days, unit]);

  useEffect(() => {
    fetchForecast();
  }, [fetchForecast]);

  return {
    data,
    loading,
    error,
    refetch: fetchForecast,
  };
}

export default useForecast;
