import { useState } from 'react';
import { Columns3, Smartphone } from 'lucide-react-native';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { PhoneFrame } from '@core/presentation/components/PhoneFrame';
import { useRealEstateApp } from '../application/hooks/useRealEstateApp';
import { AppDrawer } from './components/AppDrawer';
import { BookingModal } from './components/BookingModal';
import { FilterModal } from './components/FilterModal';
import { PhotoLightbox } from './components/PhotoLightbox';
import { ReviewsModal } from './components/ReviewsModal';
import { AgentAndLocationScreen } from './screens/AgentAndLocationScreen';
import { AuthScreen } from './screens/AuthScreen';
import { DiscoverScreen } from './screens/DiscoverScreen';
import { IntroScreen } from './screens/IntroScreen';
import { PropertyDetailScreen } from './screens/PropertyDetailScreen';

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

  const { width } = useWindowDimensions();
  const isLargeWeb = Platform.OS === 'web' && width >= 1024;

  const [mode, setMode] = useState<PresentationMode>('interactive');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [reviewsOpen, setReviewsOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (!selectedProperty) {
    return (
      <View style={styles.loading}>
        <Text style={styles.loadingText}>Loading Haven...</Text>
      </View>
    );
  }

  return (
    <View style={styles.shell}>
      {isLargeWeb ? (
        <View style={styles.modeToggle}>
          <Pressable
            onPress={() => setMode('interactive')}
            style={[
              styles.modeBtn,
              mode === 'interactive' && styles.modeBtnActive,
            ]}
          >
            <Smartphone
              size={14}
              color={mode === 'interactive' ? '#FFFFFF' : '#6B7280'}
            />
            <Text
              style={[
                styles.modeText,
                mode === 'interactive' && styles.modeTextActive,
              ]}
            >
              App Mode
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setMode('showcase')}
            style={[styles.modeBtn, mode === 'showcase' && styles.modeBtnActive]}
          >
            <Columns3
              size={14}
              color={mode === 'showcase' ? '#FFFFFF' : '#6B7280'}
            />
            <Text
              style={[
                styles.modeText,
                mode === 'showcase' && styles.modeTextActive,
              ]}
            >
              3-Screen Overview
            </Text>
          </Pressable>
        </View>
      ) : null}

      {mode === 'interactive' || !isLargeWeb ? (
        <PhoneFrame elevated size="app">
          <View style={styles.flexOne}>
            {appStage === 'intro' ? (
              <IntroScreen
                onFinish={() => setAppStage('auth')}
                onSkipToApp={continueAsGuest}
              />
            ) : null}

            {appStage === 'auth' ? (
              <AuthScreen
                onRequestEmailCode={requestEmailCode}
                onSignInWithEmail={signInWithEmail}
                onSignInWithGoogle={signInWithGoogle}
                onContinueAsGuest={continueAsGuest}
                onReplayIntro={() => setAppStage('intro')}
              />
            ) : null}

            {appStage === 'main' && !detailOpen ? (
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
                activeTab={activeTab}
                hasActiveFilters={hasActiveAdvancedFilters}
                favoritesCount={favoriteProperties.length}
                unreadMessages={totalUnreadMessages}
                onOpenDrawer={() => setDrawerOpen(true)}
                onSelectCategory={setSelectedCategory}
                onSelectCity={setSelectedCity}
                onSearchChange={setSearchQuery}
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
            ) : null}

            {appStage === 'main' && detailOpen ? (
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
            ) : null}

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
          </View>
        </PhoneFrame>
      ) : (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.showcaseRow}
        >
          <PhoneFrame size="compact">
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
              activeTab={activeTab}
              hasActiveFilters={hasActiveAdvancedFilters}
              favoritesCount={favoriteProperties.length}
              unreadMessages={totalUnreadMessages}
              onOpenDrawer={() => setDrawerOpen(true)}
              onSelectCategory={setSelectedCategory}
              onSelectCity={setSelectedCity}
              onSearchChange={setSearchQuery}
              onOpenFilter={() => setFilterOpen(true)}
              onSelectProperty={openPropertyDetail}
              onToggleFavorite={toggleFavorite}
              onSelectTab={setActiveTab}
              onOpenConversation={openConversation}
              onBackToInbox={() => setActiveConversationId(null)}
              onSendMessage={sendMessage}
            />
          </PhoneFrame>

          <PhoneFrame elevated size="compact">
            <PropertyDetailScreen
              property={selectedProperty}
              onToggleFavorite={toggleFavorite}
              onSelectPhoto={setLightboxIndex}
            />
          </PhoneFrame>

          <PhoneFrame size="compact">
            <AgentAndLocationScreen
              property={selectedProperty}
              onSeeAllReviews={() => setReviewsOpen(true)}
              onMessageAgent={() => openConversationForAgent(selectedProperty.agent.id)}
              onBookNow={() => setBookingOpen(true)}
            />
          </PhoneFrame>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  flexOne: {
    flex: 1,
  },
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#6B7280',
  },
  modeToggle: {
    position: 'absolute',
    top: 16,
    right: 20,
    zIndex: 30,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    padding: 4,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.9)',
  },
  modeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  modeBtnActive: {
    backgroundColor: '#0D4A3E',
  },
  modeText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#6B7280',
  },
  modeTextActive: {
    color: '#FFFFFF',
  },
  showcaseRow: {
    paddingHorizontal: 24,
    paddingVertical: 24,
    gap: 32,
    alignItems: 'center',
  },
});
