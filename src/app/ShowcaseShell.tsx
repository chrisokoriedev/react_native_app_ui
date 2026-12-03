import { useState } from 'react';
import { ChevronDown, Layers } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { UI_REGISTRY, getUiModuleById } from '@uis/registry';
import { springSnappy } from '@core/presentation/animations/motionPresets';

export function ShowcaseShell() {
  const [selectedUiId, setSelectedUiId] = useState<string>(UI_REGISTRY[0].id);
  const [switcherOpen, setSwitcherOpen] = useState(false);

  const activeUi = getUiModuleById(selectedUiId);
  const ActiveComponent = activeUi.Component;

  return (
    <div className="relative min-h-[100dvh] bg-[radial-gradient(circle_at_top,_#EFF1F5_0%,_#E3E5EA_70%,_#DADCE3_100%)] text-[#141821]">
      {/* Unobtrusive Top-Left Repo UI Switcher (visible on tablet/desktop) */}
      <div className="hidden sm:block fixed top-4 left-5 z-30">
        <button
          type="button"
          onClick={() => setSwitcherOpen((prev) => !prev)}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-white/85 backdrop-blur-md shadow-[0_6px_24px_rgba(20,24,33,0.08)] border border-white text-xs font-semibold text-[#141821] hover:bg-white transition-colors"
        >
          <span className="w-5 h-5 rounded-lg bg-[#0D4A3E] text-white flex items-center justify-center">
            <Layers className="w-3 h-3" />
          </span>
          <span>{activeUi.title}</span>
          <span className="px-1.5 py-0.5 rounded-md bg-[#EFF5F3] text-[10px] font-bold text-[#0D4A3E]">
            {UI_REGISTRY.length}
          </span>
          <ChevronDown
            className={`w-3.5 h-3.5 text-[#6B7280] transition-transform ${
              switcherOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        <AnimatePresence>
          {switcherOpen && (
            <motion.div
              initial={{ opacity: 0, y: -6, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.96 }}
              transition={springSnappy}
              className="mt-2 w-64 rounded-2xl bg-white/95 backdrop-blur-md p-2 shadow-[0_18px_40px_rgba(20,24,33,0.14)] border border-white"
            >
              <div className="px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
                Repo UIs ({UI_REGISTRY.length})
              </div>
              {UI_REGISTRY.map((ui, index) => {
                const active = ui.id === activeUi.id;
                return (
                  <button
                    key={ui.id}
                    type="button"
                    onClick={() => {
                      setSelectedUiId(ui.id);
                      setSwitcherOpen(false);
                    }}
                    className={`w-full text-left px-2.5 py-2 rounded-xl transition-colors ${
                      active
                        ? 'bg-[#141821] text-white'
                        : 'hover:bg-gray-100 text-[#141821]'
                    }`}
                  >
                    <div className="text-xs font-bold">
                      {String(index + 1).padStart(2, '0')} · {ui.title}
                    </div>
                    <div
                      className={`text-[10.5px] mt-0.5 ${
                        active ? 'text-white/75' : 'text-[#6B7280]'
                      }`}
                    >
                      {ui.subtitle}
                    </div>
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Active UI */}
      <ActiveComponent />
    </div>
  );
}
