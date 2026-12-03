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
      {/* Clean Two-Line Menu Button */}
      <motion.button
        type="button"
        whileTap={{ scale: 0.9 }}
        onClick={onMenuClick}
        aria-label="Open menu"
        className="group flex flex-col justify-center gap-[5px] w-8 h-8 rounded-lg hover:bg-[#F3F6F5] transition-colors p-1.5"
      >
        <span className="w-5 h-[2px] rounded-full bg-[#111827] transition-all duration-200 group-hover:w-4" />
        <span className="w-3.5 h-[2px] rounded-full bg-[#111827] transition-all duration-200 group-hover:w-5" />
      </motion.button>

      {/* Bell + Avatar */}
      <div className="flex items-center gap-3">
        <motion.button
          type="button"
          whileTap={{ scale: 0.9 }}
          onClick={() => setNotifOpen((prev) => !prev)}
          aria-label="Notifications"
          className="relative w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#F3F6F5] transition-colors"
        >
          <Bell className="w-[19px] h-[19px] text-[#111827] stroke-[1.8]" />
          <span className="absolute top-1.5 right-2 w-2 h-2 rounded-full bg-[#EF4444] ring-2 ring-white" />
        </motion.button>

        <motion.button
          type="button"
          whileTap={{ scale: 0.95 }}
          onClick={onMenuClick}
          className="w-9 h-9 rounded-full overflow-hidden ring-1 ring-black/10"
        >
          <img
            src="/images/avatar-user.jpg"
            alt="User profile"
            className="w-full h-full object-cover"
          />
        </motion.button>
      </div>

      {/* Minimal Notification Popover */}
      <AnimatePresence>
        {notifOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.95 }}
            transition={springSnappy}
            className="absolute right-5 top-14 z-30 w-60 rounded-2xl bg-white p-3.5 shadow-[0_12px_32px_rgba(0,0,0,0.12)] border border-gray-100"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-bold text-[#111827]">New Listing</span>
              <button
                type="button"
                onClick={() => setNotifOpen(false)}
                className="text-[11px] font-semibold text-[#0D4A3E]"
              >
                Dismiss
              </button>
            </div>
            <p className="text-[11px] leading-relaxed text-[#6B7280]">
              Parkview Villa in Ikoyi is open for viewing this week at ₦450,000/Mo.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
