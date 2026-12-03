import { useState } from 'react';
import { MapPin, Star } from 'lucide-react-native';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { BottomSheet, Button } from '@core/presentation/ui-kit';
import type { Property } from '../../domain/entities/Property';
import { formatNaira } from '../../domain/value-objects/PropertyCategory';
import { AgentHeader } from '../components/AgentHeader';
import { HeroMediaCard } from '../components/HeroMediaCard';
import { InteractiveLocationMap } from '../components/InteractiveLocationMap';
import { PhotoGalleryStrip } from '../components/PhotoGalleryStrip';
import { PropertySpecsGrid } from '../components/PropertySpecsGrid';
import { PublicFacilitiesGrid } from '../components/PublicFacilitiesGrid';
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
    <View style={styles.container}>
      <ScrollView
        style={styles.flexOne}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <HeroMediaCard
          property={property}
          onToggleFavorite={onToggleFavorite}
          onBack={onBack}
        />

        <View style={styles.titleRow}>
          <View style={styles.titleLeft}>
            <Text style={styles.title} numberOfLines={1}>
              {property.title}
            </Text>
            <View style={styles.locRow}>
              <MapPin size={13} color="#6B7280" />
              <Text style={styles.locText} numberOfLines={1}>
                {property.cityState}
              </Text>
            </View>
          </View>

          <View style={styles.ratingPill}>
            <Star size={12} color="#FACC15" fill="#FACC15" />
            <Text style={styles.ratingText}>{property.rating.toFixed(1)}</Text>
          </View>
        </View>

        <PhotoGalleryStrip
          photos={property.photos}
          onSelectPhoto={onSelectPhoto}
          onSeeAll={() => onSelectPhoto(0)}
        />

        <PropertySpecsGrid specs={property.specs} />

        <Pressable
          onPress={() => setExpandedDesc((prev) => !prev)}
          style={styles.descBox}
        >
          <Text style={styles.descText} numberOfLines={expandedDesc ? undefined : 2}>
            {property.description}
          </Text>
        </Pressable>

        <View style={styles.leaseBox}>
          <View style={styles.leaseRow}>
            <Text style={styles.leaseLabel}>Power & Infra</Text>
            <Text style={styles.leaseValue}>{property.powerRating}</Text>
          </View>
          {property.serviceCharge > 0 ? (
            <View style={[styles.leaseRow, styles.leaseBorder]}>
              <Text style={styles.leaseLabel}>Service charge</Text>
              <Text style={styles.leaseValue}>
                {formatNaira(property.serviceCharge)}/mo
              </Text>
            </View>
          ) : null}
          <View style={[styles.leaseRow, styles.leaseBorder]}>
            <Text style={styles.leaseLabel}>
              {property.listingType === 'Sale' ? 'Title & Terms' : 'Payment plan'}
            </Text>
            <Pressable onPress={() => setBreakdownOpen(true)}>
              <Text style={styles.breakdownLink}>
                {property.paymentFlexibility} · View breakdown
              </Text>
            </Pressable>
          </View>
        </View>

        {showExtendedSections ? (
          <View style={styles.extended}>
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
          </View>
        ) : null}
      </ScrollView>

      {showExtendedSections && onBookNow ? (
        <View style={styles.bookBar}>
          <Button fullWidth onPress={onBookNow}>
            {property.listingType === 'Shortlet'
              ? 'Reserve Shortlet'
              : property.listingType === 'Sale'
                ? 'Schedule Inspection'
                : 'Book now'}
          </Button>
        </View>
      ) : null}

      <BottomSheet
        isOpen={breakdownOpen}
        onClose={() => setBreakdownOpen(false)}
        title="Cost Breakdown"
        subtitle={`${property.title} · ${property.cityState}`}
      >
        <View style={styles.sheetBody}>
          <View style={styles.sheetCard}>
            <View style={styles.sheetRow}>
              <Text style={styles.sheetLabel}>
                {property.listingType === 'Sale'
                  ? 'Property Price'
                  : property.listingType === 'Shortlet'
                    ? 'Nightly Rate'
                    : 'Base Rent'}
              </Text>
              <Text style={styles.sheetValue}>
                {formatNaira(property.price, property.pricePeriod)}
              </Text>
            </View>

            <View style={[styles.sheetRow, styles.sheetBorder]}>
              <Text style={styles.sheetLabel}>Service Charge</Text>
              <Text style={styles.sheetValue}>
                {property.serviceCharge > 0
                  ? `${formatNaira(property.serviceCharge)}/Mo`
                  : 'Included'}
              </Text>
            </View>

            <View style={[styles.sheetRow, styles.sheetBorder]}>
              <Text style={styles.sheetLabel}>Refundable Caution Deposit</Text>
              <Text style={styles.sheetValue}>
                {property.cautionDeposit > 0
                  ? formatNaira(property.cautionDeposit)
                  : 'None'}
              </Text>
            </View>

            <View style={[styles.sheetRow, styles.sheetBorder]}>
              <Text style={styles.sheetLabel}>Agent / Verification Fee</Text>
              <Text style={[styles.sheetValue, { color: '#0D4A3E' }]}>
                ₦0 (Verified)
              </Text>
            </View>
          </View>

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Estimated Upfront Total</Text>
            <Text style={styles.totalValue}>{formatNaira(initialTotal)}</Text>
          </View>

          <Button fullWidth size="md" onPress={() => setBreakdownOpen(false)}>
            Got it
          </Button>
        </View>
      </BottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  flexOne: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 18,
  },
  titleRow: {
    paddingHorizontal: 16,
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
  },
  titleLeft: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    fontSize: 19,
    fontWeight: '700',
    color: '#111827',
  },
  locRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  locText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#6B7280',
  },
  ratingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: '#FEF9C3',
  },
  ratingText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#111827',
  },
  descBox: {
    paddingHorizontal: 16,
    marginTop: 16,
  },
  descText: {
    fontSize: 12,
    lineHeight: 19,
    color: '#4B5563',
  },
  leaseBox: {
    marginHorizontal: 16,
    marginTop: 16,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#F3F4F6',
  },
  leaseRow: {
    paddingVertical: 9,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  leaseBorder: {
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  leaseLabel: {
    fontSize: 11.5,
    color: '#6B7280',
  },
  leaseValue: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#111827',
  },
  breakdownLink: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#0D4A3E',
  },
  extended: {
    marginTop: 6,
  },
  bookBar: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 10,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  sheetBody: {
    gap: 12,
  },
  sheetCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F3F4F6',
    backgroundColor: '#FAFAFB',
    paddingHorizontal: 14,
  },
  sheetRow: {
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sheetBorder: {
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  sheetLabel: {
    fontSize: 12.5,
    color: '#6B7280',
  },
  sheetValue: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#111827',
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 16,
    backgroundColor: '#EFF5F3',
  },
  totalLabel: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#0D4A3E',
  },
  totalValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0D4A3E',
  },
});
