import { useState } from 'react';
import { Bell } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { springSnappy } from '@core/presentation/animations/motionPresets';

interface TopBarProps {
  onMenuClick?: () => void;
}

export function TopBar({ onMenuClick }: TopBarProps) {
  const [notifOpen, setNotifOpen] = useState(false);

  return (
    <div className="relative flex items-center justify-between px-5 pt-4 pb-2">
      {/* Minimalist Two-Line Drawer Trigger */}
      <motion.button
        type="button"
        whileTap={{ scale: 0.9 }}
        onClick={onMenuClick}
        aria-label="Open menu"
        className="group flex flex-col justify-center gap-[5px] w-8 h-8 rounded-lg hover:bg-gray-100/80 transition-colors p-1.5"
      >
        <span className="w-5 h-[2px] rounded-full bg-[#141821] transition-all duration-200 group-hover:w-4" />
        <span className="w-3.5 h-[2px] rounded-full bg-[#141821] transition-all duration-200 group-hover:w-5" />
      </motion.button>

      {/* Bell + Avatar */}
      <div className="flex items-center gap-3">
        <motion.button
          type="button"
          whileTap={{ scale: 0.9 }}
          onClick={() => setNotifOpen((prev) => !prev)}
          aria-label="Notifications"
          className="relative w-9 h-9 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
        >
          <Bell className="w-[20px] h-[20px] text-[#141821] stroke-[1.8]" />
          <motion.span
            animate={{ scale: [1, 1.25, 1] }}
            transition={{ repeat: Infinity, duration: 2.4, ease: 'easeInOut' }}
            className="absolute top-1.5 right-2 w-2 h-2 rounded-full bg-[#EF4444] ring-2 ring-white"
          />
        </motion.button>

        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-9 h-9 rounded-full overflow-hidden ring-2 ring-white shadow-sm cursor-pointer"
        >
          <img
            src="/images/avatar-user.jpg"
            alt="User profile"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </div>

      {/* Animated Notification Popover */}
      <AnimatePresence>
        {notifOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.95 }}
            transition={springSnappy}
            className="absolute right-5 top-14 z-30 w-60 rounded-2xl bg-white p-3.5 shadow-[0_14px_34px_rgba(20,24,33,0.14)] border border-gray-100"
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-bold text-[#141821]">New Listings</span>
              <button
                type="button"
                onClick={() => setNotifOpen(false)}
                className="text-[11px] font-medium text-[#6D5DD3]"
              >
                Dismiss
              </button>
            </div>
            <p className="text-[11px] leading-relaxed text-[#525866]">
              Classical House in Chandigarh just dropped to ₹18,000/Month. Schedule a tour with Aman Dhingra!
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
