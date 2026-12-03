import { Compass, Heart, Home, Layers, Mail, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { NavTab } from '../../application/hooks/useRealEstateApp';
import { sheetBackdrop } from '@core/presentation/animations/motionPresets';

interface AppDrawerProps {
  isOpen: boolean;
  activeTab: NavTab;
  favoritesCount: number;
  onSelectTab: (tab: NavTab) => void;
  onClose: () => void;
}

export function AppDrawer({
  isOpen,
  activeTab,
  favoritesCount,
  onSelectTab,
  onClose,
}: AppDrawerProps) {
  const navItems: { id: NavTab; label: string; icon: typeof Home; badge?: number }[] = [
    { id: 'home', label: 'Discover Homes', icon: Home },
    { id: 'explore', label: 'Explore Map & Feed', icon: Compass },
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
            className="w-[260px] h-full bg-white p-5 flex flex-col justify-between shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2.5">
                  <img
                    src="/images/avatar-user.jpg"
                    alt="Aarav Mehta"
                    className="w-10 h-10 rounded-full object-cover ring-2 ring-gray-100"
                  />
                  <div>
                    <h3 className="text-[13.5px] font-bold text-[#141821]">Aarav Mehta</h3>
                    <p className="text-[10.5px] text-[#6B7280]">Chandigarh, India</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close drawer"
                  className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-[#141821]"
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
                          ? 'bg-[#141821] text-white'
                          : 'text-[#374151] hover:bg-gray-100'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4" />
                        {label}
                      </span>
                      {badge !== undefined && badge > 0 && (
                        <span
                          className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                            active ? 'bg-white text-[#141821]' : 'bg-[#EF4444] text-white'
                          }`}
                        >
                          {badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-[#F7F8FA] border border-gray-100">
              <div className="flex items-center gap-2 text-[11px] font-bold text-[#141821]">
                <Layers className="w-3.5 h-3.5 text-[#6D5DD3]" />
                <span>Clean Architecture</span>
              </div>
              <p className="text-[10px] text-[#6B7280] mt-1 leading-relaxed">
                Domain, Application, Infrastructure &amp; Presentation layers cleanly separated.
              </p>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
