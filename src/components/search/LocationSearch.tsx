import React, { useState } from 'react';
import { Search, MapPin, Clock, Star, X } from 'lucide-react';
import { GlassInput } from '../common/GlassInput';
import { GlassCard } from '../common/GlassCard';
import { GlassButton } from '../common/GlassButton';
import { useLocations } from '../../hooks/useLocations';
import { useDebounce } from '../../hooks/useDebounce';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { SEARCH_DEBOUNCE_MS, STORAGE_KEYS, MAX_RECENT_SEARCHES } from '../../utils/constants';
import type { LocationResult, RecentSearch, FavoriteLocation } from '../../types/weather';

interface LocationSearchProps {
  onLocationSelect: (location: LocationResult | string) => void;
  selectedLocation?: string;
}

export const LocationSearch: React.FC<LocationSearchProps> = ({
  onLocationSelect,
  selectedLocation,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showResults, setShowResults] = useState(false);
  const debouncedQuery = useDebounce(searchQuery, SEARCH_DEBOUNCE_MS);
  const { data: locations, loading } = useLocations(debouncedQuery);
  
  const [recentSearches, setRecentSearches] = useLocalStorage<RecentSearch[]>(
    STORAGE_KEYS.RECENT_SEARCHES,
    []
  );
  const [favorites, setFavorites] = useLocalStorage<FavoriteLocation[]>(
    STORAGE_KEYS.FAVORITE_LOCATIONS,
    []
  );

  const handleLocationSelect = (location: LocationResult) => {
    // Add to recent searches
    const newSearch: RecentSearch = {
      query: location.name,
      timestamp: Date.now(),
    };
    setRecentSearches((prev) => {
      const filtered = prev.filter((s) => s.query !== location.name);
      return [newSearch, ...filtered].slice(0, MAX_RECENT_SEARCHES);
    });

    onLocationSelect(location);
    setSearchQuery('');
    setShowResults(false);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      const newSearch: RecentSearch = {
        query: searchQuery.trim(),
        timestamp: Date.now(),
      };
      setRecentSearches((prev) => {
        const filtered = prev.filter((s) => s.query !== searchQuery.trim());
        return [newSearch, ...filtered].slice(0, MAX_RECENT_SEARCHES);
      });

      onLocationSelect(searchQuery.trim());
      setSearchQuery('');
      setShowResults(false);
    }
  };

  const toggleFavorite = (location: LocationResult) => {
    setFavorites((prev) => {
      const exists = prev.find((f) => f.id === location.id);
      if (exists) {
        return prev.filter((f) => f.id !== location.id);
      }
      const newFavorite: FavoriteLocation = {
        id: location.id,
        name: location.name,
        country: location.country,
        region: location.region,
        lat: location.lat,
        lon: location.lon,
      };
      return [...prev, newFavorite];
    });
  };

  const isFavorite = (locationId: number) => {
    return favorites.some((f) => f.id === locationId);
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
  };

  return (
    <div className="space-y-6">
      {/* Search input */}
      <form onSubmit={handleSearchSubmit}>
        <div className="relative">
          <GlassInput
            type="text"
            placeholder="Search for a city, region, or coordinates..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowResults(true);
            }}
            onFocus={() => setShowResults(true)}
            icon={<Search className="w-4 h-4" />}
          />
          
          {/* Search Results Dropdown */}
          {showResults && (
            <>
              <div
                className="fixed inset-0 z-0"
                onClick={() => setShowResults(false)}
              />
              <GlassCard className="absolute top-full left-0 right-0 mt-2 z-10 max-h-80 overflow-hidden">
                {loading ? (
                  <div className="p-4 text-center text-slate-400">Searching...</div>
                ) : locations.length > 0 ? (
                  <ul className="max-h-64 overflow-y-auto">
                    {locations.map((location) => (
                      <li
                        key={location.id}
                        className="flex items-center justify-between px-4 py-3 hover:bg-white/[0.05] border-b border-white/[0.05] last:border-0 transition-colors"
                      >
                        <button
                          onClick={() => handleLocationSelect(location)}
                          className="flex-1 text-left"
                        >
                          <div className="flex items-center gap-3">
                            <MapPin className="w-4 h-4 text-accent-cyan" />
                            <div>
                              <p className="text-white font-medium">{location.name}</p>
                              <p className="text-sm text-slate-400">
                                {location.region}, {location.country}
                              </p>
                            </div>
                          </div>
                        </button>
                        <button
                          onClick={() => toggleFavorite(location)}
                          className={`p-2 rounded-lg transition-colors ${
                            isFavorite(location.id)
                              ? 'text-amber-400'
                              : 'text-slate-500 hover:text-amber-400'
                          }`}
                        >
                          <Star className={`w-4 h-4 ${isFavorite(location.id) ? 'fill-current' : ''}`} />
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : searchQuery.length >= 2 ? (
                  <div className="p-4 text-center text-slate-400">
                    No locations found. Press Enter to search anyway.
                  </div>
                ) : null}

                {/* Recent searches */}
                {!searchQuery && recentSearches.length > 0 && (
                  <div className="border-t border-white/[0.08]">
                    <div className="flex items-center justify-between px-4 py-2 bg-white/[0.02]">
                      <div className="flex items-center gap-2 text-slate-400">
                        <Clock className="w-4 h-4" />
                        <span className="text-sm">Recent Searches</span>
                      </div>
                      <button
                        onClick={clearRecentSearches}
                        className="text-xs text-slate-500 hover:text-rose-400 transition-colors"
                      >
                        Clear
                      </button>
                    </div>
                    <ul>
                      {recentSearches.map((search, index) => (
                        <li
                          key={index}
                          onClick={() => {
                            onLocationSelect(search.query);
                            setShowResults(false);
                          }}
                          className="px-4 py-2 hover:bg-white/[0.05] cursor-pointer text-slate-300 transition-colors"
                        >
                          {search.query}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </GlassCard>
            </>
          )}
        </div>
      </form>

      {/* Favorites */}
      {favorites.length > 0 && (
        <GlassCard className="p-4">
          <div className="flex items-center gap-2 text-amber-400 mb-4">
            <Star className="w-5 h-5 fill-current" />
            <h3 className="font-semibold">Favorite Locations</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {favorites.map((fav) => (
              <GlassButton
                key={fav.id}
                variant="secondary"
                size="sm"
                onClick={() => onLocationSelect(fav.name)}
                icon={<MapPin className="w-3 h-3" />}
              >
                {fav.name}
              </GlassButton>
            ))}
          </div>
        </GlassCard>
      )}

      {/* Current selection */}
      {selectedLocation && (
        <GlassCard className="p-4 bg-accent-cyan/10 border-accent-cyan/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-accent-cyan" />
              <div>
                <p className="text-sm text-slate-400">Current Location</p>
                <p className="text-white font-medium">{selectedLocation}</p>
              </div>
            </div>
            <button
              onClick={() => onLocationSelect('')}
              className="p-2 text-slate-400 hover:text-rose-400 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </GlassCard>
      )}
    </div>
  );
};

export default LocationSearch;
