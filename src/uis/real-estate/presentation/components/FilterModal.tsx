import { RotateCcw, ShieldCheck, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { bottomSheet, sheetBackdrop } from '@core/presentation/animations/motionPresets';

interface FilterModalProps {
  isOpen: boolean;
  maxMonthlyRent: number | null;
  minBedrooms: number | null;
  verifiedOnly: boolean;
  onChangeMaxRent: (value: number | null) => void;
  onChangeMinBedrooms: (value: number | null) => void;
  onChangeVerifiedOnly: (value: boolean) => void;
  onReset: () => void;
  onClose: () => void;
}

const RENT_LIMITS = [
  { label: 'Any', value: null },
  { label: '≤ ₦350k', value: 350000 },
  { label: '≤ ₦500k', value: 500000 },
  { label: '≤ ₦650k', value: 650000 },
];

const BEDROOM_OPTIONS = [
  { label: 'Any', value: null },
  { label: '2+', value: 2 },
  { label: '3+', value: 3 },
  { label: '4+', value: 4 },
];

export function FilterModal({
  isOpen,
  maxMonthlyRent,
  minBedrooms,
  verifiedOnly,
  onChangeMaxRent,
  onChangeMinBedrooms,
  onChangeVerifiedOnly,
  onReset,
  onClose,
}: FilterModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={sheetBackdrop}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
          className="absolute inset-0 z-40 bg-black/40 backdrop-blur-[2px] flex items-end"
        >
          <motion.div
            variants={bottomSheet}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            className="w-full rounded-t-[28px] bg-white px-5 pt-4 pb-6 shadow-2xl"
          >
            <div className="w-10 h-1 rounded-full bg-gray-200 mx-auto mb-3" />

            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[16px] font-bold text-[#0F1F1C]">Filter Properties</h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onReset}
                  className="flex items-center gap-1 text-[11.5px] font-bold text-[#0D4A3E] hover:text-[#0A3B31]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close filters"
                  className="w-8 h-8 rounded-full bg-[#F3F6F5] flex items-center justify-center text-[#0F1F1C]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-[12px] font-bold text-[#0F1F1C] mb-2">
                  Monthly Rent Budget (₦)
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {RENT_LIMITS.map((option) => {
                    const active = maxMonthlyRent === option.value;
                    return (
                      <button
                        key={option.label}
                        type="button"
                        onClick={() => onChangeMaxRent(option.value)}
                        className={`h-9 rounded-xl text-[11px] font-semibold transition-colors ${
                          active
                            ? 'bg-[#0D4A3E] text-white'
                            : 'bg-[#F3F6F5] text-[#2F3E3A] hover:bg-[#E7EEEC]'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-[12px] font-bold text-[#0F1F1C] mb-2">Bedrooms</p>
                <div className="grid grid-cols-4 gap-2">
                  {BEDROOM_OPTIONS.map((option) => {
                    const active = minBedrooms === option.value;
                    return (
                      <button
                        key={option.label}
                        type="button"
                        onClick={() => onChangeMinBedrooms(option.value)}
                        className={`h-9 rounded-xl text-[11.5px] font-semibold transition-colors ${
                          active
                            ? 'bg-[#0D4A3E] text-white'
                            : 'bg-[#F3F6F5] text-[#2F3E3A] hover:bg-[#E7EEEC]'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onChangeVerifiedOnly(!verifiedOnly)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border transition-colors ${
                  verifiedOnly
                    ? 'border-[#0D4A3E] bg-[#E8F3F0] text-[#0D4A3E]'
                    : 'border-[#E6ECEA] bg-[#F8FAF9] text-[#2F3E3A]'
                }`}
              >
                <span className="flex items-center gap-2 text-[12px] font-bold">
                  <ShieldCheck className="w-4 h-4" />
                  Physically Verified Inspections Only
                </span>
                <span
                  className={`w-9 h-5 rounded-full p-0.5 transition-colors flex items-center ${
                    verifiedOnly ? 'bg-[#0D4A3E] justify-end' : 'bg-[#CBD5E1] justify-start'
                  }`}
                >
                  <span className="w-4 h-4 rounded-full bg-white shadow" />
                </span>
              </button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={onClose}
                className="w-full h-11 rounded-[14px] bg-[#0D4A3E] text-white text-[13px] font-semibold mt-1 shadow-[0_8px_20px_rgba(13,74,62,0.22)]"
              >
                Apply Filters
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
