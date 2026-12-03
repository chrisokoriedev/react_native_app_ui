import { Star } from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';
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
    <BottomSheet isOpen={isOpen} onClose={onClose} title={`All Reviews (${totalCount})`}>
      <View style={styles.list}>
        {reviews.map((review) => (
          <View key={review.id} style={styles.card}>
            <View style={styles.topRow}>
              <View style={styles.authorRow}>
                <Avatar src={review.avatarUrl} alt={review.authorName} size="sm" />
                <View>
                  <Text style={styles.name}>{review.authorName}</Text>
                  <Text style={styles.role}>{review.authorRole}</Text>
                </View>
              </View>

              <View style={styles.ratingPill}>
                <Star size={11} color="#FACC15" fill="#FACC15" />
                <Text style={styles.rating}>{review.rating.toFixed(1)}</Text>
              </View>
            </View>
            <Text style={styles.comment}>{review.comment}</Text>
          </View>
        ))}
      </View>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: 10,
  },
  card: {
    padding: 14,
    borderRadius: 16,
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#F3F4F6',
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
    gap: 10,
  },
  name: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#111827',
  },
  role: {
    fontSize: 10.5,
    color: '#6B7280',
  },
  ratingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    backgroundColor: '#FEF9C3',
  },
  rating: {
    fontSize: 11,
    fontWeight: '700',
    color: '#111827',
  },
  comment: {
    fontSize: 11.5,
    lineHeight: 17,
    color: '#4B5563',
  },
});
