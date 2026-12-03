import { useCallback, useMemo, useState } from 'react';
import {
  STAY_ADDONS,
  type BoutiqueStay,
  type StayBooking,
  type StayVibe,
} from '../domain/entities/Stay';
import { INITIAL_STAYS, INITIAL_STAY_BOOKINGS } from '../infrastructure/staysData';

export type StaysTab = 'explore' | 'trips' | 'saved';

export function useStaysApp() {
  const [stays, setStays] = useState<readonly BoutiqueStay[]>(INITIAL_STAYS);
  const [bookings, setBookings] = useState<readonly StayBooking[]>(INITIAL_STAY_BOOKINGS);
  const [selectedVibe, setSelectedVibe] = useState<StayVibe>('All');
  const [activeTab, setActiveTab] = useState<StaysTab>('explore');
  const [activeStayId, setActiveStayId] = useState<string | null>(null);

  const visibleStays = useMemo(
    () =>
      selectedVibe === 'All'
        ? stays
        : stays.filter((stay) => stay.vibe === selectedVibe),
    [stays, selectedVibe],
  );

  const favoriteStays = useMemo(
    () => stays.filter((stay) => stay.isFavorite),
    [stays],
  );

  const activeStay = useMemo(
    () => stays.find((s) => s.id === activeStayId) ?? null,
    [stays, activeStayId],
  );

  const toggleFavorite = useCallback((id: string) => {
    setStays((prev) =>
      prev.map((s) => (s.id === id ? { ...s, isFavorite: !s.isFavorite } : s)),
    );
  }, []);

  const reserveStay = useCallback(
    (stay: BoutiqueStay, nights: number, guests: number, addonIds: string[]) => {
      const selectedAddons = STAY_ADDONS.filter((a) => addonIds.includes(a.id));
      const addonsCost = selectedAddons.reduce((sum, a) => sum + a.price, 0);
      const totalAmount = stay.nightlyRate * nights + addonsCost;

      const newBooking: StayBooking = {
        id: `trip-${Date.now()}`,
        stayId: stay.id,
        stayName: stay.name,
        location: stay.location,
        imageUrl: stay.imageUrl,
        nights,
        guests,
        addons: selectedAddons.map((a) => a.label),
        totalAmount,
        checkInLabel: `${nights} night${nights > 1 ? 's' : ''} · ${guests} guest${guests > 1 ? 's' : ''}`,
      };

      setBookings((prev) => [newBooking, ...prev]);
      setActiveStayId(null);
      setActiveTab('trips');
    },
    [],
  );

  const cancelBooking = useCallback((bookingId: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== bookingId));
  }, []);

  return {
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
  };
}
