import { useState, useEffect, useCallback } from 'react';
import { weatherApi } from '../services/weatherApi';
import type { LocationsResponse, LocationResult } from '../types/weather';
import { useDebounce } from './useDebounce';
import { SEARCH_DEBOUNCE_MS } from '../utils/constants';

interface UseLocationsReturn {
  data: LocationResult[];
  loading: boolean;
  error: string | null;
}

export function useLocations(query: string): UseLocationsReturn {
  const [data, setData] = useState<LocationResult[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const debouncedQuery = useDebounce(query, SEARCH_DEBOUNCE_MS);

  const searchLocations = useCallback(async () => {
    if (!debouncedQuery.trim() || debouncedQuery.length < 2) {
      setData([]);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await weatherApi.searchLocations(debouncedQuery);
      setData(response.results || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to search locations');
      setData([]);
    } finally {
      setLoading(false);
    }
  }, [debouncedQuery]);

  useEffect(() => {
    searchLocations();
  }, [searchLocations]);

  return {
    data,
    loading,
    error,
  };
}

export default useLocations;
