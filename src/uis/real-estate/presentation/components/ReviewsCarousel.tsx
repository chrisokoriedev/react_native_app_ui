import { Star } from 'lucide-react-native';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Avatar } from '@core/presentation/ui-kit';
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
  return (
    <View style={styles.wrap}>
      <View style={styles.header}>
        <Text style={styles.heading}>Review ({totalCount})</Text>
        <Pressable onPress={onSeeAll}>
          <Text style={styles.seeAll}>See all</Text>
        </Pressable>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
      >
        {reviews.map((review) => (
          <View key={review.id} style={styles.card}>
            <View style={styles.topRow}>
              <View style={styles.authorRow}>
                <Avatar src={review.avatarUrl} alt={review.authorName} size="sm" />
                <View>
                  <Text style={styles.authorName}>{review.authorName}</Text>
                  <Text style={styles.authorRole}>{review.authorRole}</Text>
                </View>
              </View>

              <View style={styles.ratingPill}>
                <Star size={11} color="#FACC15" fill="#FACC15" />
                <Text style={styles.ratingVal}>{review.rating.toFixed(1)}</Text>
              </View>
            </View>
            <Text style={styles.comment} numberOfLines={3}>
              {review.comment}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginTop: 16,
    paddingBottom: 8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  heading: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#111827',
  },
  seeAll: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#0D4A3E',
  },
  list: {
    paddingHorizontal: 16,
    gap: 12,
  },
  card: {
    width: 244,
    padding: 12,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EEF1F0',
    shadowColor: '#111827',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 2,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  authorName: {
    fontSize: 12,
    fontWeight: '700',
    color: '#111827',
  },
  authorRole: {
    fontSize: 10,
    color: '#6B7280',
  },
  ratingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 8,
    backgroundColor: '#FEF9C3',
  },
  ratingVal: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#111827',
  },
  comment: {
    fontSize: 11,
    lineHeight: 16,
    color: '#4B5563',
  },
});
