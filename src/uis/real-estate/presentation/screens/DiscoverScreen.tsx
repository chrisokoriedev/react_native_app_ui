import { useState, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import { motion } from 'framer-motion';
import { useDragScroll } from '@core/presentation/hooks/useDragScroll';
import type { AgentConversation } from '../../domain/entities/Message';
import type { Property } from '../../domain/entities/Property';
import type { PropertyCategory } from '../../domain/value-objects/PropertyCategory';
import type { NavTab } from '../../application/hooks/useRealEstateApp';
import { staggerContainer } from '@core/presentation/animations/motionPresets';
import { TopBar } from '../components/TopBar';
import { SearchBar } from '../components/SearchBar';
import { CategoryPills } from '../components/CategoryPills';
import { FeaturedPropertyCard } from '../components/FeaturedPropertyCard';
import { NearbyPropertyCard } from '../components/NearbyPropertyCard';
import { BottomNavDock } from '../components/BottomNavDock';

interface DiscoverScreenProps {
  featuredProperties: readonly Property[];
  nearbyProperties: readonly Property[];
  favoriteProperties: readonly Property[];
  allProperties: readonly Property[];
  conversation: AgentConversation | null;
  selectedCategory: PropertyCategory | 'All';
  searchQuery: string;
  activeTab: NavTab;
  hasActiveFilters: boolean;
  favoritesCount: number;
  layoutScope?: string;
  onOpenDrawer?: () => void;
  onSelectCategory: (category: PropertyCategory | 'All') => void;
  onSearchChange: (q: string) => void;
  onOpenFilter: () => void;
  onSelectProperty: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onSelectTab: (tab: NavTab) => void;
  onSendMessage?: (text: string) => Promise<void>;
}

export function DiscoverScreen({
  featuredProperties,
  nearbyProperties,
  favoriteProperties,
  allProperties,
  conversation,
  selectedCategory,
  searchQuery,
  activeTab,
  hasActiveFilters,
  favoritesCount,
  layoutScope = 'discover',
  onOpenDrawer,
  onSelectCategory,
  onSearchChange,
  onOpenFilter,
  onSelectProperty,
  onToggleFavorite,
  onSelectTab,
  onSendMessage,
}: DiscoverScreenProps) {
  const featuredDrag = useDragScroll();
  const nearbyDrag = useDragScroll();
  const [draft, setDraft] = useState('');

  const handleSend = async (e: FormEvent) => {
    e.preventDefault();
    if (!draft.trim() || !onSendMessage) return;
    const text = draft;
    setDraft('');
    await onSendMessage(text);
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {activeTab !== 'messages' && <TopBar onMenuClick={onOpenDrawer} />}

      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar">
        {activeTab === 'home' && (
          <div className="pb-2">
            {/* Hero Heading */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28 }}
              className="px-5 pt-2 pb-4"
            >
              <h1 className="text-[24px] font-bold text-[#141821] leading-[1.18] tracking-[-0.02em]">
                Discover
                <br />
                your new house!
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
            <div className="mt-4">
              <CategoryPills
                selected={selectedCategory}
                onSelect={onSelectCategory}
                layoutScope={layoutScope}
              />
            </div>

            {/* Featured Carousel with horizontal drag/swipe */}
            <div className="mt-4">
              {featuredProperties.length > 0 ? (
                <motion.div
                  ref={featuredDrag.ref}
                  {...featuredDrag.handlers}
                  key={`${selectedCategory}-${searchQuery}`}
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
                <div className="mx-5 p-5 rounded-2xl bg-gray-50 border border-dashed border-gray-200 text-center">
                  <p className="text-xs font-semibold text-[#525866]">
                    No properties match your filters.
                  </p>
                </div>
              )}
            </div>

            {/* Property Nearby */}
            <div className="mt-3">
              <div className="flex items-center justify-between px-5 mb-2.5">
                <h2 className="text-[15.5px] font-bold text-[#141821]">
                  Property Nearby
                </h2>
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
          <div className="px-5 pt-2 pb-4 space-y-3">
            <h2 className="text-[20px] font-bold text-[#141821]">
              Explore Listings
            </h2>
            <SearchBar
              value={searchQuery}
              onChange={onSearchChange}
              onOpenFilter={onOpenFilter}
              hasActiveFilters={hasActiveFilters}
            />
            <div className="grid grid-cols-1 gap-3 pt-1">
              {allProperties.map((property) => (
                <motion.div
                  key={property.id}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onSelectProperty(property.id)}
                  className="flex items-center gap-3 p-2.5 rounded-2xl bg-white shadow-[0_6px_20px_rgba(20,24,33,0.06)] border border-gray-100 cursor-pointer"
                >
                  <img
                    src={property.heroImage}
                    alt={property.title}
                    className="w-16 h-16 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#6D5DD3]">
                      {property.category} · {property.listingType}
                    </span>
                    <h3 className="text-[13.5px] font-bold text-[#141821] truncate">
                      {property.title}
                    </h3>
                    <p className="text-[11px] text-[#6B7280] truncate">
                      {property.cityState}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'favorite' && (
          <div className="px-5 pt-2 pb-4">
            <h2 className="text-[20px] font-bold text-[#141821] mb-3">
              Saved Homes ({favoriteProperties.length})
            </h2>
            {favoriteProperties.length === 0 ? (
              <div className="p-6 rounded-2xl bg-[#F9FAFB] border border-dashed border-gray-200 text-center">
                <p className="text-xs font-semibold text-[#525866]">
                  Tap the heart on any property card to save it here.
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {favoriteProperties.map((property) => (
                  <div
                    key={property.id}
                    onClick={() => onSelectProperty(property.id)}
                    className="flex items-center gap-3 p-2.5 rounded-2xl bg-white shadow-[0_6px_20px_rgba(20,24,33,0.05)] border border-gray-100 cursor-pointer"
                  >
                    <img
                      src={property.heroImage}
                      alt={property.title}
                      className="w-14 h-14 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[13.5px] font-bold text-[#141821] truncate">
                        {property.title}
                      </h4>
                      <p className="text-[11px] text-[#6B7280] truncate">
                        {property.cityState}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(property.id);
                      }}
                      className="text-[11px] font-semibold text-[#EF4444] px-2 py-1 rounded-lg hover:bg-red-50"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'messages' && conversation && (
          <div className="flex flex-col h-full">
            <div className="flex items-center gap-3 px-5 pt-4 pb-3 border-b border-gray-100">
              <img
                src={conversation.agentAvatar}
                alt={conversation.agentName}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <h3 className="text-[14px] font-bold text-[#141821]">
                  {conversation.agentName}
                </h3>
                <p className="text-[11px] text-emerald-600 font-semibold">
                  Online · {conversation.agentRole}
                </p>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-4 space-y-2.5 bg-[#FAFAFC]">
              {conversation.messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex flex-col ${
                    msg.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-[12px] leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-[#141821] text-white rounded-br-sm'
                        : 'bg-white text-[#141821] border border-gray-100 shadow-xs rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[9.5px] text-[#9CA3AF] mt-1 px-1">
                    {msg.timestamp}
                  </span>
                </motion.div>
              ))}
            </div>

            <form
              onSubmit={handleSend}
              className="flex items-center gap-2 px-4 py-2.5 bg-white border-t border-gray-100"
            >
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Ask Aman about a visit..."
                className="flex-1 h-10 px-3.5 rounded-xl bg-[#F3F4F6] text-[12px] text-[#141821] placeholder:text-[#9CA3AF] focus:outline-none"
              />
              <motion.button
                type="submit"
                whileTap={{ scale: 0.9 }}
                aria-label="Send message"
                className="w-10 h-10 rounded-xl bg-[#141821] text-white flex items-center justify-center shrink-0"
              >
                <Send className="w-4 h-4" />
              </motion.button>
            </form>
          </div>
        )}
      </div>

      <BottomNavDock
        activeTab={activeTab}
        onSelectTab={onSelectTab}
        favoritesCount={favoritesCount}
        unreadMessages={conversation ? 1 : 0}
        layoutScope={layoutScope}
      />
    </div>
  );
}
