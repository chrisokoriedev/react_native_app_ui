import { useState } from 'react';
import { MapPin, Star } from 'lucide-react';
import { BottomSheet, Button } from '@core/presentation/ui-kit';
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
  const [breakdownOpen, setBreakdownOpen] = useState(false);

  const initialTotal =
    property.price + property.serviceCharge + property.cautionDeposit;

  return (
    <div className="relative flex flex-col h-full bg-white">
      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar pb-4">
        <HeroMediaCard
          property={property}
          onToggleFavorite={onToggleFavorite}
          onBack={onBack}
        />

        {/* Title & Location + Rating Pill */}
        <div className="px-4 mt-4 flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h2 className="text-[19px] font-bold text-[#111827] leading-tight truncate">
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
            <span className="text-[11px] font-bold text-[#111827]">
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
              className={`text-[12px] leading-[1.6] text-[#4B5563] ${
                expandedDesc ? '' : 'line-clamp-2'
              }`}
            >
              {property.description}
            </p>
          </button>
        </div>

        {/* Clean Hairline Lease & Utility Details */}
        <div className="mx-4 mt-4 divide-y divide-gray-100 border-y border-gray-100 text-[11.5px]">
          <div className="py-2 flex items-center justify-between">
            <span className="text-[#6B7280]">Power & Infra</span>
            <span className="font-semibold text-[#111827]">{property.powerRating}</span>
          </div>
          {property.serviceCharge > 0 && (
            <div className="py-2 flex items-center justify-between">
              <span className="text-[#6B7280]">Service charge</span>
              <span className="font-semibold text-[#111827]">
                {formatNaira(property.serviceCharge)}/mo
              </span>
            </div>
          )}
          <div className="py-2 flex items-center justify-between">
            <span className="text-[#6B7280]">
              {property.listingType === 'Sale' ? 'Title & Terms' : 'Payment plan'}
            </span>
            <button
              type="button"
              onClick={() => setBreakdownOpen(true)}
              className="font-semibold text-[#0D4A3E] hover:underline"
            >
              {property.paymentFlexibility} · View breakdown
            </button>
          </div>
        </div>

        {/* Extended Agent, Public Facilities, Map & Reviews */}
        {showExtendedSections && (
          <div className="mt-2 pt-1">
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
        <div className="px-4 pt-2 pb-2 bg-white/95 backdrop-blur-sm border-t border-gray-100">
          <Button fullWidth onClick={onBookNow}>
            {property.listingType === 'Shortlet'
              ? 'Reserve Shortlet'
              : property.listingType === 'Sale'
                ? 'Schedule Inspection'
                : 'Book now'}
          </Button>
        </div>
      )}

      {/* Transparent Naira Cost Breakdown BottomSheet */}
      <BottomSheet
        isOpen={breakdownOpen}
        onClose={() => setBreakdownOpen(false)}
        title="Cost Breakdown"
        subtitle={`${property.title} · ${property.cityState}`}
      >
        <div className="space-y-3">
          <div className="divide-y divide-gray-100 border border-gray-100 rounded-2xl px-3.5 bg-[#FAFAFB] text-[12.5px]">
            <div className="py-2.5 flex items-center justify-between">
              <span className="text-[#6B7280]">
                {property.listingType === 'Sale'
                  ? 'Property Price'
                  : property.listingType === 'Shortlet'
                    ? 'Nightly Rate'
                    : 'Base Rent'}
              </span>
              <span className="font-semibold text-[#111827]">
                {formatNaira(property.price, property.pricePeriod)}
              </span>
            </div>

            <div className="py-2.5 flex items-center justify-between">
              <span className="text-[#6B7280]">Service Charge</span>
              <span className="font-semibold text-[#111827]">
                {property.serviceCharge > 0
                  ? `${formatNaira(property.serviceCharge)}/Mo`
                  : 'Included'}
              </span>
            </div>

            <div className="py-2.5 flex items-center justify-between">
              <span className="text-[#6B7280]">Refundable Caution Deposit</span>
              <span className="font-semibold text-[#111827]">
                {property.cautionDeposit > 0
                  ? formatNaira(property.cautionDeposit)
                  : 'None'}
              </span>
            </div>

            <div className="py-2.5 flex items-center justify-between">
              <span className="text-[#6B7280]">Agent / Verification Fee</span>
              <span className="font-semibold text-[#0D4A3E]">₦0 (Verified)</span>
            </div>
          </div>

          <div className="flex items-center justify-between px-3.5 py-3 rounded-2xl bg-[#EFF5F3]">
            <span className="text-[12.5px] font-bold text-[#0D4A3E]">
              Estimated Upfront Total
            </span>
            <span className="text-[14px] font-bold text-[#0D4A3E]">
              {formatNaira(initialTotal)}
            </span>
          </div>

          <Button fullWidth size="md" onClick={() => setBreakdownOpen(false)}>
            Got it
          </Button>
        </div>
      </BottomSheet>
    </div>
  );
}
