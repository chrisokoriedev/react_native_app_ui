import type { ReactNode } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { bottomSheet, sheetBackdrop } from '../animations/motionPresets';

interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  headerAction?: ReactNode;
  maxHeightClass?: string;
  children: ReactNode;
}

export function BottomSheet({
  isOpen,
  onClose,
  title,
  subtitle,
  headerAction,
  maxHeightClass = 'max-h-[85%]',
  children,
}: BottomSheetProps) {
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
            className={`w-full ${maxHeightClass} rounded-t-[26px] bg-white px-5 pt-3.5 pb-6 shadow-2xl flex flex-col`}
          >
            <div className="w-9 h-1 rounded-full bg-gray-200 mx-auto mb-3.5 shrink-0" />

            {(title || headerAction) && (
              <div className="flex items-start justify-between gap-3 mb-4 shrink-0">
                <div className="min-w-0">
                  {title ? (
                    <h3 className="text-[16px] font-bold text-[#111827] leading-tight">
                      {title}
                    </h3>
                  ) : null}
                  {subtitle ? (
                    <p className="text-[11.5px] font-medium text-[#6B7280] mt-0.5 truncate">
                      {subtitle}
                    </p>
                  ) : null}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {headerAction}
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close sheet"
                    className="w-8 h-8 rounded-full bg-[#F4F6F5] flex items-center justify-center text-[#111827] hover:bg-[#EAEFED] transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
