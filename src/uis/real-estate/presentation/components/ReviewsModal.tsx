import { Star, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { Review } from '../../domain/entities/Property';
import { bottomSheet, sheetBackdrop } from '@core/presentation/animations/motionPresets';

interface ReviewsModalProps {
  isOpen: boolean;
  reviews: readonly Review[];
  totalCount: number;
  onClose: () => void;
}

export function ReviewsModal({
  isOpen,
  reviews,
  totalCount,
  onClose,
}: ReviewsModalProps) {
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
            className="w-full max-h-[75%] rounded-t-[28px] bg-white px-5 pt-4 pb-6 shadow-2xl flex flex-col"
          >
            <div className="w-10 h-1 rounded-full bg-gray-200 mx-auto mb-3 shrink-0" />
            <div className="flex items-center justify-between mb-3 shrink-0">
              <h3 className="text-[16px] font-bold text-[#141821]">
                All Reviews ({totalCount})
              </h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close reviews"
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-[#141821]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar space-y-3">
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="p-3.5 rounded-2xl bg-[#F9FAFB] border border-gray-100"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={review.avatarUrl}
                        alt={review.authorName}
                        className="w-9 h-9 rounded-full object-cover"
                      />
                      <div>
                        <h4 className="text-[12.5px] font-bold text-[#141821]">
                          {review.authorName}
                        </h4>
                        <p className="text-[10.5px] text-[#6B7280]">{review.authorRole}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#FEF9C3]">
                      <Star className="w-3 h-3 fill-[#FACC15] text-[#FACC15]" />
                      <span className="text-[11px] font-bold text-[#141821]">
                        {review.rating.toFixed(1)}
                      </span>
                    </div>
                  </div>
                  <p className="text-[11.5px] leading-relaxed text-[#4B5563]">
                    {review.comment}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
