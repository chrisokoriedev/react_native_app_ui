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
} from 'lucide-react';
import { motion } from 'framer-motion';
import { PhoneFrame } from '@core/presentation/components/PhoneFrame';
import { BottomSheet, Button, Chip } from '@core/presentation/ui-kit';
import {
  STAY_ADDONS,
  formatNairaNight,
  type StayVibe,
} from '../domain/entities/Stay';
import { useStaysApp, type StaysTab } from '../application/useStaysApp';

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
    <div className="relative w-full min-h-[100dvh] flex flex-col items-center justify-center sm:py-5">
      <PhoneFrame elevated size="app">
        <div className="relative flex flex-col h-full bg-[#FDFCFB]">
          {/* Header */}
          <div className="px-5 pt-4 pb-3 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B85A3A]">
                Zuri Stays
              </p>
              <h1 className="text-[21px] font-bold text-[#2C221E] tracking-tight">
                Curated Getaways
              </h1>
            </div>
            <div className="px-2.5 py-1 rounded-full bg-[#F5EFEA] text-[11px] font-semibold text-[#2C221E]">
              Nigeria
            </div>
          </div>

          <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar pb-4">
            {activeTab === 'explore' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 px-5 overflow-x-auto no-scrollbar">
                  {VIBES.map((vibe) => (
                    <Chip
                      key={vibe}
                      active={selectedVibe === vibe}
                      layoutId="stays-vibe-chip"
                      onClick={() => setSelectedVibe(vibe)}
                    >
                      {vibe}
                    </Chip>
                  ))}
                </div>

                <div className="px-5 space-y-4">
                  {visibleStays.map((stay) => (
                    <motion.article
                      key={stay.id}
                      whileTap={{ scale: 0.985 }}
                      onClick={() => {
                        setNights(2);
                        setGuests(Math.min(2, stay.maxGuests));
                        setAddonIds([]);
                        setActiveStayId(stay.id);
                      }}
                      className="rounded-[24px] overflow-hidden bg-white border border-[#EFEAE6] shadow-[0_8px_24px_rgba(44,34,30,0.06)] cursor-pointer"
                    >
                      <div className="relative h-[178px]">
                        <img
                          src={stay.imageUrl}
                          alt={stay.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(stay.id);
                          }}
                          aria-label="Toggle favorite stay"
                          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow"
                        >
                          <Heart
                            className={`w-4 h-4 ${
                              stay.isFavorite
                                ? 'fill-[#B85A3A] text-[#B85A3A]'
                                : 'text-[#2C221E]'
                            }`}
                          />
                        </button>
                        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-white">
                          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-black/45 backdrop-blur-sm">
                            {stay.vibe}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11.5px] font-bold">
                            <Star className="w-3.5 h-3.5 fill-[#FACC15] text-[#FACC15]" />
                            {stay.rating.toFixed(1)}
                          </span>
                        </div>
                      </div>

                      <div className="p-3.5">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="text-[15px] font-bold text-[#2C221E]">
                              {stay.name}
                            </h3>
                            <div className="flex items-center gap-1 text-[11.5px] text-[#786D68] mt-0.5">
                              <MapPin className="w-3 h-3 shrink-0" />
                              <span>{stay.location}</span>
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                            <span className="text-[14px] font-bold text-[#0D4A3E]">
                              {formatNairaNight(stay.nightlyRate)}
                            </span>
                            <span className="block text-[10px] text-[#786D68]">per night</span>
                          </div>
                        </div>
                        <p className="text-[11.5px] text-[#6B615C] mt-2 line-clamp-2 leading-relaxed">
                          {stay.summary}
                        </p>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'trips' && (
              <div className="px-5 space-y-3">
                <h2 className="text-[18px] font-bold text-[#2C221E]">
                  Upcoming Trips ({bookings.length})
                </h2>
                {bookings.length === 0 ? (
                  <div className="p-6 rounded-2xl bg-[#F7F4F1] text-center text-[12px] text-[#786D68]">
                    No upcoming stays reserved yet.
                  </div>
                ) : (
                  bookings.map((trip) => (
                    <div
                      key={trip.id}
                      className="p-3 rounded-2xl bg-white border border-[#EFEAE6] flex items-center gap-3"
                    >
                      <img
                        src={trip.imageUrl}
                        alt={trip.stayName}
                        className="w-16 h-16 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-[13.5px] font-bold text-[#2C221E] truncate">
                          {trip.stayName}
                        </h4>
                        <p className="text-[11px] text-[#786D68] truncate">
                          {trip.checkInLabel}
                        </p>
                        <p className="text-[12px] font-bold text-[#0D4A3E] mt-0.5">
                          {formatNairaNight(trip.totalAmount)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => cancelBooking(trip.id)}
                        className="text-[11px] font-semibold text-[#DC2626] px-2 py-1"
                      >
                        Cancel
                      </button>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'saved' && (
              <div className="px-5 space-y-3">
                <h2 className="text-[18px] font-bold text-[#2C221E]">
                  Saved Stays ({favoriteStays.length})
                </h2>
                {favoriteStays.map((stay) => (
                  <div
                    key={stay.id}
                    onClick={() => setActiveStayId(stay.id)}
                    className="p-3 rounded-2xl bg-white border border-[#EFEAE6] flex items-center gap-3 cursor-pointer"
                  >
                    <img
                      src={stay.imageUrl}
                      alt={stay.name}
                      className="w-14 h-14 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[13.5px] font-bold text-[#2C221E] truncate">
                        {stay.name}
                      </h4>
                      <p className="text-[11px] text-[#786D68] truncate">
                        {stay.location}
                      </p>
                      <span className="text-[12px] font-bold text-[#0D4A3E]">
                        {formatNairaNight(stay.nightlyRate)}/nt
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Bottom Nav */}
          <nav className="flex items-center justify-around px-4 py-2.5 bg-white border-t border-[#EFEAE6]">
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
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id as StaysTab)}
                  className={`flex flex-col items-center gap-0.5 px-4 py-1 text-[11px] font-semibold ${
                    active ? 'text-[#0D4A3E]' : 'text-[#A09691]'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Interactive Booking & Concierge Sheet */}
          <BottomSheet
            isOpen={activeStay !== null}
            onClose={() => setActiveStayId(null)}
            title={activeStay?.name ?? ''}
            subtitle={activeStay ? `${activeStay.location} · ${formatNairaNight(activeStay.nightlyRate)}/night` : ''}
          >
            {activeStay && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-2xl bg-[#F8F6F4] flex items-center justify-between">
                    <span className="text-[12px] font-semibold text-[#2C221E]">Nights</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setNights((n) => Math.max(1, n - 1))}
                        className="w-6 h-6 rounded-full bg-white flex items-center justify-center shadow-xs"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-[13px] font-bold w-4 text-center">{nights}</span>
                      <button
                        type="button"
                        onClick={() => setNights((n) => Math.min(14, n + 1))}
                        className="w-6 h-6 rounded-full bg-white flex items-center justify-center shadow-xs"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  <div className="p-3 rounded-2xl bg-[#F8F6F4] flex items-center justify-between">
                    <span className="text-[12px] font-semibold text-[#2C221E]">Guests</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setGuests((g) => Math.max(1, g - 1))}
                        className="w-6 h-6 rounded-full bg-white flex items-center justify-center shadow-xs"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-[13px] font-bold w-4 text-center">{guests}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setGuests((g) => Math.min(activeStay.maxGuests, g + 1))
                        }
                        className="w-6 h-6 rounded-full bg-white flex items-center justify-center shadow-xs"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-[12px] font-bold text-[#2C221E] mb-2">
                    Concierge Add-ons
                  </p>
                  <div className="space-y-1.5">
                    {STAY_ADDONS.map((addon) => {
                      const picked = addonIds.includes(addon.id);
                      return (
                        <button
                          key={addon.id}
                          type="button"
                          onClick={() => toggleAddon(addon.id)}
                          className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl border text-left transition-colors ${
                            picked
                              ? 'border-[#0D4A3E] bg-[#EFF5F3]'
                              : 'border-[#EAE6E2] bg-white'
                          }`}
                        >
                          <div>
                            <div className="text-[12px] font-semibold text-[#2C221E]">
                              {addon.label}
                            </div>
                            <div className="text-[10.5px] text-[#786D68]">
                              +{formatNairaNight(addon.price)}
                            </div>
                          </div>
                          {picked && <Check className="w-4 h-4 text-[#0D4A3E]" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <Button
                  fullWidth
                  onClick={() => reserveStay(activeStay, nights, guests, addonIds)}
                >
                  Reserve · {formatNairaNight(activeStay.nightlyRate * nights + addonTotal)}
                </Button>
              </div>
            )}
          </BottomSheet>
        </div>
      </PhoneFrame>
    </div>
  );
}
