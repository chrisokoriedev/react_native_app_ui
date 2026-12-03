import { ScrollView, StyleSheet, View } from 'react-native';
import { Button } from '@core/presentation/ui-kit';
import type { Property } from '../../domain/entities/Property';
import { AgentHeader } from '../components/AgentHeader';
import { InteractiveLocationMap } from '../components/InteractiveLocationMap';
import { PublicFacilitiesGrid } from '../components/PublicFacilitiesGrid';
import { ReviewsCarousel } from '../components/ReviewsCarousel';

interface AgentAndLocationScreenProps {
  property: Property;
  onSeeAllReviews: () => void;
  onMessageAgent: () => void;
  onBookNow: () => void;
}

export function AgentAndLocationScreen({
  property,
  onSeeAllReviews,
  onMessageAgent,
  onBookNow,
}: AgentAndLocationScreenProps) {
  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.flexOne}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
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
      </ScrollView>

      <View style={styles.footer}>
        <Button fullWidth onPress={onBookNow}>
          Book now
        </Button>
      </View>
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
    paddingBottom: 12,
  },
  footer: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 10,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
});
