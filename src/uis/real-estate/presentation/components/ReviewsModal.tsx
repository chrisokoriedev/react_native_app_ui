import { Star } from 'lucide-react';
import { Avatar, BottomSheet } from '@core/presentation/ui-kit';
import type { Review } from '../../domain/entities/Property';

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
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={`All Reviews (${totalCount})`}
      maxHeightClass="max-h-[75%]"
    >
      <div className="space-y-3">
        {reviews.map((review) => (
          <div
            key={review.id}
            className="p-3.5 rounded-2xl bg-[#F9FAFB] border border-gray-100"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5">
                <Avatar src={review.avatarUrl} alt={review.authorName} size="sm" />
                <div>
                  <h4 className="text-[12.5px] font-bold text-[#111827]">
                    {review.authorName}
                  </h4>
                  <p className="text-[10.5px] text-[#6B7280]">{review.authorRole}</p>
                </div>
              </div>
              <div className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#FEF9C3]">
                <Star className="w-3 h-3 fill-[#FACC15] text-[#FACC15]" />
                <span className="text-[11px] font-bold text-[#111827]">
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
    </BottomSheet>
  );
}
