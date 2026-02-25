import { useState, useEffect, useCallback } from 'react';
import { weatherApi } from '../services/weatherApi';
import type { MarineResponse, WeatherUnit } from '../types/weather';

interface UseMarineReturn {
  data: MarineResponse | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useMarine(
  query: string,
  unit: WeatherUnit = 'm'
): UseMarineReturn {
  const [data, setData] = useState<MarineResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchMarine = useCallback(async () => {
    if (!query.trim()) {
      setData(null);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await weatherApi.getMarineWeather(query, unit);
      setData(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch marine weather data');
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [query, unit]);

  useEffect(() => {
    fetchMarine();
  }, [fetchMarine]);

  return {
    data,
    loading,
    error,
    refetch: fetchMarine,
  };
}

export default useMarine;
