import React from 'react';
import { Search, Bell, User } from 'lucide-react';
import { GlassInput } from '../common/GlassInput';
import { useLocations } from '../../hooks/useLocations';
import { useDebounce } from '../../hooks/useDebounce';
import { SEARCH_DEBOUNCE_MS } from '../../utils/constants';
import type { LocationResult } from '../../types/weather';

interface HeaderProps {
  onLocationSelect?: (location: LocationResult) => void;
}

export const Header: React.FC<HeaderProps> = ({ onLocationSelect }) => {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [showResults, setShowResults] = React.useState(false);
  const debouncedQuery = useDebounce(searchQuery, SEARCH_DEBOUNCE_MS);
  const { data: locations, loading } = useLocations(debouncedQuery);

  const handleLocationClick = (location: LocationResult) => {
    if (onLocationSelect) {
      onLocationSelect(location);
    }
    setSearchQuery('');
    setShowResults(false);
  };

  return (
    <header className="h-16 fixed top-0 right-0 left-64 z-40 flex items-center px-8">
      {/* Glass background */}
      <div className="absolute inset-0 bg-navy-900/80 backdrop-blur-xl border-b border-white/[0.08]" />
      
      {/* Content */}
      <div className="relative z-10 flex items-center justify-between w-full">
        {/* Search */}
        <div className="relative w-96">
          <GlassInput
            type="text"
            placeholder="Search locations..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowResults(true);
            }}
            onFocus={() => setShowResults(true)}
            icon={<Search className="w-4 h-4" />}
          />
          
          {/* Search Results Dropdown */}
          {showResults && (searchQuery.length >= 2 || locations.length > 0) && (
            <>
              <div 
                className="fixed inset-0 z-0" 
                onClick={() => setShowResults(false)}
              />
              <div className="absolute top-full left-0 right-0 mt-2 bg-navy-800/95 backdrop-blur-xl border border-white/[0.15] rounded-xl shadow-glass overflow-hidden z-10">
                {loading ? (
                  <div className="p-4 text-center text-slate-400">
                    Searching...
                  </div>
                ) : locations.length > 0 ? (
                  <ul className="max-h-64 overflow-y-auto">
                    {locations.map((location) => (
                      <li
                        key={location.id}
                        onClick={() => handleLocationClick(location)}
                        className="px-4 py-3 hover:bg-white/[0.05] cursor-pointer border-b border-white/[0.05] last:border-0 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-white font-medium">{location.name}</p>
                            <p className="text-sm text-slate-400">
                              {location.region}, {location.country}
                            </p>
                          </div>
                          <span className="text-xs text-slate-500">
                            {location.timezone_id}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : searchQuery.length >= 2 ? (
                  <div className="p-4 text-center text-slate-400">
                    No locations found
                  </div>
                ) : null}
              </div>
            </>
          )}
        </div>

        {/* Right side actions */}
        <div className="flex items-center gap-4">
          <button className="relative p-2 text-slate-400 hover:text-white transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-accent-cyan rounded-full" />
          </button>
          <button className="flex items-center gap-2 p-2 text-slate-400 hover:text-white transition-colors">
            <div className="w-8 h-8 rounded-full bg-accent-violet/30 flex items-center justify-center">
              <User className="w-4 h-4" />
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
