import { Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useDragScroll } from '@core/presentation/hooks/useDragScroll';
import type { Review } from '../../domain/entities/Property';

interface ReviewsCarouselProps {
  reviews: readonly Review[];
  totalCount: number;
  onSeeAll?: () => void;
}

export function ReviewsCarousel({
  reviews,
  totalCount,
  onSeeAll,
}: ReviewsCarouselProps) {
  const { ref, isDragging, handlers } = useDragScroll();

  return (
    <section className="mt-3.5">
      <div className="flex items-center justify-between px-4 mb-2.5">
        <h3 className="text-[14.5px] font-bold text-[#141821]">
          Reviews <span className="font-semibold text-[#525866]">({totalCount})</span>
        </h3>
        <button
          type="button"
          onClick={onSeeAll}
          className="text-[11.5px] font-semibold text-[#6D5DD3] hover:text-[#5646C4] transition-colors"
        >
          See all
        </button>
      </div>

      <div
        ref={ref}
        {...handlers}
        className={`flex gap-3 overflow-x-auto no-scrollbar px-4 pb-1 select-none ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {reviews.map((review) => (
          <motion.article
            key={review.id}
            whileTap={{ scale: 0.98 }}
            className="w-[228px] shrink-0 p-3 rounded-[18px] bg-white shadow-[0_6px_20px_rgba(20,24,33,0.05)] border border-gray-100"
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="flex items-center gap-2 min-w-0">
                <img
                  src={review.avatarUrl}
                  alt={review.authorName}
                  draggable={false}
                  className="w-8 h-8 rounded-full object-cover shrink-0"
                />
                <div className="min-w-0">
                  <h4 className="text-[11.5px] font-bold text-[#141821] truncate">
                    {review.authorName}
                  </h4>
                  <p className="text-[9.5px] font-medium text-[#6B7280] truncate">
                    {review.authorRole}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-[#FEF9C3] shrink-0">
                <Star className="w-2.5 h-2.5 fill-[#FACC15] text-[#FACC15]" />
                <span className="text-[10px] font-bold text-[#141821]">
                  {review.rating.toFixed(1)}
                </span>
              </div>
            </div>

            <p className="text-[10.5px] leading-[1.45] text-[#4B5563] line-clamp-3">
              {review.comment}
            </p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
