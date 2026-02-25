import { useState, useEffect, useCallback } from 'react';
import { weatherApi } from '../services/weatherApi';
import type { HistoricalResponse, WeatherUnit } from '../types/weather';

interface UseHistoricalReturn {
  data: HistoricalResponse | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useHistorical(
  query: string,
  date: string,
  unit: WeatherUnit = 'm'
): UseHistoricalReturn {
  const [data, setData] = useState<HistoricalResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchHistorical = useCallback(async () => {
    if (!query.trim() || !date) {
      setData(null);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await weatherApi.getHistorical(query, date, unit);
      setData(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch historical data');
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [query, date, unit]);

  useEffect(() => {
    fetchHistorical();
  }, [fetchHistorical]);

  return {
    data,
    loading,
    error,
    refetch: fetchHistorical,
  };
}

export function useHistoricalRange(
  query: string,
  startDate: string,
  endDate: string,
  unit: WeatherUnit = 'm'
): UseHistoricalReturn {
  const [data, setData] = useState<HistoricalResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchHistoricalRange = useCallback(async () => {
    if (!query.trim() || !startDate || !endDate) {
      setData(null);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await weatherApi.getHistoricalRange(query, startDate, endDate, unit);
      setData(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch historical data');
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [query, startDate, endDate, unit]);

  useEffect(() => {
    fetchHistoricalRange();
  }, [fetchHistoricalRange]);

  return {
    data,
    loading,
    error,
    refetch: fetchHistoricalRange,
  };
}

export default useHistorical;
