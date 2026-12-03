import { Compass, MessageSquareText, ShieldCheck, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { useDragScroll } from '@core/presentation/hooks/useDragScroll';
import type { AgentConversation } from '../../domain/entities/Message';
import type { NeighborhoodGuide } from '../../domain/entities/NeighborhoodGuide';
import type { Property } from '../../domain/entities/Property';
import {
  formatNaira,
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

  const showTopBar = !(activeTab === 'messages' && activeConversation);

  return (
    <div className="flex flex-col h-full bg-white">
      {showTopBar && (
        <TopBar
          selectedCity={selectedCity}
          onSelectCity={onSelectCity}
          onMenuClick={onOpenDrawer}
        />
      )}

      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar">
        {activeTab === 'home' && (
          <div className="pb-3">
            {/* Hero Heading */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28 }}
              className="px-5 pt-1.5 pb-3.5"
            >
              <h1 className="text-[24px] font-extrabold text-[#0F1F1C] leading-[1.18] tracking-[-0.02em]">
                Discover
                <br />
                your next home!
              </h1>
            </motion.div>

            {/* Search + Filter */}
            <SearchBar
              value={searchQuery}
              onChange={onSearchChange}
              onOpenFilter={onOpenFilter}
              hasActiveFilters={hasActiveFilters}
            />

            {/* Category Pills */}
            <div className="mt-3.5">
              <CategoryPills
                selected={selectedCategory}
                onSelect={onSelectCategory}
                layoutScope={layoutScope}
              />
            </div>

            {/* Featured Carousel */}
            <div className="mt-4">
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
                <div className="mx-5 p-5 rounded-2xl bg-[#F8FAF9] border border-dashed border-[#D3DDD9] text-center">
                  <p className="text-xs font-semibold text-[#5E6D68]">
                    No properties match your filters in {selectedCity === 'All' ? 'Nigeria' : selectedCity}.
                  </p>
                </div>
              )}
            </div>

            {/* Property Nearby */}
            <div className="mt-2.5">
              <div className="flex items-center justify-between px-5 mb-2.5">
                <h2 className="text-[15.5px] font-bold text-[#0F1F1C]">
                  Property Nearby
                </h2>
                <button
                  type="button"
                  onClick={() => onSelectTab('explore')}
                  className="text-[11px] font-bold text-[#0D4A3E]"
                >
                  See map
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

            {/* Quick Solutions Strip (Solving real Nigerian housing pain points) */}
            <div className="px-5 mt-3">
              <h2 className="text-[14px] font-bold text-[#0F1F1C] mb-2">
                Smart Housing Tools
              </h2>
              <div className="grid grid-cols-3 gap-2">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onSelectTab('explore')}
                  className="p-2.5 rounded-2xl bg-[#EFF6F4] text-left border border-[#DCEAE5]"
                >
                  <Compass className="w-4 h-4 text-[#0D4A3E] mb-1" />
                  <span className="block text-[10.5px] font-bold text-[#0F1F1C] leading-tight">
                    ₦ Rent Planner
                  </span>
                </motion.button>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={onToggleVerifiedOnly}
                  className={`p-2.5 rounded-2xl text-left border transition-colors ${
                    verifiedOnly
                      ? 'bg-[#0D4A3E] text-white border-[#0D4A3E]'
                      : 'bg-[#FFF9ED] text-[#0F1F1C] border-[#F5E4BF]'
                  }`}
                >
                  <ShieldCheck
                    className={`w-4 h-4 mb-1 ${
                      verifiedOnly ? 'text-[#F6C86E]' : 'text-[#D9922B]'
                    }`}
                  />
                  <span className="block text-[10.5px] font-bold leading-tight">
                    {verifiedOnly ? 'Verified On' : 'Vetted Only'}
                  </span>
                </motion.button>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onSelectTab('messages')}
                  className="p-2.5 rounded-2xl bg-[#F3F6F5] text-left border border-[#E2E9E6]"
                >
                  <MessageSquareText className="w-4 h-4 text-[#0D4A3E] mb-1" />
                  <span className="block text-[10.5px] font-bold text-[#0F1F1C] leading-tight">
                    Ask Advisor
                  </span>
                </motion.button>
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
            <h2 className="text-[20px] font-extrabold text-[#0F1F1C] mb-1">
              Saved Homes ({favoriteProperties.length})
            </h2>
            <p className="text-[11px] text-[#5E6D68] mb-3.5">
              Compare rent, power reliability &amp; book inspections
            </p>
            {favoriteProperties.length === 0 ? (
              <div className="p-6 rounded-2xl bg-[#F8FAF9] border border-dashed border-[#D3DDD9] text-center">
                <p className="text-xs font-semibold text-[#5E6D68]">
                  Tap the heart on any property card to save it here.
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {favoriteProperties.map((property) => (
                  <div
                    key={property.id}
                    onClick={() => onSelectProperty(property.id)}
                    className="flex items-center gap-3 p-2.5 rounded-2xl bg-white shadow-[0_6px_20px_rgba(13,74,62,0.06)] border border-[#E6ECEA] cursor-pointer"
                  >
                    <img
                      src={property.heroImage}
                      alt={property.title}
                      className="w-15 h-15 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[13.5px] font-bold text-[#0F1F1C] truncate">
                        {property.title}
                      </h4>
                      <p className="text-[11px] text-[#5E6D68] truncate">
                        {property.cityState}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[11px] font-extrabold text-[#0D4A3E]">
                          {formatNaira(property.price, property.pricePeriod)}
                        </span>
                        <span className="inline-flex items-center gap-0.5 text-[9.5px] font-semibold text-[#5E6D68]">
                          <Zap className="w-2.5 h-2.5 text-[#E09F3E]" />
                          {property.powerRating}
                        </span>
                      </div>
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

      <BottomNavDock
        activeTab={activeTab}
        onSelectTab={onSelectTab}
        favoritesCount={favoritesCount}
        unreadMessages={unreadMessages}
        layoutScope={layoutScope}
      />
    </div>
  );
}
