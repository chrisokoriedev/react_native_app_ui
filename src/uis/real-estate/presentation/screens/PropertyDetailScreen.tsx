import { useState } from 'react';
import { MapPin, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Property } from '../../domain/entities/Property';
import { HeroMediaCard } from '../components/HeroMediaCard';
import { PhotoGalleryStrip } from '../components/PhotoGalleryStrip';
import { PropertySpecsGrid } from '../components/PropertySpecsGrid';
import { AgentHeader } from '../components/AgentHeader';
import { PublicFacilitiesGrid } from '../components/PublicFacilitiesGrid';
import { InteractiveLocationMap } from '../components/InteractiveLocationMap';
import { ReviewsCarousel } from '../components/ReviewsCarousel';

interface PropertyDetailScreenProps {
  property: Property;
  showExtendedSections?: boolean;
  onToggleFavorite: (id: string) => void;
  onSelectPhoto: (index: number) => void;
  onSeeAllReviews?: () => void;
  onMessageAgent?: () => void;
  onBookNow?: () => void;
  onBack?: () => void;
}

export function PropertyDetailScreen({
  property,
  showExtendedSections = false,
  onToggleFavorite,
  onSelectPhoto,
  onSeeAllReviews,
  onMessageAgent,
  onBookNow,
  onBack,
}: PropertyDetailScreenProps) {
  const [expandedDesc, setExpandedDesc] = useState(false);

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar pb-4">
        <HeroMediaCard
          property={property}
          onToggleFavorite={onToggleFavorite}
          onBack={onBack}
        />

        {/* Title & Location + Rating Pill */}
        <div className="px-4 mt-4 flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h2 className="text-[19px] font-bold text-[#141821] leading-tight truncate">
              {property.title}
            </h2>
            <div className="flex items-center gap-1 mt-1 text-[#6B7280]">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span className="text-[12px] font-medium truncate">
                {property.cityState}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-[#FEF9C3] shrink-0">
            <Star className="w-3 h-3 fill-[#FACC15] text-[#FACC15]" />
            <span className="text-[11px] font-bold text-[#141821]">
              {property.rating.toFixed(1)}
            </span>
          </div>
        </div>

        {/* Photos */}
        <PhotoGalleryStrip
          photos={property.photos}
          onSelectPhoto={onSelectPhoto}
          onSeeAll={() => onSelectPhoto(0)}
        />

        {/* Specs 3x2 Grid */}
        <PropertySpecsGrid specs={property.specs} />

        {/* Description Snippet */}
        <div className="px-4 mt-4">
          <button
            type="button"
            onClick={() => setExpandedDesc((prev) => !prev)}
            className="text-left w-full"
          >
            <p
              className={`text-[11.5px] leading-[1.55] text-[#525866] ${
                expandedDesc ? '' : 'line-clamp-1'
              }`}
            >
              {property.description}
            </p>
          </button>
        </div>

        {/* Extended Agent, Public Facilities, Map & Reviews when in interactive scroll mode */}
        {showExtendedSections && (
          <div className="mt-3 border-t border-gray-100 pt-1">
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
        )}
      </div>

      {/* Sticky Book Now button in interactive mode */}
      {showExtendedSections && onBookNow && (
        <div className="px-4 pt-2 pb-2 bg-white/95 backdrop-blur-sm border-t border-gray-100">
          <motion.button
            type="button"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.97 }}
            onClick={onBookNow}
            className="w-full h-[50px] rounded-[16px] bg-[#141821] text-white text-[14px] font-semibold shadow-[0_10px_24px_rgba(20,24,33,0.22)]"
          >
            Book now
          </motion.button>
        </div>
      )}
    </div>
  );
}
