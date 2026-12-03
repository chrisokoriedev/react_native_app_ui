import { useState } from 'react';
import {
  CheckCircle2,
  Droplets,
  MapPin,
  Shield,
  SlidersHorizontal,
  Star,
  Zap,
} from 'lucide-react';
import { motion } from 'framer-motion';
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
  verifiedOnly,
  hasActiveFilters,
  onSelectCity,
  onSearchChange,
  onToggleVerifiedOnly,
  onOpenFilter,
  onSelectProperty,
}: ExploreScreenProps) {
  const [pinnedId, setPinnedId] = useState<string>(properties[0]?.id ?? 'parkview-terraces');
  const [splitPlan, setSplitPlan] = useState<'Monthly' | 'Quarterly' | 'Annual'>('Monthly');
  const [budgetBase, setBudgetBase] = useState<number>(450000);
  const guidesDrag = useDragScroll();

  const pinnedProperty =
    properties.find((p) => p.id === pinnedId) ?? properties[0] ?? null;

  const visibleGuides =
    selectedCity === 'All'
      ? guides
      : guides.filter((g) => g.city === selectedCity);

  const calculatedAmount =
    splitPlan === 'Monthly'
      ? budgetBase
      : splitPlan === 'Quarterly'
        ? budgetBase * 3
        : budgetBase * 12;

  return (
    <div className="pb-4 space-y-4">
      <div className="px-5 pt-1 flex items-center justify-between">
        <div>
          <h2 className="text-[20px] font-extrabold text-[#0F1F1C]">
            Explore Neighborhoods
          </h2>
          <p className="text-[11px] text-[#5E6D68]">
            Verified listings, power ratings &amp; Naira cost planner
          </p>
        </div>
        <button
          type="button"
          onClick={onToggleVerifiedOnly}
          className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[10.5px] font-bold transition-colors ${
            verifiedOnly
              ? 'bg-[#0D4A3E] text-white'
              : 'bg-[#E8F3F0] text-[#0D4A3E]'
          }`}
        >
          <Shield className="w-3 h-3" />
          Verified
        </button>
      </div>

      <SearchBar
        value={searchQuery}
        onChange={onSearchChange}
        onOpenFilter={onOpenFilter}
        hasActiveFilters={hasActiveFilters}
      />

      {/* City Switcher Pills */}
      <div className="flex items-center gap-2 px-5 overflow-x-auto no-scrollbar">
        {NIGERIAN_CITIES.map((city) => {
          const active = selectedCity === city;
          return (
            <button
              key={city}
              type="button"
              onClick={() => onSelectCity(city)}
              className={`px-3.5 py-1.5 rounded-full text-[11.5px] font-semibold shrink-0 transition-colors ${
                active
                  ? 'bg-[#0D4A3E] text-white'
                  : 'bg-[#F3F6F5] text-[#4B5B56] hover:bg-[#E7EEEC]'
              }`}
            >
              {city === 'All' ? 'All Nigeria' : city}
            </button>
          );
        })}
      </div>

      {/* Interactive Naira Map Pin Explorer */}
      <div className="px-5">
        <div className="relative h-[196px] rounded-[24px] overflow-hidden border border-[#DCE5E2] bg-[#EFF4F1] shadow-sm">
          <svg viewBox="0 0 340 200" className="w-full h-full">
            <rect width="340" height="200" fill="#F2F6F3" />
            <path d="M 0 130 Q 110 115 210 145 T 340 120 L 340 200 L 0 200 Z" fill="#CFEAE6" />
            <path d="M 0 25 Q 60 10 95 55 L 0 75 Z" fill="#DCEFE0" />
            <path d="M 230 0 Q 290 25 340 15 L 340 80 L 250 65 Z" fill="#DCEFE0" />
            <path d="M 0 68 L 340 82" stroke="#FFFFFF" strokeWidth="4" />
            <path d="M 90 0 L 115 160" stroke="#FFFFFF" strokeWidth="3.5" />
            <path d="M 215 0 L 195 160" stroke="#FFFFFF" strokeWidth="3.5" />
            <path d="M 18 115 Q 150 60 325 40" fill="none" stroke="#F6D58E" strokeWidth="4.5" />
          </svg>

          {/* Price Pins */}
          {properties.slice(0, 5).map((prop, index) => {
            const active = pinnedProperty?.id === prop.id;
            const coords = [
              { x: 24, y: 26 },
              { x: 64, y: 36 },
              { x: 42, y: 55 },
              { x: 76, y: 20 },
              { x: 18, y: 62 },
            ][index % 5];

            const compactPrice =
              prop.price >= 1_000_000
                ? `₦${(prop.price / 1_000_000).toFixed(1)}M`
                : `₦${Math.round(prop.price / 1000)}k`;

            return (
              <motion.button
                key={prop.id}
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={() => setPinnedId(prop.id)}
                style={{ left: `${coords.x}%`, top: `${coords.y}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 rounded-full text-[10.5px] font-bold shadow-md transition-all ${
                  active
                    ? 'bg-[#0D4A3E] text-white scale-110 z-20 ring-2 ring-white'
                    : 'bg-white text-[#0F1F1C] hover:bg-[#E8F3F0] z-10'
                }`}
              >
                {compactPrice}
              </motion.button>
            );
          })}

          {/* Pinned Property Floating Preview Card */}
          {pinnedProperty && (
            <motion.div
              key={pinnedProperty.id}
              initial={{ opacity: 0, y: 10 }}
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
                <div className="flex items-center gap-1">
                  <h4 className="text-[12px] font-bold text-[#0F1F1C] truncate">
                    {pinnedProperty.title}
                  </h4>
                  {pinnedProperty.verified && (
                    <CheckCircle2 className="w-3 h-3 text-[#0D4A3E] shrink-0" />
                  )}
                </div>
                <p className="text-[10.5px] text-[#5E6D68] truncate">
                  {pinnedProperty.cityState}
                </p>
              </div>
              <div className="text-right shrink-0">
                <span className="block text-[11.5px] font-extrabold text-[#0D4A3E]">
                  {formatNaira(pinnedProperty.price, pinnedProperty.pricePeriod)}
                </span>
                <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-[#D9922B]">
                  <Star className="w-2.5 h-2.5 fill-[#E09F3E] text-[#E09F3E]" />
                  {pinnedProperty.rating.toFixed(1)}
                </span>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Neighborhood Power & Security Guides */}
      <div>
        <div className="px-5 mb-2 flex items-center justify-between">
          <h3 className="text-[14.5px] font-bold text-[#0F1F1C]">
            Neighborhood Insights
          </h3>
          <span className="text-[10.5px] font-semibold text-[#0D4A3E]">
            Power &amp; Flood Index
          </span>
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
              className="w-[228px] shrink-0 p-3 rounded-[20px] bg-white border border-[#E6ECEA] shadow-[0_6px_18px_rgba(13,74,62,0.06)] cursor-pointer"
            >
              <div className="flex items-center gap-2.5 mb-2">
                <img
                  src={guide.imageUrl}
                  alt={guide.name}
                  draggable={false}
                  className="w-10 h-10 rounded-xl object-cover shrink-0"
                />
                <div className="min-w-0">
                  <h4 className="text-[12.5px] font-bold text-[#0F1F1C] truncate">
                    {guide.name}
                  </h4>
                  <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[#5E6D68]">
                    <MapPin className="w-2.5 h-2.5" />
                    {guide.city} · Avg {formatNaira(guide.avgMonthlyRent, 'Month')}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-2">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#E8F3F0] text-[#0D4A3E] text-[9.5px] font-bold">
                  <Zap className="w-2.5 h-2.5" />
                  {guide.powerHoursLabel}
                </span>
                {guide.floodFree && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-sky-50 text-sky-700 text-[9.5px] font-bold">
                    <Droplets className="w-2.5 h-2.5" />
                    Flood-Free
                  </span>
                )}
              </div>

              <p className="text-[10.5px] text-[#5E6D68] leading-snug">
                {guide.highlight} · Security {guide.securityScore}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Rent Payment Flexibility Planner */}
      <div className="px-5">
        <div className="p-4 rounded-[22px] bg-[#0D4A3E] text-white shadow-[0_12px_28px_rgba(13,74,62,0.22)]">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#F6C86E]" />
              <span className="text-[12px] font-bold">Naira Rent Split Estimator</span>
            </div>
            <span className="text-[10px] font-semibold text-white/75">
              Avoid lump-sum shock
            </span>
          </div>

          <div className="flex items-baseline justify-between mb-2">
            <span className="text-[20px] font-extrabold">
              {formatNaira(calculatedAmount)}
            </span>
            <span className="text-[11px] text-white/80">per {splitPlan.toLowerCase()}</span>
          </div>

          <input
            type="range"
            min={150000}
            max={900000}
            step={50000}
            value={budgetBase}
            onChange={(e) => setBudgetBase(Number(e.target.value))}
            aria-label="Monthly base rent"
            className="w-full accent-[#F6C86E] cursor-pointer mb-2.5"
          />

          <div className="grid grid-cols-3 gap-1.5">
            {(['Monthly', 'Quarterly', 'Annual'] as const).map((plan) => (
              <button
                key={plan}
                type="button"
                onClick={() => setSplitPlan(plan)}
                className={`py-1.5 rounded-xl text-[11px] font-bold transition-colors ${
                  splitPlan === plan
                    ? 'bg-white text-[#0D4A3E]'
                    : 'bg-white/12 text-white hover:bg-white/20'
                }`}
              >
                {plan}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
