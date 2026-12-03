import { useState } from 'react';
import {
  CalendarCheck,
  Check,
  Compass,
  Heart,
  MapPin,
  Minus,
  Plus,
  Star,
} from 'lucide-react-native';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { resolveImageAsset } from '@core/assets/imageAssets';
import { PhoneFrame } from '@core/presentation/components/PhoneFrame';
import { BottomSheet, Button, Chip } from '@core/presentation/ui-kit';
import { useStaysApp, type StaysTab } from '../application/useStaysApp';
import {
  STAY_ADDONS,
  formatNairaNight,
  type StayVibe,
} from '../domain/entities/Stay';

const VIBES: readonly StayVibe[] = ['All', 'Waterfront', 'Highlands', 'City Suite'];

export function StaysAppShell() {
  const {
    visibleStays,
    favoriteStays,
    bookings,
    selectedVibe,
    setSelectedVibe,
    activeTab,
    setActiveTab,
    activeStay,
    setActiveStayId,
    toggleFavorite,
    reserveStay,
    cancelBooking,
  } = useStaysApp();

  const [nights, setNights] = useState(2);
  const [guests, setGuests] = useState(2);
  const [addonIds, setAddonIds] = useState<string[]>([]);

  const toggleAddon = (id: string) => {
    setAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const addonTotal = STAY_ADDONS.filter((a) => addonIds.includes(a.id)).reduce(
    (sum, a) => sum + a.price,
    0,
  );

  return (
    <View style={styles.shell}>
      <PhoneFrame elevated size="app">
        <View style={styles.container}>
          <View style={styles.header}>
            <View>
              <Text style={styles.eyebrow}>ZURI STAYS</Text>
              <Text style={styles.heading}>Curated Getaways</Text>
            </View>
            <View style={styles.countryPill}>
              <Text style={styles.countryText}>Nigeria</Text>
            </View>
          </View>

          <ScrollView
            style={styles.flexOne}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            {activeTab === 'explore' ? (
              <View style={styles.exploreGap}>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.vibeRow}
                >
                  {VIBES.map((vibe) => (
                    <Chip
                      key={vibe}
                      active={selectedVibe === vibe}
                      onPress={() => setSelectedVibe(vibe)}
                    >
                      {vibe}
                    </Chip>
                  ))}
                </ScrollView>

                <View style={styles.cardsWrap}>
                  {visibleStays.map((stay) => (
                    <Pressable
                      key={stay.id}
                      onPress={() => {
                        setNights(2);
                        setGuests(Math.min(2, stay.maxGuests));
                        setAddonIds([]);
                        setActiveStayId(stay.id);
                      }}
                      style={styles.stayCard}
                    >
                      <View style={styles.stayMedia}>
                        <Image
                          source={resolveImageAsset(stay.imageUrl)}
                          style={styles.stayImg}
                          resizeMode="cover"
                        />
                        <View style={styles.stayScrim} />
                        <Pressable
                          onPress={(e) => {
                            e.stopPropagation();
                            toggleFavorite(stay.id);
                          }}
                          style={styles.heartBtn}
                        >
                          <Heart
                            size={16}
                            color={stay.isFavorite ? '#B85A3A' : '#2C221E'}
                            fill={stay.isFavorite ? '#B85A3A' : 'transparent'}
                          />
                        </Pressable>

                        <View style={styles.mediaFooter}>
                          <View style={styles.vibeTag}>
                            <Text style={styles.vibeTagText}>{stay.vibe}</Text>
                          </View>
                          <View style={styles.ratingRow}>
                            <Star size={13} color="#FACC15" fill="#FACC15" />
                            <Text style={styles.ratingText}>
                              {stay.rating.toFixed(1)}
                            </Text>
                          </View>
                        </View>
                      </View>

                      <View style={styles.stayBody}>
                        <View style={styles.stayTop}>
                          <View style={styles.stayTitleWrap}>
                            <Text style={styles.stayName}>{stay.name}</Text>
                            <View style={styles.locRow}>
                              <MapPin size={12} color="#786D68" />
                              <Text style={styles.locText}>{stay.location}</Text>
                            </View>
                          </View>
                          <View style={styles.priceBox}>
                            <Text style={styles.priceVal}>
                              {formatNairaNight(stay.nightlyRate)}
                            </Text>
                            <Text style={styles.perNight}>per night</Text>
                          </View>
                        </View>

                        <Text style={styles.staySummary} numberOfLines={2}>
                          {stay.summary}
                        </Text>
                      </View>
                    </Pressable>
                  ))}
                </View>
              </View>
            ) : null}

            {activeTab === 'trips' ? (
              <View style={styles.listPad}>
                <Text style={styles.subHeading}>
                  Upcoming Trips ({bookings.length})
                </Text>
                {bookings.length === 0 ? (
                  <View style={styles.emptyBox}>
                    <Text style={styles.emptyText}>
                      No upcoming stays reserved yet.
                    </Text>
                  </View>
                ) : (
                  bookings.map((trip) => (
                    <View key={trip.id} style={styles.tripCard}>
                      <Image
                        source={resolveImageAsset(trip.imageUrl)}
                        style={styles.tripImg}
                        resizeMode="cover"
                      />
                      <View style={styles.tripMeta}>
                        <Text style={styles.tripName} numberOfLines={1}>
                          {trip.stayName}
                        </Text>
                        <Text style={styles.tripSub} numberOfLines={1}>
                          {trip.checkInLabel}
                        </Text>
                        <Text style={styles.tripPrice}>
                          {formatNairaNight(trip.totalAmount)}
                        </Text>
                      </View>
                      <Pressable onPress={() => cancelBooking(trip.id)}>
                        <Text style={styles.cancelText}>Cancel</Text>
                      </Pressable>
                    </View>
                  ))
                )}
              </View>
            ) : null}

            {activeTab === 'saved' ? (
              <View style={styles.listPad}>
                <Text style={styles.subHeading}>
                  Saved Stays ({favoriteStays.length})
                </Text>
                {favoriteStays.map((stay) => (
                  <Pressable
                    key={stay.id}
                    onPress={() => setActiveStayId(stay.id)}
                    style={styles.tripCard}
                  >
                    <Image
                      source={resolveImageAsset(stay.imageUrl)}
                      style={styles.tripImg}
                      resizeMode="cover"
                    />
                    <View style={styles.tripMeta}>
                      <Text style={styles.tripName} numberOfLines={1}>
                        {stay.name}
                      </Text>
                      <Text style={styles.tripSub} numberOfLines={1}>
                        {stay.location}
                      </Text>
                      <Text style={styles.tripPrice}>
                        {formatNairaNight(stay.nightlyRate)}/nt
                      </Text>
                    </View>
                  </Pressable>
                ))}
              </View>
            ) : null}
          </ScrollView>

          <View style={styles.bottomNav}>
            {(
              [
                { id: 'explore', label: 'Stays', icon: Compass },
                { id: 'trips', label: 'Trips', icon: CalendarCheck },
                { id: 'saved', label: 'Saved', icon: Heart },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <Pressable
                  key={item.id}
                  onPress={() => setActiveTab(item.id as StaysTab)}
                  style={styles.navBtn}
                >
                  <Icon size={20} color={active ? '#0D4A3E' : '#A09691'} />
                  <Text style={[styles.navLabel, active && styles.navLabelActive]}>
                    {item.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <BottomSheet
            isOpen={activeStay !== null}
            onClose={() => setActiveStayId(null)}
            title={activeStay?.name ?? ''}
            subtitle={
              activeStay
                ? `${activeStay.location} · ${formatNairaNight(activeStay.nightlyRate)}/night`
                : ''
            }
          >
            {activeStay ? (
              <View style={styles.sheetBody}>
                <View style={styles.countersRow}>
                  <View style={styles.counterBox}>
                    <Text style={styles.counterLabel}>Nights</Text>
                    <View style={styles.counterCtrls}>
                      <Pressable
                        onPress={() => setNights((n) => Math.max(1, n - 1))}
                        style={styles.stepBtn}
                      >
                        <Minus size={12} color="#2C221E" />
                      </Pressable>
                      <Text style={styles.stepVal}>{nights}</Text>
                      <Pressable
                        onPress={() => setNights((n) => Math.min(14, n + 1))}
                        style={styles.stepBtn}
                      >
                        <Plus size={12} color="#2C221E" />
                      </Pressable>
                    </View>
                  </View>

                  <View style={styles.counterBox}>
                    <Text style={styles.counterLabel}>Guests</Text>
                    <View style={styles.counterCtrls}>
                      <Pressable
                        onPress={() => setGuests((g) => Math.max(1, g - 1))}
                        style={styles.stepBtn}
                      >
                        <Minus size={12} color="#2C221E" />
                      </Pressable>
                      <Text style={styles.stepVal}>{guests}</Text>
                      <Pressable
                        onPress={() =>
                          setGuests((g) => Math.min(activeStay.maxGuests, g + 1))
                        }
                        style={styles.stepBtn}
                      >
                        <Plus size={12} color="#2C221E" />
                      </Pressable>
                    </View>
                  </View>
                </View>

                <View>
                  <Text style={styles.addonsTitle}>Concierge Add-ons</Text>
                  <View style={styles.addonsList}>
                    {STAY_ADDONS.map((addon) => {
                      const picked = addonIds.includes(addon.id);
                      return (
                        <Pressable
                          key={addon.id}
                          onPress={() => toggleAddon(addon.id)}
                          style={[
                            styles.addonRow,
                            picked ? styles.addonActive : styles.addonIdle,
                          ]}
                        >
                          <View>
                            <Text style={styles.addonLabel}>{addon.label}</Text>
                            <Text style={styles.addonPrice}>
                              +{formatNairaNight(addon.price)}
                            </Text>
                          </View>
                          {picked ? <Check size={16} color="#0D4A3E" /> : null}
                        </Pressable>
                      );
                    })}
                  </View>
                </View>

                <Button
                  fullWidth
                  onPress={() => reserveStay(activeStay, nights, guests, addonIds)}
                >
                  Reserve ·{' '}
                  {formatNairaNight(activeStay.nightlyRate * nights + addonTotal)}
                </Button>
              </View>
            ) : null}
          </BottomSheet>
        </View>
      </PhoneFrame>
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
  container: {
    flex: 1,
    backgroundColor: '#FDFCFB',
  },
  flexOne: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  eyebrow: {
    fontSize: 10.5,
    fontWeight: '700',
    letterSpacing: 0.8,
    color: '#B85A3A',
  },
  heading: {
    fontSize: 21,
    fontWeight: '700',
    color: '#2C221E',
  },
  countryPill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 99,
    backgroundColor: '#F5EFEA',
  },
  countryText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#2C221E',
  },
  scrollContent: {
    paddingBottom: 16,
  },
  exploreGap: {
    gap: 16,
  },
  vibeRow: {
    paddingHorizontal: 20,
    gap: 8,
  },
  cardsWrap: {
    paddingHorizontal: 20,
    gap: 16,
  },
  stayCard: {
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EFEAE6',
    shadowColor: '#2C221E',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 4,
  },
  stayMedia: {
    height: 178,
    position: 'relative',
  },
  stayImg: {
    width: '100%',
    height: '100%',
  },
  stayScrim: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  heartBtn: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mediaFooter: {
    position: 'absolute',
    left: 14,
    right: 14,
    bottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  vibeTag: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 99,
    backgroundColor: 'rgba(0,0,0,0.48)',
  },
  vibeTagText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  stayBody: {
    padding: 14,
  },
  stayTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  stayTitleWrap: {
    flex: 1,
  },
  stayName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#2C221E',
  },
  locRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  locText: {
    fontSize: 11.5,
    color: '#786D68',
  },
  priceBox: {
    alignItems: 'flex-end',
  },
  priceVal: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0D4A3E',
  },
  perNight: {
    fontSize: 10,
    color: '#786D68',
  },
  staySummary: {
    fontSize: 11.5,
    color: '#6B615C',
    marginTop: 8,
    lineHeight: 17,
  },
  listPad: {
    paddingHorizontal: 20,
    gap: 12,
  },
  subHeading: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2C221E',
  },
  emptyBox: {
    padding: 24,
    borderRadius: 16,
    backgroundColor: '#F7F4F1',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 12,
    color: '#786D68',
  },
  tripCard: {
    padding: 12,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EFEAE6',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  tripImg: {
    width: 60,
    height: 60,
    borderRadius: 12,
  },
  tripMeta: {
    flex: 1,
    minWidth: 0,
  },
  tripName: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#2C221E',
  },
  tripSub: {
    fontSize: 11,
    color: '#786D68',
    marginTop: 1,
  },
  tripPrice: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0D4A3E',
    marginTop: 2,
  },
  cancelText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#DC2626',
    paddingHorizontal: 6,
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#EFEAE6',
  },
  navBtn: {
    alignItems: 'center',
    gap: 2,
    paddingHorizontal: 16,
  },
  navLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#A09691',
  },
  navLabelActive: {
    color: '#0D4A3E',
  },
  sheetBody: {
    gap: 14,
  },
  countersRow: {
    flexDirection: 'row',
    gap: 10,
  },
  counterBox: {
    flex: 1,
    padding: 12,
    borderRadius: 16,
    backgroundColor: '#F8F6F4',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  counterLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2C221E',
  },
  counterCtrls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepBtn: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepVal: {
    fontSize: 13,
    fontWeight: '700',
    color: '#2C221E',
    minWidth: 16,
    textAlign: 'center',
  },
  addonsTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#2C221E',
    marginBottom: 8,
  },
  addonsList: {
    gap: 8,
  },
  addonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
  },
  addonActive: {
    borderColor: '#0D4A3E',
    backgroundColor: '#EFF5F3',
  },
  addonIdle: {
    borderColor: '#EAE6E2',
    backgroundColor: '#FFFFFF',
  },
  addonLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2C221E',
  },
  addonPrice: {
    fontSize: 10.5,
    color: '#786D68',
  },
});
