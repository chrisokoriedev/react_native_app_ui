import { useState } from 'react';
import { MapPin, ShieldCheck, Star, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Property } from '../../domain/entities/Property';
import { formatNaira } from '../../domain/value-objects/PropertyCategory';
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
            <h2 className="text-[19px] font-extrabold text-[#0F1F1C] leading-tight truncate">
              {property.title}
            </h2>
            <div className="flex items-center gap-1 mt-1 text-[#5E6D68]">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span className="text-[12px] font-medium truncate">
                {property.cityState}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-[#FEF3C7] shrink-0">
            <Star className="w-3 h-3 fill-[#E09F3E] text-[#E09F3E]" />
            <span className="text-[11px] font-bold text-[#0F1F1C]">
              {property.rating.toFixed(1)}
            </span>
          </div>
        </div>

        {/* Power & Amenity Chips */}
        <div className="px-4 mt-3 flex flex-wrap gap-1.5">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E8F3F0] text-[#0D4A3E] text-[10px] font-bold">
            <Zap className="w-3 h-3" />
            {property.powerRating}
          </span>
          {property.amenityTags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-full bg-[#F3F6F5] text-[#2F3E3A] text-[10px] font-semibold"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Photos */}
        <PhotoGalleryStrip
          photos={property.photos}
          onSelectPhoto={onSelectPhoto}
          onSeeAll={() => onSelectPhoto(0)}
        />

        {/* Specs 3x2 Grid */}
        <PropertySpecsGrid specs={property.specs} />

        {/* Transparent Naira Fee Breakdown */}
        {property.pricePeriod !== 'Total' && (
          <div className="mx-4 mt-4 p-3 rounded-2xl bg-[#F6FAF8] border border-[#DCEAE5]">
            <div className="flex items-center justify-between mb-1.5">
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0D4A3E]">
                <ShieldCheck className="w-3.5 h-3.5" />
                Transparent Naira Breakdown
              </span>
              <span className="text-[10px] font-semibold text-[#5E6D68]">
                {property.paymentFlexibility} Plan
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-[10.5px]">
              <div>
                <span className="block text-[#5E6D68]">Base Rent</span>
                <span className="font-bold text-[#0F1F1C]">
                  {formatNaira(property.price, property.pricePeriod)}
                </span>
              </div>
              <div>
                <span className="block text-[#5E6D68]">Service Fee</span>
                <span className="font-bold text-[#0F1F1C]">
                  {formatNaira(property.serviceCharge)}
                </span>
              </div>
              <div>
                <span className="block text-[#5E6D68]">Caution Dep.</span>
                <span className="font-bold text-[#0F1F1C]">
                  {formatNaira(property.cautionDeposit)}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Description Snippet */}
        <div className="px-4 mt-3.5">
          <button
            type="button"
            onClick={() => setExpandedDesc((prev) => !prev)}
            className="text-left w-full"
          >
            <p
              className={`text-[11.5px] leading-[1.55] text-[#5E6D68] ${
                expandedDesc ? '' : 'line-clamp-2'
              }`}
            >
              {property.description}
            </p>
          </button>
        </div>

        {/* Extended Agent, Public Facilities, Map & Reviews */}
        {showExtendedSections && (
          <div className="mt-3 border-t border-[#EDF2F0] pt-1">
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

      {showExtendedSections && onBookNow && (
        <div className="px-4 pt-2 pb-2 bg-white/95 backdrop-blur-sm border-t border-[#EDF2F0]">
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
      )}
    </div>
  );
}
