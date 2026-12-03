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
    { id: 'home', label: 'Discover', icon: Home },
    { id: 'explore', label: 'Explore', icon: Compass },
    { id: 'favorite', label: 'Saved Homes', icon: Heart, badge: favoritesCount },
    { id: 'messages', label: 'Messages', icon: Mail },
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
            className="w-[270px] h-full bg-white p-5 flex flex-col justify-between shadow-2xl overflow-y-auto no-scrollbar"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img
                    src={userSession?.avatarUrl ?? '/images/avatar-user.jpg'}
                    alt={userSession?.fullName ?? 'Guest'}
                    className="w-10 h-10 rounded-full object-cover ring-1 ring-black/10 shrink-0"
                  />
                  <div className="min-w-0">
                    <h3 className="text-[13.5px] font-bold text-[#111827] truncate">
                      {userSession?.fullName ?? 'Guest'}
                    </h3>
                    <p className="text-[10.5px] text-[#6B7280] truncate">
                      {userSession?.email ?? 'guest@haven.ng'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close drawer"
                  className="w-8 h-8 rounded-full bg-[#F4F6F5] flex items-center justify-center text-[#111827] shrink-0"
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
                          : 'text-[#374151] hover:bg-[#F4F6F5]'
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

              {/* Scheduled Tours */}
              <div className="mt-5 pt-4 border-t border-gray-100">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#111827] mb-2">
                  <CalendarCheck2 className="w-3.5 h-3.5 text-[#0D4A3E]" />
                  <span>Scheduled Viewings ({bookings.length})</span>
                </div>
                {bookings.length === 0 ? (
                  <p className="text-[11px] text-[#6B7280]">
                    No viewings booked yet.
                  </p>
                ) : (
                  <div className="space-y-1.5">
                    {bookings.slice(0, 3).map((b) => (
                      <div
                        key={b.confirmationId}
                        className="p-2 rounded-xl bg-[#F9FAFB] border border-gray-100"
                      >
                        <div className="text-[11px] font-bold text-[#111827] truncate">
                          {b.propertyTitle}
                        </div>
                        <div className="text-[10px] text-[#6B7280]">
                          {b.moveInDate} · {b.timeSlot}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-gray-100 space-y-1.5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onReplayIntro();
                }}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-[12px] font-semibold text-[#0D4A3E] hover:bg-[#EFF5F3] transition-colors"
              >
                <PlayCircle className="w-4 h-4" />
                Replay Intro
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onLogout();
                }}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-[12px] font-semibold text-[#6B7280] hover:bg-gray-100 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                {userSession?.isGuest ? 'Sign in' : 'Sign out'}
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
