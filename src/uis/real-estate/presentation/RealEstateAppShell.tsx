import { useState } from 'react';
import { Columns3, Smartphone } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PhoneFrame } from '@core/presentation/components/PhoneFrame';
import { springSnappy } from '@core/presentation/animations/motionPresets';
import { useRealEstateApp } from '../application/hooks/useRealEstateApp';
import { IntroScreen } from './screens/IntroScreen';
import { AuthScreen } from './screens/AuthScreen';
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
    appStage,
    setAppStage,
    userSession,
    requestEmailCode,
    signInWithEmail,
    signInWithGoogle,
    continueAsGuest,
    logout,
    properties,
    featuredProperties,
    nearbyProperties,
    favoriteProperties,
    neighborhoodGuides,
    bookings,
    selectedProperty,
    selectedCategory,
    setSelectedCategory,
    selectedListingType,
    setSelectedListingType,
    selectedCity,
    setSelectedCity,
    searchQuery,
    setSearchQuery,
    maxMonthlyRent,
    setMaxMonthlyRent,
    minBedrooms,
    setMinBedrooms,
    verifiedOnly,
    setVerifiedOnly,
    hasActiveAdvancedFilters,
    clearAdvancedFilters,
    activeTab,
    setActiveTab,
    detailOpen,
    openPropertyDetail,
    closePropertyDetail,
    toggleFavorite,
    submitBooking,
    conversations,
    activeConversation,
    setActiveConversationId,
    openConversation,
    openConversationForAgent,
    sendMessage,
    totalUnreadMessages,
  } = useRealEstateApp();

  const [mode, setMode] = useState<PresentationMode>('interactive');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [reviewsOpen, setReviewsOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (!selectedProperty) {
    return (
      <div className="h-[100dvh] flex items-center justify-center text-sm font-medium text-[#6B7280]">
        Loading Haven...
      </div>
    );
  }

  return (
    <div className="relative w-full min-h-[100dvh] flex flex-col items-center justify-center sm:py-5">
      {/* Subtle Desktop Mode Toggle */}
      <div className="hidden lg:flex fixed top-4 right-5 z-30 items-center gap-1 p-1 rounded-2xl bg-white/85 backdrop-blur-md shadow-[0_6px_24px_rgba(17,24,39,0.08)] border border-white">
        <button
          type="button"
          onClick={() => setMode('interactive')}
          className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11.5px] font-semibold transition-colors ${
            mode === 'interactive' ? 'text-white' : 'text-[#6B7280] hover:text-[#111827]'
          }`}
        >
          {mode === 'interactive' && (
            <motion.span
              layoutId="re-view-mode"
              transition={springSnappy}
              className="absolute inset-0 rounded-xl bg-[#0D4A3E]"
            />
          )}
          <Smartphone className="w-3.5 h-3.5 relative z-10" />
          <span className="relative z-10">App Mode</span>
        </button>

        <button
          type="button"
          onClick={() => setMode('showcase')}
          className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11.5px] font-semibold transition-colors ${
            mode === 'showcase' ? 'text-white' : 'text-[#6B7280] hover:text-[#111827]'
          }`}
        >
          {mode === 'showcase' && (
            <motion.span
              layoutId="re-view-mode"
              transition={springSnappy}
              className="absolute inset-0 rounded-xl bg-[#0D4A3E]"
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
              {appStage === 'intro' && (
                <motion.div
                  key="stage-intro"
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.25 }}
                  className="h-full"
                >
                  <IntroScreen
                    onFinish={() => setAppStage('auth')}
                    onSkipToApp={continueAsGuest}
                  />
                </motion.div>
              )}

              {appStage === 'auth' && (
                <motion.div
                  key="stage-auth"
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.25 }}
                  className="h-full"
                >
                  <AuthScreen
                    onRequestEmailCode={requestEmailCode}
                    onSignInWithEmail={signInWithEmail}
                    onSignInWithGoogle={signInWithGoogle}
                    onContinueAsGuest={continueAsGuest}
                    onReplayIntro={() => setAppStage('intro')}
                  />
                </motion.div>
              )}

              {appStage === 'main' && !detailOpen && (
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
                    neighborhoodGuides={neighborhoodGuides}
                    conversations={conversations}
                    activeConversation={activeConversation}
                    selectedCategory={selectedCategory}
                    selectedCity={selectedCity}
                    searchQuery={searchQuery}
                    verifiedOnly={verifiedOnly}
                    activeTab={activeTab}
                    hasActiveFilters={hasActiveAdvancedFilters}
                    favoritesCount={favoriteProperties.length}
                    unreadMessages={totalUnreadMessages}
                    layoutScope="interactive-discover"
                    onOpenDrawer={() => setDrawerOpen(true)}
                    onSelectCategory={setSelectedCategory}
                    onSelectCity={setSelectedCity}
                    onSearchChange={setSearchQuery}
                    onToggleVerifiedOnly={() => setVerifiedOnly((v) => !v)}
                    onOpenFilter={() => setFilterOpen(true)}
                    onSelectProperty={openPropertyDetail}
                    onToggleFavorite={toggleFavorite}
                    onSelectTab={(tab) => {
                      if (tab !== 'messages') {
                        setActiveConversationId(null);
                      }
                      setActiveTab(tab);
                    }}
                    onOpenConversation={openConversation}
                    onBackToInbox={() => setActiveConversationId(null)}
                    onSendMessage={sendMessage}
                  />
                </motion.div>
              )}

              {appStage === 'main' && detailOpen && (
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
                    onMessageAgent={() => openConversationForAgent(selectedProperty.agent.id)}
                    onBookNow={() => setBookingOpen(true)}
                    onBack={closePropertyDetail}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <AppDrawer
              isOpen={drawerOpen}
              userSession={userSession}
              activeTab={activeTab}
              favoritesCount={favoriteProperties.length}
              bookings={bookings}
              onSelectTab={(tab) => {
                closePropertyDetail();
                setActiveTab(tab);
              }}
              onReplayIntro={() => {
                closePropertyDetail();
                setAppStage('intro');
              }}
              onLogout={logout}
              onClose={() => setDrawerOpen(false)}
            />

            <FilterModal
              isOpen={filterOpen}
              listingType={selectedListingType}
              maxMonthlyRent={maxMonthlyRent}
              minBedrooms={minBedrooms}
              verifiedOnly={verifiedOnly}
              onChangeListingType={setSelectedListingType}
              onChangeMaxRent={setMaxMonthlyRent}
              onChangeMinBedrooms={setMinBedrooms}
              onChangeVerifiedOnly={setVerifiedOnly}
              onReset={clearAdvancedFilters}
              onClose={() => setFilterOpen(false)}
            />

            <BookingModal
              isOpen={bookingOpen}
              property={selectedProperty}
              defaultName={userSession?.isGuest ? '' : (userSession?.fullName ?? '')}
              defaultContact={userSession?.isGuest ? '' : (userSession?.email ?? '')}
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
                  neighborhoodGuides={neighborhoodGuides}
                  conversations={conversations}
                  activeConversation={activeConversation}
                  selectedCategory={selectedCategory}
                  selectedCity={selectedCity}
                  searchQuery={searchQuery}
                  verifiedOnly={verifiedOnly}
                  activeTab={activeTab}
                  hasActiveFilters={hasActiveAdvancedFilters}
                  favoritesCount={favoriteProperties.length}
                  unreadMessages={totalUnreadMessages}
                  layoutScope="showcase-discover"
                  onOpenDrawer={() => setDrawerOpen(true)}
                  onSelectCategory={setSelectedCategory}
                  onSelectCity={setSelectedCity}
                  onSearchChange={setSearchQuery}
                  onToggleVerifiedOnly={() => setVerifiedOnly((v) => !v)}
                  onOpenFilter={() => setFilterOpen(true)}
                  onSelectProperty={openPropertyDetail}
                  onToggleFavorite={toggleFavorite}
                  onSelectTab={setActiveTab}
                  onOpenConversation={openConversation}
                  onBackToInbox={() => setActiveConversationId(null)}
                  onSendMessage={sendMessage}
                />

                <AppDrawer
                  isOpen={drawerOpen}
                  userSession={userSession}
                  activeTab={activeTab}
                  favoritesCount={favoriteProperties.length}
                  bookings={bookings}
                  onSelectTab={setActiveTab}
                  onReplayIntro={() => setAppStage('intro')}
                  onLogout={logout}
                  onClose={() => setDrawerOpen(false)}
                />

                <FilterModal
                  isOpen={filterOpen}
                  listingType={selectedListingType}
                  maxMonthlyRent={maxMonthlyRent}
                  minBedrooms={minBedrooms}
                  verifiedOnly={verifiedOnly}
                  onChangeListingType={setSelectedListingType}
                  onChangeMaxRent={setMaxMonthlyRent}
                  onChangeMinBedrooms={setMinBedrooms}
                  onChangeVerifiedOnly={setVerifiedOnly}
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
                  onMessageAgent={() => openConversationForAgent(selectedProperty.agent.id)}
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
                  defaultName={userSession?.isGuest ? '' : (userSession?.fullName ?? '')}
                  defaultContact={userSession?.isGuest ? '' : (userSession?.email ?? '')}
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
