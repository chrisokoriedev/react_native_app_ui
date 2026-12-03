import { useState } from 'react';
import { Check, ChevronDown, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { BottomSheet } from '@core/presentation/ui-kit';
import { useDragScroll } from '@core/presentation/hooks/useDragScroll';
import type { AgentConversation } from '../../domain/entities/Message';
import type { NeighborhoodGuide } from '../../domain/entities/NeighborhoodGuide';
import type { Property } from '../../domain/entities/Property';
import {
  formatNaira,
  NIGERIAN_CITIES,
  type NigerianCity,
  type PropertyCategory,
} from '../../domain/value-objects/PropertyCategory';
import type { NavTab } from '../../application/hooks/useRealEstateApp';
import { staggerContainer } from '@core/presentation/animations/motionPresets';
import { TopBar } from '../components/TopBar';
import { SearchBar } from '../components/SearchBar';
import { CategoryPills } from '../components/CategoryPills';
import { FeaturedPropertyCard } from '../components/FeaturedPropertyCard';
import { NearbyPropertyCard } from '../components/NearbyPropertyCard';
import { BottomNavDock } from '../components/BottomNavDock';
import { ExploreScreen } from './ExploreScreen';
import { MessagesScreen } from './MessagesScreen';

interface DiscoverScreenProps {
  featuredProperties: readonly Property[];
  nearbyProperties: readonly Property[];
  favoriteProperties: readonly Property[];
  allProperties: readonly Property[];
  neighborhoodGuides: readonly NeighborhoodGuide[];
  conversations: readonly AgentConversation[];
  activeConversation: AgentConversation | null;
  selectedCategory: PropertyCategory | 'All';
  selectedCity: NigerianCity;
  searchQuery: string;
  verifiedOnly: boolean;
  activeTab: NavTab;
  hasActiveFilters: boolean;
  favoritesCount: number;
  unreadMessages: number;
  layoutScope?: string;
  onOpenDrawer?: () => void;
  onSelectCategory: (category: PropertyCategory | 'All') => void;
  onSelectCity: (city: NigerianCity) => void;
  onSearchChange: (q: string) => void;
  onToggleVerifiedOnly: () => void;
  onOpenFilter: () => void;
  onSelectProperty: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onSelectTab: (tab: NavTab) => void;
  onOpenConversation: (id: string) => void;
  onBackToInbox: () => void;
  onSendMessage: (conversationId: string, text: string) => Promise<void>;
}

const CITY_SUBTITLES: Record<NigerianCity, string> = {
  All: 'Lagos, Abuja, Port Harcourt & Aba',
  Lagos: 'Ikoyi, Lekki, Banana Island & VI',
  Abuja: 'Maitama, Wuse II & Asokoro',
  'Port Harcourt': 'Old GRA & New GRA',
  Aba: 'GRA Phase 2 & Ogbor Hill',
};

export function DiscoverScreen({
  featuredProperties,
  nearbyProperties,
  favoriteProperties,
  allProperties,
  neighborhoodGuides,
  conversations,
  activeConversation,
  selectedCategory,
  selectedCity,
  searchQuery,
  verifiedOnly,
  activeTab,
  hasActiveFilters,
  favoritesCount,
  unreadMessages,
  layoutScope = 'discover',
  onOpenDrawer,
  onSelectCategory,
  onSelectCity,
  onSearchChange,
  onToggleVerifiedOnly,
  onOpenFilter,
  onSelectProperty,
  onToggleFavorite,
  onSelectTab,
  onOpenConversation,
  onBackToInbox,
  onSendMessage,
}: DiscoverScreenProps) {
  const featuredDrag = useDragScroll();
  const nearbyDrag = useDragScroll();
  const [citySheetOpen, setCitySheetOpen] = useState(false);

  const inDirectChat = activeTab === 'messages' && activeConversation !== null;

  return (
    <div className="relative flex flex-col h-full bg-white">
      {!inDirectChat && <TopBar onMenuClick={onOpenDrawer} />}

      <div
        className={`flex-1 min-h-0 ${
          inDirectChat ? 'overflow-hidden' : 'overflow-y-auto no-scrollbar'
        }`}
      >
        {activeTab === 'home' && (
          <div className="pb-4">
            {/* Clean Editorial Heading + Borderless City Sheet Trigger */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28 }}
              className="px-5 pt-2 pb-4 flex items-end justify-between gap-2"
            >
              <h1 className="text-[25px] font-bold text-[#111827] leading-[1.18] tracking-[-0.02em]">
                Discover
                <br />
                your new house!
              </h1>

              <button
                type="button"
                onClick={() => setCitySheetOpen(true)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#F4F6F5] hover:bg-[#EAEFED] text-[12px] font-semibold text-[#0D4A3E] transition-colors focus:outline-none"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>{selectedCity === 'All' ? 'Nigeria' : selectedCity}</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
            </motion.div>

            {/* Search + Filter */}
            <SearchBar
              value={searchQuery}
              onChange={onSearchChange}
              onOpenFilter={onOpenFilter}
              hasActiveFilters={hasActiveFilters}
            />

            {/* Category Pills */}
            <div className="mt-4">
              <CategoryPills
                selected={selectedCategory}
                onSelect={onSelectCategory}
                layoutScope={layoutScope}
              />
            </div>

            {/* Featured Carousel */}
            <div className="mt-5">
              {featuredProperties.length > 0 ? (
                <motion.div
                  ref={featuredDrag.ref}
                  {...featuredDrag.handlers}
                  key={`${selectedCategory}-${selectedCity}-${searchQuery}`}
                  variants={staggerContainer}
                  initial="hidden"
                  animate="visible"
                  className={`flex gap-3.5 overflow-x-auto no-scrollbar px-5 pb-2 ${
                    featuredDrag.isDragging ? 'cursor-grabbing' : 'cursor-grab'
                  }`}
                >
                  {featuredProperties.map((property) => (
                    <FeaturedPropertyCard
                      key={property.id}
                      property={property}
                      onSelect={onSelectProperty}
                      onToggleFavorite={onToggleFavorite}
                    />
                  ))}
                </motion.div>
              ) : (
                <div className="mx-5 p-5 rounded-2xl bg-[#F9FAFB] border border-dashed border-gray-200 text-center">
                  <p className="text-xs font-medium text-[#6B7280]">
                    No properties match your filters in {selectedCity === 'All' ? 'Nigeria' : selectedCity}.
                  </p>
                </div>
              )}
            </div>

            {/* Property Nearby */}
            <div className="mt-4">
              <div className="flex items-center justify-between px-5 mb-3">
                <h2 className="text-[15.5px] font-bold text-[#111827]">
                  Property Nearby
                </h2>
                <button
                  type="button"
                  onClick={() => onSelectTab('explore')}
                  className="text-[12px] font-semibold text-[#0D4A3E]"
                >
                  See all
                </button>
              </div>
              <div
                ref={nearbyDrag.ref}
                {...nearbyDrag.handlers}
                className={`flex gap-3 overflow-x-auto no-scrollbar px-5 pb-2 ${
                  nearbyDrag.isDragging ? 'cursor-grabbing' : 'cursor-grab'
                }`}
              >
                {nearbyProperties.map((property) => (
                  <NearbyPropertyCard
                    key={property.id}
                    property={property}
                    onSelect={onSelectProperty}
                    onToggleFavorite={onToggleFavorite}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'explore' && (
          <ExploreScreen
            properties={allProperties}
            guides={neighborhoodGuides}
            selectedCity={selectedCity}
            searchQuery={searchQuery}
            verifiedOnly={verifiedOnly}
            hasActiveFilters={hasActiveFilters}
            onSelectCity={onSelectCity}
            onSearchChange={onSearchChange}
            onToggleVerifiedOnly={onToggleVerifiedOnly}
            onOpenFilter={onOpenFilter}
            onSelectProperty={onSelectProperty}
          />
        )}

        {activeTab === 'favorite' && (
          <div className="px-5 pt-2 pb-4">
            <h2 className="text-[20px] font-bold text-[#111827] mb-3">
              Saved Homes ({favoriteProperties.length})
            </h2>
            {favoriteProperties.length === 0 ? (
              <div className="p-6 rounded-2xl bg-[#F9FAFB] border border-dashed border-gray-200 text-center">
                <p className="text-xs font-medium text-[#6B7280]">
                  Tap the heart on any property card to save it here.
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {favoriteProperties.map((property) => (
                  <div
                    key={property.id}
                    onClick={() => onSelectProperty(property.id)}
                    className="flex items-center gap-3 p-2.5 rounded-2xl bg-white shadow-[0_4px_16px_rgba(17,24,39,0.05)] border border-[#EEF1F0] cursor-pointer"
                  >
                    <img
                      src={property.heroImage}
                      alt={property.title}
                      className="w-14 h-14 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[13.5px] font-bold text-[#111827] truncate">
                        {property.title}
                      </h4>
                      <p className="text-[11px] text-[#6B7280] truncate">
                        {property.cityState}
                      </p>
                      <span className="text-[11.5px] font-bold text-[#0D4A3E] mt-0.5 block">
                        {formatNaira(property.price, property.pricePeriod)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(property.id);
                      }}
                      className="text-[11px] font-semibold text-[#DC2626] px-2 py-1 rounded-lg hover:bg-red-50"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'messages' && (
          <MessagesScreen
            conversations={conversations}
            activeConversation={activeConversation}
            onOpenConversation={onOpenConversation}
            onBackToInbox={onBackToInbox}
            onSendMessage={onSendMessage}
            onSelectProperty={onSelectProperty}
          />
        )}
      </div>

      {/* Hide Bottom Tab Dock inside 1-on-1 Chat Thread so composer sits cleanly at the bottom */}
      {!inDirectChat && (
        <BottomNavDock
          activeTab={activeTab}
          onSelectTab={onSelectTab}
          favoritesCount={favoritesCount}
          unreadMessages={unreadMessages}
          layoutScope={layoutScope}
        />
      )}

      {/* Clean UI Kit BottomSheet for Location Selection */}
      <BottomSheet
        isOpen={citySheetOpen}
        onClose={() => setCitySheetOpen(false)}
        title="Select Location"
        subtitle="Filter properties across Nigeria"
      >
        <div className="space-y-1.5">
          {NIGERIAN_CITIES.map((city) => {
            const active = selectedCity === city;
            return (
              <button
                key={city}
                type="button"
                onClick={() => {
                  onSelectCity(city);
                  setCitySheetOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-left transition-colors ${
                  active ? 'bg-[#EFF5F3]' : 'hover:bg-[#F7FAF9]'
                }`}
              >
                <div>
                  <div
                    className={`text-[13.5px] font-bold ${
                      active ? 'text-[#0D4A3E]' : 'text-[#111827]'
                    }`}
                  >
                    {city === 'All' ? 'All Nigeria' : city}
                  </div>
                  <div className="text-[11px] text-[#6B7280]">{CITY_SUBTITLES[city]}</div>
                </div>
                {active && <Check className="w-4 h-4 text-[#0D4A3E]" />}
              </button>
            );
          })}
        </div>
      </BottomSheet>
    </div>
  );
}
