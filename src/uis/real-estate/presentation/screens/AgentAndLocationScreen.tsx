import { motion } from 'framer-motion';
import type { Property } from '../../domain/entities/Property';
import { AgentHeader } from '../components/AgentHeader';
import { PublicFacilitiesGrid } from '../components/PublicFacilitiesGrid';
import { InteractiveLocationMap } from '../components/InteractiveLocationMap';
import { ReviewsCarousel } from '../components/ReviewsCarousel';

interface AgentAndLocationScreenProps {
  property: Property;
  onSeeAllReviews?: () => void;
  onMessageAgent?: () => void;
  onBookNow: () => void;
}

export function AgentAndLocationScreen({
  property,
  onSeeAllReviews,
  onMessageAgent,
  onBookNow,
}: AgentAndLocationScreenProps) {
  return (
    <div className="flex flex-col h-full bg-white">
      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar pb-2">
        <AgentHeader agent={property.agent} onMessageAgent={onMessageAgent} />
        <PublicFacilitiesGrid facilities={property.facilities} />
        <InteractiveLocationMap
          location={property.location}
          propertyTitle={property.title}
        />
        <ReviewsCarousel
          reviews={property.reviews}
          totalCount={property.totalReviewsCount}
          onSeeAll={onSeeAllReviews}
        />
      </div>

      <div className="px-4 pt-2 pb-2">
        <motion.button
          type="button"
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.97 }}
          onClick={onBookNow}
          className="w-full h-[50px] rounded-[16px] bg-[#0D4A3E] hover:bg-[#0A3B31] text-white text-[14px] font-semibold shadow-[0_10px_24px_rgba(13,74,62,0.26)] transition-colors"
        >
          Book inspection
        </motion.button>
      </div>
    </div>
  );
}
