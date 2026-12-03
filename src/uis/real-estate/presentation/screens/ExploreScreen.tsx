import { useState } from 'react';
import { MapPin, Star } from 'lucide-react-native';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Svg, { Path, Rect, Text as SvgText } from 'react-native-svg';
import { resolveImageAsset } from '@core/assets/imageAssets';
import { Chip } from '@core/presentation/ui-kit';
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
  hasActiveFilters: boolean;
  onSelectCity: (city: NigerianCity) => void;
  onSearchChange: (q: string) => void;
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
  const [pinnedId, setPinnedId] = useState<string>(
    properties[0]?.id ?? 'parkview-terraces',
  );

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
    <View style={styles.container}>
      <View style={styles.titleBox}>
        <Text style={styles.heading}>Explore</Text>
      </View>

      <SearchBar
        value={searchQuery}
        onChange={onSearchChange}
        onOpenFilter={onOpenFilter}
        hasActiveFilters={hasActiveFilters}
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.cityRow}
      >
        {NIGERIAN_CITIES.map((city) => (
          <Chip
            key={city}
            active={selectedCity === city}
            onPress={() => onSelectCity(city)}
          >
            {city === 'All' ? 'All Cities' : city}
          </Chip>
        ))}
      </ScrollView>

      <View style={styles.mapPad}>
        <View style={styles.mapCard}>
          <Svg viewBox="0 0 340 210" width="100%" height="100%">
            <Rect width="340" height="210" fill="#F4F3EE" />
            <Path
              d="M 0 135 Q 115 118 215 148 T 340 124 L 340 210 L 0 210 Z"
              fill="#C9E3E8"
            />
            <Path d="M 0 22 Q 65 8 98 55 L 0 78 Z" fill="#DDECD8" />
            <Path
              d="M 235 0 Q 295 25 340 15 L 340 80 L 252 65 Z"
              fill="#DDECD8"
            />
            <Path d="M 0 68 L 340 84" stroke="#FFFFFF" strokeWidth="4" />
            <Path d="M 0 112 L 340 98" stroke="#FFFFFF" strokeWidth="2.5" />
            <Path d="M 88 0 L 114 165" stroke="#FFFFFF" strokeWidth="3.5" />
            <Path d="M 215 0 L 194 165" stroke="#FFFFFF" strokeWidth="3.5" />
            <Path
              d="M 18 118 Q 150 62 325 42"
              fill="none"
              stroke="#F6D88C"
              strokeWidth="4.5"
            />
            <SvgText x="28" y="60" fontSize="8" fontWeight="600" fill="#788280">
              Ikoyi
            </SvgText>
            <SvgText x="150" y="96" fontSize="8" fontWeight="600" fill="#788280">
              Admiralty Way
            </SvgText>
          </Svg>

          {cityFiltered.slice(0, 5).map((prop, index) => {
            const active = pinnedProperty?.id === prop.id;
            const coords = [
              { x: 20, y: 20 },
              { x: 58, y: 30 },
              { x: 38, y: 50 },
              { x: 70, y: 16 },
              { x: 14, y: 52 },
            ][index % 5];

            const compactPrice =
              prop.price >= 1_000_000
                ? `₦${(prop.price / 1_000_000).toFixed(1)}M`
                : `₦${Math.round(prop.price / 1000)}k`;

            return (
              <Pressable
                key={prop.id}
                onPress={() => setPinnedId(prop.id)}
                style={[
                  styles.pin,
                  { left: `${coords.x}%`, top: `${coords.y}%` },
                  active ? styles.pinActive : styles.pinIdle,
                ]}
              >
                <Text
                  style={[styles.pinText, active ? styles.pinTextActive : styles.pinTextIdle]}
                >
                  {compactPrice}
                </Text>
              </Pressable>
            );
          })}

          {pinnedProperty ? (
            <Pressable
              onPress={() => onSelectProperty(pinnedProperty.id)}
              style={styles.pinnedCard}
            >
              <Image
                source={resolveImageAsset(pinnedProperty.heroImage)}
                style={styles.pinnedImg}
                resizeMode="cover"
              />
              <View style={styles.pinnedInfo}>
                <Text style={styles.pinnedTitle} numberOfLines={1}>
                  {pinnedProperty.title}
                </Text>
                <Text style={styles.pinnedLoc} numberOfLines={1}>
                  {pinnedProperty.cityState}
                </Text>
              </View>
              <View style={styles.pinnedRight}>
                <Text style={styles.pinnedPrice}>
                  {formatNaira(pinnedProperty.price, pinnedProperty.pricePeriod)}
                </Text>
                <View style={styles.ratingRow}>
                  <Star size={10} color="#FACC15" fill="#FACC15" />
                  <Text style={styles.ratingNum}>
                    {pinnedProperty.rating.toFixed(1)}
                  </Text>
                </View>
              </View>
            </Pressable>
          ) : null}
        </View>
      </View>

      <View>
        <Text style={styles.sectionHeading}>Popular Neighborhoods</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.guidesRow}
        >
          {visibleGuides.map((guide) => (
            <Pressable
              key={guide.id}
              onPress={() => onSelectCity(guide.city)}
              style={styles.guideCard}
            >
              <Image
                source={resolveImageAsset(guide.imageUrl)}
                style={styles.guideImg}
                resizeMode="cover"
              />
              <View style={styles.guideScrim} />
              <View style={styles.guideTextBox}>
                <Text style={styles.guideName} numberOfLines={1}>
                  {guide.name}
                </Text>
                <Text style={styles.guideRent} numberOfLines={1}>
                  Avg {formatNaira(guide.avgMonthlyRent, 'Month')}
                </Text>
              </View>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <View style={styles.feedWrap}>
        <Text style={styles.feedHeading}>
          Available Homes ({cityFiltered.length})
        </Text>
        {cityFiltered.map((property) => (
          <Pressable
            key={property.id}
            onPress={() => onSelectProperty(property.id)}
            style={styles.feedCard}
          >
            <Image
              source={resolveImageAsset(property.heroImage)}
              style={styles.feedImg}
              resizeMode="cover"
            />
            <View style={styles.feedMeta}>
              <Text style={styles.feedTitle} numberOfLines={1}>
                {property.title}
              </Text>
              <View style={styles.feedLocRow}>
                <MapPin size={12} color="#6B7280" />
                <Text style={styles.feedLoc} numberOfLines={1}>
                  {property.cityState}
                </Text>
              </View>
              <Text style={styles.feedPrice}>
                {formatNaira(property.price, property.pricePeriod)}
              </Text>
            </View>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 16,
    paddingBottom: 16,
  },
  titleBox: {
    paddingHorizontal: 20,
    paddingTop: 4,
  },
  heading: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
  },
  cityRow: {
    paddingHorizontal: 20,
    gap: 8,
  },
  mapPad: {
    paddingHorizontal: 20,
  },
  mapCard: {
    height: 206,
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E5E9E7',
    backgroundColor: '#F2F4F1',
    position: 'relative',
  },
  pin: {
    position: 'absolute',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 99,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.16,
    shadowRadius: 6,
    elevation: 4,
  },
  pinActive: {
    backgroundColor: '#0D4A3E',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    zIndex: 20,
  },
  pinIdle: {
    backgroundColor: '#FFFFFF',
    zIndex: 10,
  },
  pinText: {
    fontSize: 10.5,
    fontWeight: '700',
  },
  pinTextActive: { color: '#FFFFFF' },
  pinTextIdle: { color: '#111827' },
  pinnedCard: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    right: 10,
    padding: 8,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.96)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  pinnedImg: {
    width: 48,
    height: 48,
    borderRadius: 12,
  },
  pinnedInfo: {
    flex: 1,
    minWidth: 0,
  },
  pinnedTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#111827',
  },
  pinnedLoc: {
    fontSize: 10.5,
    color: '#6B7280',
  },
  pinnedRight: {
    alignItems: 'flex-end',
  },
  pinnedPrice: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#0D4A3E',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: 2,
  },
  ratingNum: {
    fontSize: 10,
    fontWeight: '600',
    color: '#111827',
  },
  sectionHeading: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#111827',
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  guidesRow: {
    paddingHorizontal: 20,
    gap: 12,
  },
  guideCard: {
    width: 176,
    height: 112,
    borderRadius: 20,
    overflow: 'hidden',
    position: 'relative',
  },
  guideImg: {
    width: '100%',
    height: '100%',
  },
  guideScrim: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.34)',
  },
  guideTextBox: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: 10,
  },
  guideName: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  guideRent: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.88)',
    marginTop: 1,
  },
  feedWrap: {
    paddingHorizontal: 20,
    gap: 10,
  },
  feedHeading: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#111827',
  },
  feedCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 10,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EEF1F0',
  },
  feedImg: {
    width: 60,
    height: 60,
    borderRadius: 12,
  },
  feedMeta: {
    flex: 1,
    minWidth: 0,
  },
  feedTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#111827',
  },
  feedLocRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  feedLoc: {
    fontSize: 11,
    color: '#6B7280',
  },
  feedPrice: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#0D4A3E',
    marginTop: 4,
  },
});
