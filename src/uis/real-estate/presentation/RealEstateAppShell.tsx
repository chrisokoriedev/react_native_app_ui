import { useState } from 'react';
import { Columns3, Smartphone } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PhoneFrame } from '@core/presentation/components/PhoneFrame';
import { springSnappy } from '@core/presentation/animations/motionPresets';
import { useRealEstateApp } from '../application/hooks/useRealEstateApp';
import { DiscoverScreen } from './screens/DiscoverScreen';
import { PropertyDetailScreen } from './screens/PropertyDetailScreen';
import { AgentAndLocationScreen } from './screens/AgentAndLocationScreen';
import { AppDrawer } from './components/AppDrawer';
import { BookingModal } from './components/BookingModal';
import { FilterModal } from './components/FilterModal';
import { PhotoLightbox } from './components/PhotoLightbox';
import { ReviewsModal } from './components/ReviewsModal';

type PresentationMode = 'interactive' | 'showcase';

export function RealEstateAppShell() {
  const {
    properties,
    featuredProperties,
    nearbyProperties,
    favoriteProperties,
    selectedProperty,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    maxMonthlyRent,
    setMaxMonthlyRent,
    minBedrooms,
    setMinBedrooms,
    hasActiveAdvancedFilters,
    clearAdvancedFilters,
    activeTab,
    setActiveTab,
    detailOpen,
    openPropertyDetail,
    closePropertyDetail,
    toggleFavorite,
    submitBooking,
    conversation,
    sendMessage,
  } = useRealEstateApp();

  const [mode, setMode] = useState<PresentationMode>('interactive');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [reviewsOpen, setReviewsOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (!selectedProperty) {
    return (
      <div className="h-[100dvh] flex items-center justify-center text-sm font-medium text-[#525866]">
        Loading Real Estate UI...
      </div>
    );
  }

  const handleMessageAgent = () => {
    closePropertyDetail();
    setActiveTab('messages');
  };

  return (
    <div className="relative w-full min-h-[100dvh] flex flex-col items-center justify-center sm:py-5">
      {/* Subtle Desktop Mode Toggle (hidden on small mobile so it feels 100% native) */}
      <div className="hidden lg:flex fixed top-4 right-5 z-30 items-center gap-1 p-1 rounded-2xl bg-white/85 backdrop-blur-md shadow-[0_6px_24px_rgba(20,24,33,0.08)] border border-white">
        <button
          type="button"
          onClick={() => setMode('interactive')}
          className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11.5px] font-semibold transition-colors ${
            mode === 'interactive' ? 'text-white' : 'text-[#525866] hover:text-[#141821]'
          }`}
        >
          {mode === 'interactive' && (
            <motion.span
              layoutId="re-view-mode"
              transition={springSnappy}
              className="absolute inset-0 rounded-xl bg-[#141821]"
            />
          )}
          <Smartphone className="w-3.5 h-3.5 relative z-10" />
          <span className="relative z-10">App Mode</span>
        </button>

        <button
          type="button"
          onClick={() => setMode('showcase')}
          className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11.5px] font-semibold transition-colors ${
            mode === 'showcase' ? 'text-white' : 'text-[#525866] hover:text-[#141821]'
          }`}
        >
          {mode === 'showcase' && (
            <motion.span
              layoutId="re-view-mode"
              transition={springSnappy}
              className="absolute inset-0 rounded-xl bg-[#141821]"
            />
          )}
          <Columns3 className="w-3.5 h-3.5 relative z-10" />
          <span className="relative z-10">3-Screen Overview</span>
        </button>
      </div>

      {mode === 'interactive' ? (
        <PhoneFrame elevated size="app">
          <div className="relative h-full overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              {!detailOpen ? (
                <motion.div
                  key="interactive-discover"
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full"
                >
                  <DiscoverScreen
                    featuredProperties={featuredProperties}
                    nearbyProperties={nearbyProperties}
                    favoriteProperties={favoriteProperties}
                    allProperties={properties}
                    conversation={conversation}
                    selectedCategory={selectedCategory}
                    searchQuery={searchQuery}
                    activeTab={activeTab}
                    hasActiveFilters={hasActiveAdvancedFilters}
                    favoritesCount={favoriteProperties.length}
                    layoutScope="interactive-discover"
                    onOpenDrawer={() => setDrawerOpen(true)}
                    onSelectCategory={setSelectedCategory}
                    onSearchChange={setSearchQuery}
                    onOpenFilter={() => setFilterOpen(true)}
                    onSelectProperty={openPropertyDetail}
                    onToggleFavorite={toggleFavorite}
                    onSelectTab={setActiveTab}
                    onSendMessage={sendMessage}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key={`interactive-detail-${selectedProperty.id}`}
                  initial={{ opacity: 0, x: 28 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 28 }}
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full"
                >
                  <PropertyDetailScreen
                    property={selectedProperty}
                    showExtendedSections
                    onToggleFavorite={toggleFavorite}
                    onSelectPhoto={setLightboxIndex}
                    onSeeAllReviews={() => setReviewsOpen(true)}
                    onMessageAgent={handleMessageAgent}
                    onBookNow={() => setBookingOpen(true)}
                    onBack={closePropertyDetail}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <AppDrawer
              isOpen={drawerOpen}
              activeTab={activeTab}
              favoritesCount={favoriteProperties.length}
              onSelectTab={(tab) => {
                closePropertyDetail();
                setActiveTab(tab);
              }}
              onClose={() => setDrawerOpen(false)}
            />

            <FilterModal
              isOpen={filterOpen}
              maxMonthlyRent={maxMonthlyRent}
              minBedrooms={minBedrooms}
              onChangeMaxRent={setMaxMonthlyRent}
              onChangeMinBedrooms={setMinBedrooms}
              onReset={clearAdvancedFilters}
              onClose={() => setFilterOpen(false)}
            />

            <BookingModal
              isOpen={bookingOpen}
              property={selectedProperty}
              onClose={() => setBookingOpen(false)}
              onSubmit={submitBooking}
            />

            <ReviewsModal
              isOpen={reviewsOpen}
              reviews={selectedProperty.reviews}
              totalCount={selectedProperty.totalReviewsCount}
              onClose={() => setReviewsOpen(false)}
            />

            <PhotoLightbox
              photos={selectedProperty.photos}
              activeIndex={lightboxIndex}
              onChangeIndex={setLightboxIndex}
            />
          </div>
        </PhoneFrame>
      ) : (
        <div className="w-full overflow-x-auto no-scrollbar py-6">
          <div className="min-w-[1040px] flex items-start justify-center gap-8 xl:gap-11 px-6">
            {/* Left Phone: Discover */}
            <PhoneFrame size="compact">
              <div className="relative h-full">
                <DiscoverScreen
                  featuredProperties={featuredProperties}
                  nearbyProperties={nearbyProperties}
                  favoriteProperties={favoriteProperties}
                  allProperties={properties}
                  conversation={conversation}
                  selectedCategory={selectedCategory}
                  searchQuery={searchQuery}
                  activeTab={activeTab}
                  hasActiveFilters={hasActiveAdvancedFilters}
                  favoritesCount={favoriteProperties.length}
                  layoutScope="showcase-discover"
                  onOpenDrawer={() => setDrawerOpen(true)}
                  onSelectCategory={setSelectedCategory}
                  onSearchChange={setSearchQuery}
                  onOpenFilter={() => setFilterOpen(true)}
                  onSelectProperty={openPropertyDetail}
                  onToggleFavorite={toggleFavorite}
                  onSelectTab={setActiveTab}
                  onSendMessage={sendMessage}
                />

                <AppDrawer
                  isOpen={drawerOpen}
                  activeTab={activeTab}
                  favoritesCount={favoriteProperties.length}
                  onSelectTab={setActiveTab}
                  onClose={() => setDrawerOpen(false)}
                />

                <FilterModal
                  isOpen={filterOpen}
                  maxMonthlyRent={maxMonthlyRent}
                  minBedrooms={minBedrooms}
                  onChangeMaxRent={setMaxMonthlyRent}
                  onChangeMinBedrooms={setMinBedrooms}
                  onReset={clearAdvancedFilters}
                  onClose={() => setFilterOpen(false)}
                />
              </div>
            </PhoneFrame>

            {/* Center Phone: Property Details */}
            <PhoneFrame elevated size="compact" className="mt-10">
              <div className="relative h-full">
                <PropertyDetailScreen
                  property={selectedProperty}
                  onToggleFavorite={toggleFavorite}
                  onSelectPhoto={setLightboxIndex}
                />
                <PhotoLightbox
                  photos={selectedProperty.photos}
                  activeIndex={lightboxIndex}
                  onChangeIndex={setLightboxIndex}
                />
              </div>
            </PhoneFrame>

            {/* Right Phone: Agent, Facilities, Map, Reviews & Book Now */}
            <PhoneFrame size="compact" className="mt-3">
              <div className="relative h-full">
                <AgentAndLocationScreen
                  property={selectedProperty}
                  onSeeAllReviews={() => setReviewsOpen(true)}
                  onBookNow={() => setBookingOpen(true)}
                />
                <ReviewsModal
                  isOpen={reviewsOpen}
                  reviews={selectedProperty.reviews}
                  totalCount={selectedProperty.totalReviewsCount}
                  onClose={() => setReviewsOpen(false)}
                />
                <BookingModal
                  isOpen={bookingOpen}
                  property={selectedProperty}
                  onClose={() => setBookingOpen(false)}
                  onSubmit={submitBooking}
                />
              </div>
            </PhoneFrame>
          </div>
        </div>
      )}
    </div>
  );
}
