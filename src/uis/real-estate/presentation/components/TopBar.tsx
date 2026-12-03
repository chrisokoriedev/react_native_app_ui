import { useState } from 'react';
import { Bell, ChevronDown, MapPin } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { springSnappy } from '@core/presentation/animations/motionPresets';
import {
  NIGERIAN_CITIES,
  type NigerianCity,
} from '../../domain/value-objects/PropertyCategory';

interface TopBarProps {
  selectedCity: NigerianCity;
  onSelectCity: (city: NigerianCity) => void;
  onMenuClick?: () => void;
}

export function TopBar({ selectedCity, onSelectCity, onMenuClick }: TopBarProps) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [cityMenuOpen, setCityMenuOpen] = useState(false);

  return (
    <div className="relative flex items-center justify-between px-5 pt-4 pb-2">
      {/* Left: Drawer Trigger + City Pill */}
      <div className="flex items-center gap-2.5">
        <motion.button
          type="button"
          whileTap={{ scale: 0.9 }}
          onClick={onMenuClick}
          aria-label="Open menu"
          className="group flex flex-col justify-center gap-[5px] w-8 h-8 rounded-lg hover:bg-[#F3F6F5] transition-colors p-1.5"
        >
          <span className="w-5 h-[2px] rounded-full bg-[#0F1F1C] transition-all duration-200 group-hover:w-4" />
          <span className="w-3.5 h-[2px] rounded-full bg-[#0F1F1C] transition-all duration-200 group-hover:w-5" />
        </motion.button>

        <button
          type="button"
          onClick={() => setCityMenuOpen((prev) => !prev)}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EFF5F3] text-[#0D4A3E] text-[11px] font-bold hover:bg-[#E2EFEA] transition-colors"
        >
          <MapPin className="w-3 h-3" />
          <span>{selectedCity === 'All' ? 'All Nigeria' : selectedCity}</span>
          <ChevronDown className="w-3 h-3" />
        </button>
      </div>

      {/* Right: Bell + Avatar */}
      <div className="flex items-center gap-2.5">
        <motion.button
          type="button"
          whileTap={{ scale: 0.9 }}
          onClick={() => setNotifOpen((prev) => !prev)}
          aria-label="Notifications"
          className="relative w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#F3F6F5] transition-colors"
        >
          <Bell className="w-[19px] h-[19px] text-[#0F1F1C] stroke-[1.8]" />
          <motion.span
            animate={{ scale: [1, 1.25, 1] }}
            transition={{ repeat: Infinity, duration: 2.4, ease: 'easeInOut' }}
            className="absolute top-1.5 right-2 w-2 h-2 rounded-full bg-[#E09F3E] ring-2 ring-white"
          />
        </motion.button>

        <motion.button
          type="button"
          whileTap={{ scale: 0.95 }}
          onClick={onMenuClick}
          className="w-9 h-9 rounded-full overflow-hidden ring-2 ring-[#E8F3F0] shadow-sm"
        >
          <img
            src="/images/avatar-user.jpg"
            alt="User profile"
            className="w-full h-full object-cover"
          />
        </motion.button>
      </div>

      {/* City Selector Popover */}
      <AnimatePresence>
        {cityMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.95 }}
            transition={springSnappy}
            className="absolute left-5 top-14 z-30 w-40 rounded-2xl bg-white p-1.5 shadow-[0_14px_34px_rgba(13,74,62,0.16)] border border-[#E6ECEA]"
          >
            {NIGERIAN_CITIES.map((city) => {
              const active = selectedCity === city;
              return (
                <button
                  key={city}
                  type="button"
                  onClick={() => {
                    onSelectCity(city);
                    setCityMenuOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-xl text-[11.5px] font-semibold transition-colors ${
                    active
                      ? 'bg-[#0D4A3E] text-white'
                      : 'text-[#2F3E3A] hover:bg-[#F3F6F5]'
                  }`}
                >
                  {city === 'All' ? 'All Nigeria' : city}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Notification Popover */}
      <AnimatePresence>
        {notifOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.95 }}
            transition={springSnappy}
            className="absolute right-5 top-14 z-30 w-64 rounded-2xl bg-white p-3.5 shadow-[0_14px_34px_rgba(13,74,62,0.16)] border border-[#E6ECEA]"
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-bold text-[#0F1F1C]">Verified Alert</span>
              <button
                type="button"
                onClick={() => setNotifOpen(false)}
                className="text-[11px] font-bold text-[#0D4A3E]"
              >
                Dismiss
              </button>
            </div>
            <p className="text-[11px] leading-relaxed text-[#5E6D68]">
              Parkview Terraces in Ikoyi now supports flexible ₦450,000/Mo rent with 24/7 solar backup included.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
