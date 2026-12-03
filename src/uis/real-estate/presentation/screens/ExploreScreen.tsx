import { useState } from 'react';
import { MapPin, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { Chip } from '@core/presentation/ui-kit';
import { useDragScroll } from '@core/presentation/hooks/useDragScroll';
import type { NeighborhoodGuide } from '../../domain/entities/NeighborhoodGuide';
import type { Property } from '../../domain/entities/Property';
import {
  formatNaira,
  NIGERIAN_CITIES,
  type NigerianCity,
} from '../../domain/value-objects/PropertyCategory';
import { SearchBar } from '../components/SearchBar';

interface ExploreScreenProps {
  properties: readonly Property[];
  guides: readonly NeighborhoodGuide[];
  selectedCity: NigerianCity;
  searchQuery: string;
  verifiedOnly: boolean;
  hasActiveFilters: boolean;
  onSelectCity: (city: NigerianCity) => void;
  onSearchChange: (q: string) => void;
  onToggleVerifiedOnly: () => void;
  onOpenFilter: () => void;
  onSelectProperty: (id: string) => void;
}

export function ExploreScreen({
  properties,
  guides,
  selectedCity,
  searchQuery,
  hasActiveFilters,
  onSelectCity,
  onSearchChange,
  onOpenFilter,
  onSelectProperty,
}: ExploreScreenProps) {
  const [pinnedId, setPinnedId] = useState<string>(properties[0]?.id ?? 'parkview-terraces');
  const guidesDrag = useDragScroll();

  const cityFiltered = properties.filter((p) => {
    if (selectedCity !== 'All' && p.cityKey !== selectedCity) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      return `${p.title} ${p.neighborhood} ${p.cityState}`.toLowerCase().includes(q);
    }
    return true;
  });

  const pinnedProperty =
    cityFiltered.find((p) => p.id === pinnedId) ?? cityFiltered[0] ?? properties[0] ?? null;

  const visibleGuides =
    selectedCity === 'All' ? guides : guides.filter((g) => g.city === selectedCity);

  return (
    <div className="pb-4 space-y-4">
      <div className="px-5 pt-1">
        <h2 className="text-[20px] font-bold text-[#111827] tracking-tight">
          Explore
        </h2>
      </div>

      <SearchBar
        value={searchQuery}
        onChange={onSearchChange}
        onOpenFilter={onOpenFilter}
        hasActiveFilters={hasActiveFilters}
      />

      {/* Clean City Tabs */}
      <div className="flex items-center gap-2 px-5 overflow-x-auto no-scrollbar">
        {NIGERIAN_CITIES.map((city) => {
          const active = selectedCity === city;
          return (
            <Chip
              key={city}
              active={active}
              layoutId="explore-city-chip"
              onClick={() => onSelectCity(city)}
            >
              {city === 'All' ? 'All Cities' : city}
            </Chip>
          );
        })}
      </div>

      {/* Map with Naira Pins */}
      <div className="px-5">
        <div className="relative h-[206px] rounded-[24px] overflow-hidden border border-[#E5E9E7] bg-[#F2F4F1]">
          <svg viewBox="0 0 340 210" className="w-full h-full">
            <rect width="340" height="210" fill="#F4F3EE" />
            <path d="M 0 135 Q 115 118 215 148 T 340 124 L 340 210 L 0 210 Z" fill="#C9E3E8" />
            <path d="M 0 22 Q 65 8 98 55 L 0 78 Z" fill="#DDECD8" />
            <path d="M 235 0 Q 295 25 340 15 L 340 80 L 252 65 Z" fill="#DDECD8" />
            <path d="M 0 68 L 340 84" stroke="#FFFFFF" strokeWidth="4" />
            <path d="M 0 112 L 340 98" stroke="#FFFFFF" strokeWidth="2.5" />
            <path d="M 88 0 L 114 165" stroke="#FFFFFF" strokeWidth="3.5" />
            <path d="M 215 0 L 194 165" stroke="#FFFFFF" strokeWidth="3.5" />
            <path d="M 18 118 Q 150 62 325 42" fill="none" stroke="#F6D88C" strokeWidth="4.5" />
            <text x="28" y="60" fontSize="8" fontWeight="600" fill="#788280">
              Ikoyi
            </text>
            <text x="150" y="96" fontSize="8" fontWeight="600" fill="#788280">
              Admiralty Way
            </text>
          </svg>

          {cityFiltered.slice(0, 5).map((prop, index) => {
            const active = pinnedProperty?.id === prop.id;
            const coords = [
              { x: 24, y: 26 },
              { x: 64, y: 36 },
              { x: 42, y: 54 },
              { x: 76, y: 20 },
              { x: 18, y: 58 },
            ][index % 5];

            const compactPrice =
              prop.price >= 1_000_000
                ? `₦${(prop.price / 1_000_000).toFixed(1)}M`
                : `₦${Math.round(prop.price / 1000)}k`;

            return (
              <motion.button
                key={prop.id}
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={() => setPinnedId(prop.id)}
                style={{ left: `${coords.x}%`, top: `${coords.y}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 rounded-full text-[10.5px] font-bold shadow-md transition-all ${
                  active
                    ? 'bg-[#0D4A3E] text-white scale-110 z-20 ring-2 ring-white'
                    : 'bg-white text-[#111827] hover:bg-gray-50 z-10'
                }`}
              >
                {compactPrice}
              </motion.button>
            );
          })}

          {pinnedProperty && (
            <motion.div
              key={pinnedProperty.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={() => onSelectProperty(pinnedProperty.id)}
              className="absolute bottom-2.5 left-2.5 right-2.5 p-2 rounded-2xl bg-white/95 backdrop-blur-md shadow-lg border border-white flex items-center gap-2.5 cursor-pointer"
            >
              <img
                src={pinnedProperty.heroImage}
                alt={pinnedProperty.title}
                className="w-12 h-12 rounded-xl object-cover shrink-0"
              />
              <div className="flex-1 min-w-0">
                <h4 className="text-[12px] font-bold text-[#111827] truncate">
                  {pinnedProperty.title}
                </h4>
                <p className="text-[10.5px] text-[#6B7280] truncate">
                  {pinnedProperty.cityState}
                </p>
              </div>
              <div className="text-right shrink-0">
                <span className="block text-[11.5px] font-bold text-[#0D4A3E]">
                  {formatNaira(pinnedProperty.price, pinnedProperty.pricePeriod)}
                </span>
                <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-[#111827]">
                  <Star className="w-2.5 h-2.5 fill-[#FACC15] text-[#FACC15]" />
                  {pinnedProperty.rating.toFixed(1)}
                </span>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Photo-first Neighborhoods */}
      <div>
        <div className="px-5 mb-2.5">
          <h3 className="text-[14.5px] font-bold text-[#111827]">
            Popular Neighborhoods
          </h3>
        </div>

        <div
          ref={guidesDrag.ref}
          {...guidesDrag.handlers}
          className={`flex gap-3 overflow-x-auto no-scrollbar px-5 pb-1 ${
            guidesDrag.isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {visibleGuides.map((guide) => (
            <div
              key={guide.id}
              onClick={() => onSelectCity(guide.city)}
              className="relative w-[176px] h-[112px] shrink-0 rounded-[20px] overflow-hidden cursor-pointer shadow-sm"
            >
              <img
                src={guide.imageUrl}
                alt={guide.name}
                draggable={false}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-2.5 left-3 right-3 text-white">
                <h4 className="text-[12.5px] font-bold truncate">{guide.name}</h4>
                <p className="text-[10px] text-white/85 truncate">
                  Avg {formatNaira(guide.avgMonthlyRent, 'Month')}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Listings Feed */}
      <div className="px-5 space-y-2.5">
        <h3 className="text-[14.5px] font-bold text-[#111827]">
          Available Homes ({cityFiltered.length})
        </h3>
        {cityFiltered.map((property) => (
          <motion.div
            key={property.id}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelectProperty(property.id)}
            className="flex items-center gap-3 p-2.5 rounded-2xl bg-white border border-[#EEF1F0] shadow-[0_3px_12px_rgba(0,0,0,0.03)] cursor-pointer"
          >
            <img
              src={property.heroImage}
              alt={property.title}
              className="w-15 h-15 rounded-xl object-cover shrink-0"
            />
            <div className="flex-1 min-w-0">
              <h4 className="text-[13px] font-bold text-[#111827] truncate">
                {property.title}
              </h4>
              <div className="flex items-center gap-1 text-[11px] text-[#6B7280] mt-0.5">
                <MapPin className="w-3 h-3 shrink-0" />
                <span className="truncate">{property.cityState}</span>
              </div>
              <span className="block text-[11.5px] font-bold text-[#0D4A3E] mt-1">
                {formatNaira(property.price, property.pricePeriod)}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
