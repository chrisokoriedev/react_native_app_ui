import { useState } from 'react';
import { Check, ChevronDown, MapPin } from 'lucide-react-native';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { resolveImageAsset } from '@core/assets/imageAssets';
import { BottomSheet } from '@core/presentation/ui-kit';
import type { NavTab } from '../../application/hooks/useRealEstateApp';
import type { AgentConversation } from '../../domain/entities/Message';
import type { NeighborhoodGuide } from '../../domain/entities/NeighborhoodGuide';
import type { Property } from '../../domain/entities/Property';
import {
  formatNaira,
  NIGERIAN_CITIES,
  type NigerianCity,
  type PropertyCategory,
} from '../../domain/value-objects/PropertyCategory';
import { BottomNavDock } from '../components/BottomNavDock';
import { CategoryPills } from '../components/CategoryPills';
import { FeaturedPropertyCard } from '../components/FeaturedPropertyCard';
import { NearbyPropertyCard } from '../components/NearbyPropertyCard';
import { SearchBar } from '../components/SearchBar';
import { TopBar } from '../components/TopBar';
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
  activeTab: NavTab;
  hasActiveFilters: boolean;
  favoritesCount: number;
  unreadMessages: number;
  onOpenDrawer?: () => void;
  onSelectCategory: (category: PropertyCategory | 'All') => void;
  onSelectCity: (city: NigerianCity) => void;
  onSearchChange: (q: string) => void;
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
  activeTab,
  hasActiveFilters,
  favoritesCount,
  unreadMessages,
  onOpenDrawer,
  onSelectCategory,
  onSelectCity,
  onSearchChange,
  onOpenFilter,
  onSelectProperty,
  onToggleFavorite,
  onSelectTab,
  onOpenConversation,
  onBackToInbox,
  onSendMessage,
}: DiscoverScreenProps) {
  const [citySheetOpen, setCitySheetOpen] = useState(false);

  const inDirectChat = activeTab === 'messages' && activeConversation !== null;

  return (
    <View style={styles.container}>
      {!inDirectChat ? <TopBar onMenuClick={onOpenDrawer} /> : null}

      {inDirectChat ? (
        <View style={styles.flexOne}>
          <MessagesScreen
            conversations={conversations}
            activeConversation={activeConversation}
            onOpenConversation={onOpenConversation}
            onBackToInbox={onBackToInbox}
            onSendMessage={onSendMessage}
            onSelectProperty={onSelectProperty}
          />
        </View>
      ) : (
        <ScrollView
          style={styles.flexOne}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {activeTab === 'home' ? (
            <View>
              <View style={styles.heroRow}>
                <Text style={styles.heroTitle}>
                  {'Discover\nyour new house!'}
                </Text>

                <Pressable
                  onPress={() => setCitySheetOpen(true)}
                  style={styles.cityTrigger}
                >
                  <MapPin size={14} color="#0D4A3E" />
                  <Text style={styles.cityTriggerText}>
                    {selectedCity === 'All' ? 'Nigeria' : selectedCity}
                  </Text>
                  <ChevronDown size={14} color="#0D4A3E" />
                </Pressable>
              </View>

              <SearchBar
                value={searchQuery}
                onChange={onSearchChange}
                onOpenFilter={onOpenFilter}
                hasActiveFilters={hasActiveFilters}
              />

              <View style={styles.catsWrap}>
                <CategoryPills
                  selected={selectedCategory}
                  onSelect={onSelectCategory}
                />
              </View>

              <View style={styles.featuredWrap}>
                {featuredProperties.length > 0 ? (
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.featuredRow}
                  >
                    {featuredProperties.map((property) => (
                      <FeaturedPropertyCard
                        key={property.id}
                        property={property}
                        onSelect={onSelectProperty}
                        onToggleFavorite={onToggleFavorite}
                      />
                    ))}
                  </ScrollView>
                ) : (
                  <View style={styles.emptyBox}>
                    <Text style={styles.emptyText}>
                      No properties match your filters in{' '}
                      {selectedCity === 'All' ? 'Nigeria' : selectedCity}.
                    </Text>
                  </View>
                )}
              </View>

              <View style={styles.nearbyWrap}>
                <View style={styles.nearbyHeader}>
                  <Text style={styles.nearbyTitle}>Property Nearby</Text>
                  <Pressable onPress={() => onSelectTab('explore')}>
                    <Text style={styles.seeAll}>See all</Text>
                  </Pressable>
                </View>

                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.nearbyRow}
                >
                  {nearbyProperties.map((property) => (
                    <NearbyPropertyCard
                      key={property.id}
                      property={property}
                      onSelect={onSelectProperty}
                      onToggleFavorite={onToggleFavorite}
                    />
                  ))}
                </ScrollView>
              </View>
            </View>
          ) : null}

          {activeTab === 'explore' ? (
            <ExploreScreen
              properties={allProperties}
              guides={neighborhoodGuides}
              selectedCity={selectedCity}
              searchQuery={searchQuery}
              hasActiveFilters={hasActiveFilters}
              onSelectCity={onSelectCity}
              onSearchChange={onSearchChange}
              onOpenFilter={onOpenFilter}
              onSelectProperty={onSelectProperty}
            />
          ) : null}

          {activeTab === 'favorite' ? (
            <View style={styles.favWrap}>
              <Text style={styles.favHeading}>
                Saved Homes ({favoriteProperties.length})
              </Text>
              {favoriteProperties.length === 0 ? (
                <View style={styles.emptyBox}>
                  <Text style={styles.emptyText}>
                    Tap the heart on any property card to save it here.
                  </Text>
                </View>
              ) : (
                <View style={styles.favList}>
                  {favoriteProperties.map((property) => (
                    <Pressable
                      key={property.id}
                      onPress={() => onSelectProperty(property.id)}
                      style={styles.favCard}
                    >
                      <Image
                        source={resolveImageAsset(property.heroImage)}
                        style={styles.favImg}
                        resizeMode="cover"
                      />
                      <View style={styles.favMeta}>
                        <Text style={styles.favTitle} numberOfLines={1}>
                          {property.title}
                        </Text>
                        <Text style={styles.favCity} numberOfLines={1}>
                          {property.cityState}
                        </Text>
                        <Text style={styles.favPrice}>
                          {formatNaira(property.price, property.pricePeriod)}
                        </Text>
                      </View>
                      <Pressable
                        onPress={(e) => {
                          e.stopPropagation();
                          onToggleFavorite(property.id);
                        }}
                        style={styles.removeBtn}
                      >
                        <Text style={styles.removeText}>Remove</Text>
                      </Pressable>
                    </Pressable>
                  ))}
                </View>
              )}
            </View>
          ) : null}

          {activeTab === 'messages' ? (
            <MessagesScreen
              conversations={conversations}
              activeConversation={activeConversation}
              onOpenConversation={onOpenConversation}
              onBackToInbox={onBackToInbox}
              onSendMessage={onSendMessage}
              onSelectProperty={onSelectProperty}
            />
          ) : null}
        </ScrollView>
      )}

      {!inDirectChat ? (
        <BottomNavDock
          activeTab={activeTab}
          onSelectTab={onSelectTab}
          favoritesCount={favoritesCount}
          unreadMessages={unreadMessages}
        />
      ) : null}

      <BottomSheet
        isOpen={citySheetOpen}
        onClose={() => setCitySheetOpen(false)}
        title="Select Location"
        subtitle="Filter properties across Nigeria"
      >
        <View style={styles.cityList}>
          {NIGERIAN_CITIES.map((city) => {
            const active = selectedCity === city;
            return (
              <Pressable
                key={city}
                onPress={() => {
                  onSelectCity(city);
                  setCitySheetOpen(false);
                }}
                style={[styles.cityOption, active && styles.cityOptionActive]}
              >
                <View>
                  <Text
                    style={[
                      styles.cityOptionTitle,
                      active && styles.cityOptionTitleActive,
                    ]}
                  >
                    {city === 'All' ? 'All Nigeria' : city}
                  </Text>
                  <Text style={styles.cityOptionSub}>{CITY_SUBTITLES[city]}</Text>
                </View>
                {active ? <Check size={16} color="#0D4A3E" /> : null}
              </Pressable>
            );
          })}
        </View>
      </BottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  flexOne: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 12,
  },
  heroRow: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 8,
  },
  heroTitle: {
    fontSize: 25,
    fontWeight: '700',
    color: '#111827',
    lineHeight: 30,
    letterSpacing: -0.5,
  },
  cityTrigger: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 99,
    backgroundColor: '#F4F6F5',
  },
  cityTriggerText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0D4A3E',
  },
  catsWrap: {
    marginTop: 16,
  },
  featuredWrap: {
    marginTop: 18,
  },
  featuredRow: {
    paddingHorizontal: 20,
    gap: 14,
    paddingBottom: 8,
  },
  emptyBox: {
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 18,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#E5E7EB',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#6B7280',
    textAlign: 'center',
  },
  nearbyWrap: {
    marginTop: 16,
  },
  nearbyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  nearbyTitle: {
    fontSize: 15.5,
    fontWeight: '700',
    color: '#111827',
  },
  seeAll: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0D4A3E',
  },
  nearbyRow: {
    paddingHorizontal: 20,
    gap: 12,
    paddingBottom: 8,
  },
  favWrap: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16,
  },
  favHeading: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
  },
  favList: {
    gap: 10,
  },
  favCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 10,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EEF1F0',
  },
  favImg: {
    width: 56,
    height: 56,
    borderRadius: 12,
  },
  favMeta: {
    flex: 1,
    minWidth: 0,
  },
  favTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#111827',
  },
  favCity: {
    fontSize: 11,
    color: '#6B7280',
  },
  favPrice: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#0D4A3E',
    marginTop: 2,
  },
  removeBtn: {
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 8,
  },
  removeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#DC2626',
  },
  cityList: {
    gap: 6,
  },
  cityOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 16,
  },
  cityOptionActive: {
    backgroundColor: '#EFF5F3',
  },
  cityOptionTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#111827',
  },
  cityOptionTitleActive: {
    color: '#0D4A3E',
  },
  cityOptionSub: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 1,
  },
});
