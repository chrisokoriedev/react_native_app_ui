import { ChevronLeft, Heart } from 'lucide-react-native';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { resolveImageAsset } from '@core/assets/imageAssets';
import type { Property } from '../../domain/entities/Property';
import { formatNairaSpaced } from '../../domain/value-objects/PropertyCategory';

interface HeroMediaCardProps {
  property: Property;
  onToggleFavorite: (id: string) => void;
  onBack?: () => void;
}

export function HeroMediaCard({
  property,
  onToggleFavorite,
  onBack,
}: HeroMediaCardProps) {
  return (
    <View style={styles.wrap}>
      <View style={styles.card}>
        <Image
          source={resolveImageAsset(property.heroImage)}
          style={styles.img}
          resizeMode="cover"
        />
        <View style={styles.scrim} />

        <View style={styles.topRow}>
          {onBack ? (
            <Pressable
              onPress={onBack}
              accessibilityLabel="Go back"
              style={styles.circleBtn}
            >
              <ChevronLeft size={18} color="#111827" strokeWidth={2.2} />
            </Pressable>
          ) : (
            <View />
          )}

          <Pressable
            onPress={() => onToggleFavorite(property.id)}
            accessibilityLabel="Toggle favorite"
            style={styles.circleBtn}
          >
            <Heart
              size={17}
              color={property.isFavorite ? '#EF4444' : '#111827'}
              fill={property.isFavorite ? '#EF4444' : 'transparent'}
              strokeWidth={1.9}
            />
          </Pressable>
        </View>

        <View style={styles.bottomRow}>
          {property.verified ? (
            <View style={styles.verifiedBadge}>
              <Text style={styles.verifiedText}>Verified</Text>
            </View>
          ) : (
            <View />
          )}

          <View style={styles.priceBadge}>
            <Text style={styles.priceText}>
              {formatNairaSpaced(property.price, property.pricePeriod)}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: 14,
    paddingTop: 12,
  },
  card: {
    height: 256,
    borderRadius: 28,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#E5E7EB',
  },
  img: {
    width: '100%',
    height: '100%',
  },
  scrim: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.16)',
  },
  topRow: {
    position: 'absolute',
    top: 14,
    left: 14,
    right: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  circleBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomRow: {
    position: 'absolute',
    bottom: 14,
    left: 14,
    right: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  verifiedBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 99,
    backgroundColor: 'rgba(0,0,0,0.48)',
  },
  verifiedText: {
    fontSize: 10.5,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  priceBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.94)',
  },
  priceText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0D4A3E',
  },
});
