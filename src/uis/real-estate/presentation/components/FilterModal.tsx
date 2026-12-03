import { RotateCcw, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { bottomSheet, sheetBackdrop } from '@core/presentation/animations/motionPresets';

interface FilterModalProps {
  isOpen: boolean;
  maxMonthlyRent: number | null;
  minBedrooms: number | null;
  onChangeMaxRent: (value: number | null) => void;
  onChangeMinBedrooms: (value: number | null) => void;
  onReset: () => void;
  onClose: () => void;
}

const RENT_LIMITS = [
  { label: 'Any', value: null },
  { label: '≤ ₹12k', value: 12000 },
  { label: '≤ ₹18k', value: 18000 },
  { label: '≤ ₹25k', value: 25000 },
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
  onChangeMaxRent,
  onChangeMinBedrooms,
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
              <h3 className="text-[16px] font-bold text-[#141821]">Filter Properties</h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onReset}
                  className="flex items-center gap-1 text-[11.5px] font-semibold text-[#6D5DD3] hover:text-[#5646C4]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close filters"
                  className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-[#141821]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-[12px] font-bold text-[#141821] mb-2">
                  Monthly Rent Budget
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {RENT_LIMITS.map((option) => {
                    const active = maxMonthlyRent === option.value;
                    return (
                      <button
                        key={option.label}
                        type="button"
                        onClick={() => onChangeMaxRent(option.value)}
                        className={`h-9 rounded-xl text-[11.5px] font-semibold transition-colors ${
                          active
                            ? 'bg-[#141821] text-white'
                            : 'bg-gray-100 text-[#374151] hover:bg-gray-200/70'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-[12px] font-bold text-[#141821] mb-2">Bedrooms</p>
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
                            ? 'bg-[#141821] text-white'
                            : 'bg-gray-100 text-[#374151] hover:bg-gray-200/70'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={onClose}
                className="w-full h-11 rounded-[14px] bg-[#141821] text-white text-[13px] font-semibold mt-2"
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
