import React, { useState } from 'react';
import { MapPin, Search, Star, Clock, Trash2, ExternalLink } from 'lucide-react';
import { GlassCard } from '../components/common/GlassCard';
import { GlassButton } from '../components/common/GlassButton';
import { GlassInput } from '../components/common/GlassInput';
import { useLocations } from '../hooks/useLocations';
import { useDebounce } from '../hooks/useDebounce';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { SEARCH_DEBOUNCE_MS, STORAGE_KEYS, DEFAULT_LOCATIONS } from '../utils/constants';
import type { LocationResult, FavoriteLocation, RecentSearch } from '../types/weather';

const Locations: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedQuery = useDebounce(searchQuery, SEARCH_DEBOUNCE_MS);
  const { data: searchResults, loading } = useLocations(debouncedQuery);

  const [favorites, setFavorites] = useLocalStorage<FavoriteLocation[]>(
    STORAGE_KEYS.FAVORITE_LOCATIONS,
    []
  );
  const [recentSearches, setRecentSearches] = useLocalStorage<RecentSearch[]>(
    STORAGE_KEYS.RECENT_SEARCHES,
    []
  );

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

  const removeFavorite = (id: number) => {
    setFavorites((prev) => prev.filter((f) => f.id !== id));
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
  };

  const isFavorite = (locationId: number) => {
    return favorites.some((f) => f.id === locationId);
  };

  const handleLocationClick = (locationName: string) => {
    window.location.href = `/current?location=${encodeURIComponent(locationName)}`;
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
          <MapPin className="w-8 h-8 text-accent-cyan" />
          Locations
        </h1>
        <p className="text-slate-400">Manage your favorite locations and search history</p>
      </div>

      {/* Search */}
      <GlassCard className="p-4">
        <GlassInput
          type="text"
          placeholder="Search for cities, regions, or countries..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          icon={<Search className="w-4 h-4" />}
        />

        {/* Search results */}
        {searchQuery.length >= 2 && (
          <div className="mt-4">
            {loading ? (
              <p className="text-slate-400 text-center py-4">Searching...</p>
            ) : searchResults.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {searchResults.map((location) => (
                  <div
                    key={location.id}
                    className="flex items-center justify-between p-3 bg-white/[0.05] rounded-xl hover:bg-white/[0.08] transition-colors"
                  >
                    <button
                      onClick={() => handleLocationClick(location.name)}
                      className="flex-1 text-left"
                    >
                      <p className="text-white font-medium">{location.name}</p>
                      <p className="text-sm text-slate-400">
                        {location.region}, {location.country}
                      </p>
                    </button>
                    <button
                      onClick={() => toggleFavorite(location)}
                      className={`p-2 rounded-lg transition-colors ${
                        isFavorite(location.id)
                          ? 'text-amber-400'
                          : 'text-slate-500 hover:text-amber-400'
                      }`}
                    >
                      <Star className={`w-5 h-5 ${isFavorite(location.id) ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-slate-400 text-center py-4">No locations found</p>
            )}
          </div>
        )}
      </GlassCard>

      {/* Favorites */}
      <GlassCard className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-amber-400">
            <Star className="w-5 h-5 fill-current" />
            <h2 className="text-lg font-semibold">Favorite Locations</h2>
          </div>
          <span className="text-sm text-slate-500">{favorites.length} saved</span>
        </div>

        {favorites.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {favorites.map((fav) => (
              <div
                key={fav.id}
                className="flex items-center justify-between p-4 bg-white/[0.05] rounded-xl hover:bg-white/[0.08] transition-colors group"
              >
                <button
                  onClick={() => handleLocationClick(fav.name)}
                  className="flex-1 text-left"
                >
                  <p className="text-white font-medium">{fav.name}</p>
                  <p className="text-sm text-slate-400">
                    {fav.region}, {fav.country}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    {fav.lat.toFixed(2)}, {fav.lon.toFixed(2)}
                  </p>
                </button>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleLocationClick(fav.name)}
                    className="p-2 text-slate-500 hover:text-accent-cyan transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => removeFavorite(fav.id)}
                    className="p-2 text-slate-500 hover:text-rose-400 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-slate-400 text-center py-8">
            No favorite locations yet. Search and star locations to add them here.
          </p>
        )}
      </GlassCard>

      {/* Recent searches */}
      <GlassCard className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-slate-400">
            <Clock className="w-5 h-5" />
            <h2 className="text-lg font-semibold text-white">Recent Searches</h2>
          </div>
          {recentSearches.length > 0 && (
            <GlassButton variant="ghost" size="sm" onClick={clearRecentSearches}>
              Clear All
            </GlassButton>
          )}
        </div>

        {recentSearches.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {recentSearches.map((search, index) => (
              <GlassButton
                key={index}
                variant="secondary"
                size="sm"
                onClick={() => handleLocationClick(search.query)}
              >
                {search.query}
              </GlassButton>
            ))}
          </div>
        ) : (
          <p className="text-slate-400 text-center py-8">
            No recent searches. Start searching for locations to see them here.
          </p>
        )}
      </GlassCard>

      {/* Popular locations */}
      <GlassCard className="p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Popular Locations</h2>
        <div className="flex flex-wrap gap-2">
          {DEFAULT_LOCATIONS.map((loc) => (
            <GlassButton
              key={loc.name}
              variant="secondary"
              size="sm"
              onClick={() => handleLocationClick(loc.name)}
              icon={<MapPin className="w-3 h-3" />}
            >
              {loc.name}
            </GlassButton>
          ))}
        </div>
      </GlassCard>
    </div>
  );
};

export default Locations;
