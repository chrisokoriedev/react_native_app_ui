import { Compass, Heart, Home, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import type { NavTab } from '../../application/hooks/useRealEstateApp';
import { springSnappy } from '@core/presentation/animations/motionPresets';

interface BottomNavDockProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  favoritesCount?: number;
  unreadMessages?: number;
  layoutScope?: string;
}

const NAV_ITEMS: { id: NavTab; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'explore', label: 'Explore', icon: Compass },
  { id: 'favorite', label: 'Favorite', icon: Heart },
  { id: 'messages', label: 'Messages', icon: Mail },
];

export function BottomNavDock({
  activeTab,
  onSelectTab,
  favoritesCount = 0,
  unreadMessages = 0,
  layoutScope = 'main',
}: BottomNavDockProps) {
  return (
    <div className="px-4 pb-2 pt-1 bg-white">
      <nav
        aria-label="Primary navigation"
        className="flex items-center justify-between px-3 py-2.5 rounded-[24px] bg-[#0D4A3E] shadow-[0_12px_28px_rgba(13,74,62,0.28)]"
      >
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = activeTab === id;
          return (
            <motion.button
              key={id}
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => onSelectTab(id)}
              className="relative flex-1 flex flex-col items-center justify-center gap-1 py-1 rounded-xl"
            >
              {isActive && (
                <motion.span
                  layoutId={`dock-pill-${layoutScope}`}
                  transition={springSnappy}
                  className="absolute inset-x-2 inset-y-0 rounded-xl bg-white/12"
                />
              )}
              <div className="relative z-10">
                <Icon
                  className={`w-[18px] h-[18px] transition-all duration-200 ${
                    isActive
                      ? id === 'home'
                        ? 'text-white fill-white'
                        : 'text-white scale-110'
                      : 'text-[#A8C6BF]'
                  }`}
                />
                {id === 'favorite' && favoritesCount > 0 && (
                  <span className="absolute -top-1 -right-1.5 min-w-[14px] h-[14px] px-1 rounded-full bg-[#E09F3E] text-[9px] font-bold text-white flex items-center justify-center">
                    {favoritesCount}
                  </span>
                )}
                {id === 'messages' && unreadMessages > 0 && (
                  <span className="absolute -top-1 -right-1.5 min-w-[14px] h-[14px] px-1 rounded-full bg-[#E09F3E] text-[9px] font-bold text-white flex items-center justify-center">
                    {unreadMessages}
                  </span>
                )}
              </div>
              <span
                className={`relative z-10 text-[10px] font-medium transition-colors ${
                  isActive ? 'text-white font-semibold' : 'text-[#A8C6BF]'
                }`}
              >
                {label}
              </span>
            </motion.button>
          );
        })}
      </nav>
    </div>
  );
}
