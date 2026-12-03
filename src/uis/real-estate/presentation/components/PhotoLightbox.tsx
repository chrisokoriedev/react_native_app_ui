import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { sheetBackdrop } from '@core/presentation/animations/motionPresets';

interface PhotoLightboxProps {
  photos: readonly string[];
  activeIndex: number | null;
  onChangeIndex: (index: number | null) => void;
}

export function PhotoLightbox({
  photos,
  activeIndex,
  onChangeIndex,
}: PhotoLightboxProps) {
  const isOpen = activeIndex !== null && photos.length > 0;
  const current = isOpen ? photos[activeIndex] : null;

  return (
    <AnimatePresence>
      {isOpen && current && activeIndex !== null && (
        <motion.div
          variants={sheetBackdrop}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={() => onChangeIndex(null)}
          className="absolute inset-0 z-50 bg-[#0B0E14]/90 backdrop-blur-sm flex flex-col justify-between p-4"
        >
          <div className="flex items-center justify-between text-white">
            <span className="text-xs font-semibold">
              Photo {activeIndex + 1} of {photos.length}
            </span>
            <button
              type="button"
              onClick={() => onChangeIndex(null)}
              aria-label="Close photo preview"
              className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center hover:bg-white/25"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex items-center justify-center my-auto"
          >
            <motion.img
              key={current}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.2 }}
              src={current}
              alt={`Gallery ${activeIndex + 1}`}
              className="w-full h-[320px] object-cover rounded-2xl shadow-2xl"
            />

            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={() =>
                    onChangeIndex((activeIndex - 1 + photos.length) % photos.length)
                  }
                  className="absolute left-2 w-8 h-8 rounded-full bg-black/55 text-white flex items-center justify-center"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={() => onChangeIndex((activeIndex + 1) % photos.length)}
                  className="absolute right-2 w-8 h-8 rounded-full bg-black/55 text-white flex items-center justify-center"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}
          </div>

          <div className="flex justify-center gap-1.5">
            {photos.map((photo, idx) => (
              <button
                key={`${photo}-dot-${idx}`}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onChangeIndex(idx);
                }}
                className={`h-1.5 rounded-full transition-all ${
                  idx === activeIndex ? 'w-5 bg-white' : 'w-1.5 bg-white/40'
                }`}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
