import {
  CalendarCheck2,
  Compass,
  Heart,
  Home,
  LogOut,
  Mail,
  PlayCircle,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { BookingConfirmation } from '../../domain/entities/BookingRequest';
import type { UserProfile } from '../../domain/entities/UserSession';
import type { NavTab } from '../../application/hooks/useRealEstateApp';
import { sheetBackdrop } from '@core/presentation/animations/motionPresets';

interface AppDrawerProps {
  isOpen: boolean;
  userSession: UserProfile | null;
  activeTab: NavTab;
  favoritesCount: number;
  bookings: readonly BookingConfirmation[];
  onSelectTab: (tab: NavTab) => void;
  onReplayIntro: () => void;
  onLogout: () => void;
  onClose: () => void;
}

export function AppDrawer({
  isOpen,
  userSession,
  activeTab,
  favoritesCount,
  bookings,
  onSelectTab,
  onReplayIntro,
  onLogout,
  onClose,
}: AppDrawerProps) {
  const navItems: { id: NavTab; label: string; icon: typeof Home; badge?: number }[] = [
    { id: 'home', label: 'Discover Homes', icon: Home },
    { id: 'explore', label: 'Explore Neighborhoods', icon: Compass },
    { id: 'favorite', label: 'Saved Properties', icon: Heart, badge: favoritesCount },
    { id: 'messages', label: 'Agent Messages', icon: Mail },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={sheetBackdrop}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
          className="absolute inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex"
        >
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="w-[272px] h-full bg-white p-5 flex flex-col justify-between shadow-2xl overflow-y-auto no-scrollbar"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img
                    src={userSession?.avatarUrl ?? '/images/avatar-user.jpg'}
                    alt={userSession?.fullName ?? 'Explorer'}
                    className="w-10 h-10 rounded-full object-cover ring-2 ring-[#E8F3F0] shrink-0"
                  />
                  <div className="min-w-0">
                    <h3 className="text-[13.5px] font-bold text-[#0F1F1C] truncate">
                      {userSession?.fullName ?? 'Guest Explorer'}
                    </h3>
                    <p className="text-[10.5px] text-[#5E6D68] truncate">
                      {userSession?.preferredCity === 'All'
                        ? 'Nigeria'
                        : `${userSession?.preferredCity ?? 'Lagos'}, Nigeria`}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close drawer"
                  className="w-8 h-8 rounded-full bg-[#F3F6F5] flex items-center justify-center text-[#0F1F1C] shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-1">
                {navItems.map(({ id, label, icon: Icon, badge }) => {
                  const active = activeTab === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        onSelectTab(id);
                        onClose();
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-[12.5px] font-semibold transition-colors ${
                        active
                          ? 'bg-[#0D4A3E] text-white'
                          : 'text-[#2F3E3A] hover:bg-[#F3F6F5]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4" />
                        {label}
                      </span>
                      {badge !== undefined && badge > 0 && (
                        <span
                          className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                            active ? 'bg-white text-[#0D4A3E]' : 'bg-[#E09F3E] text-white'
                          }`}
                        >
                          {badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Scheduled Inspections List */}
              <div className="mt-5 pt-4 border-t border-[#EDF2F0]">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#0F1F1C] mb-2">
                  <CalendarCheck2 className="w-3.5 h-3.5 text-[#0D4A3E]" />
                  <span>Scheduled Tours ({bookings.length})</span>
                </div>
                {bookings.length === 0 ? (
                  <p className="text-[11px] text-[#5E6D68]">
                    No tours booked yet. Open any verified home to schedule one.
                  </p>
                ) : (
                  <div className="space-y-1.5">
                    {bookings.slice(0, 3).map((b) => (
                      <div
                        key={b.confirmationId}
                        className="p-2 rounded-xl bg-[#F8FAF9] border border-[#E6ECEA]"
                      >
                        <div className="text-[11px] font-bold text-[#0F1F1C] truncate">
                          {b.propertyTitle}
                        </div>
                        <div className="text-[10px] text-[#5E6D68]">
                          {b.moveInDate} · {b.timeSlot}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-[#EDF2F0] space-y-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onReplayIntro();
                }}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-[12px] font-semibold text-[#0D4A3E] bg-[#E8F3F0] hover:bg-[#D7EAE4] transition-colors"
              >
                <PlayCircle className="w-4 h-4" />
                Replay Onboarding Intro
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onLogout();
                }}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-[12px] font-semibold text-[#5E6D68] hover:bg-[#F3F6F5] transition-colors"
              >
                <LogOut className="w-4 h-4" />
                {userSession?.isGuest ? 'Sign In / Create Account' : 'Sign Out'}
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
