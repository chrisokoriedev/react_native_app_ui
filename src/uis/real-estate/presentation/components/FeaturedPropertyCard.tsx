import { useRef } from 'react';
import { Heart, MapPin, Star } from 'lucide-react-native';
import { Animated, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { resolveImageAsset } from '@core/assets/imageAssets';
import type { Property } from '../../domain/entities/Property';
import { formatNaira } from '../../domain/value-objects/PropertyCategory';

interface FeaturedPropertyCardProps {
  property: Property;
  onSelect: (id: string) => void;
  onToggleFavorite: (id: string) => void;
}

export function FeaturedPropertyCard({
  property,
  onSelect,
  onToggleFavorite,
}: FeaturedPropertyCardProps) {
  const heartScale = useRef(new Animated.Value(1)).current;

  const handleHeart = () => {
    Animated.sequence([
      Animated.spring(heartScale, { toValue: 1.32, useNativeDriver: true, speed: 50 }),
      Animated.spring(heartScale, { toValue: 1, useNativeDriver: true, speed: 40 }),
    ]).start();
    onToggleFavorite(property.id);
  };

  return (
    <Pressable
      onPress={() => onSelect(property.id)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <Image
        source={resolveImageAsset(property.heroImage)}
        style={styles.image}
        resizeMode="cover"
      />
      <View style={styles.scrim} />

      <View style={styles.pricePill}>
        <Text style={styles.priceText}>
          {formatNaira(property.price, property.pricePeriod)}
        </Text>
      </View>

      <View style={styles.bottomRow}>
        <View style={styles.meta}>
          <View style={styles.ratingRow}>
            <Star size={11} color="#FACC15" fill="#FACC15" />
            <Text style={styles.ratingText}>{property.rating.toFixed(1)}</Text>
          </View>
          <Text style={styles.title} numberOfLines={1}>
            {property.title}
          </Text>
          <View style={styles.locRow}>
            <MapPin size={10} color="rgba(255,255,255,0.85)" />
            <Text style={styles.locText} numberOfLines={1}>
              {property.neighborhood}
            </Text>
          </View>
        </View>

        <Pressable
          onPress={(e) => {
            e.stopPropagation();
            handleHeart();
          }}
          hitSlop={8}
          style={styles.heartBtn}
        >
          <Animated.View style={{ transform: [{ scale: heartScale }] }}>
            <Heart
              size={17}
              color={property.isFavorite ? '#EF4444' : '#FFFFFF'}
              fill={property.isFavorite ? '#EF4444' : 'transparent'}
              strokeWidth={2}
            />
          </Animated.View>
        </Pressable>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 176,
    height: 222,
    borderRadius: 24,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#E5E7EB',
    shadowColor: '#111827',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.14,
    shadowRadius: 18,
    elevation: 6,
  },
  pressed: {
    transform: [{ scale: 0.97 }],
  },
  image: {
    width: '100%',
    height: '100%',
  },
  scrim: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.28)',
  },
  pricePill: {
    position: 'absolute',
    top: 12,
    right: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 99,
    backgroundColor: 'rgba(0,0,0,0.52)',
  },
  priceText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  bottomRow: {
    position: 'absolute',
    left: 14,
    right: 10,
    bottom: 14,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 6,
  },
  meta: {
    flex: 1,
    minWidth: 0,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 2,
  },
  ratingText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  locRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: 2,
  },
  locText: {
    fontSize: 10,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.88)',
  },
  heartBtn: {
    padding: 4,
  },
});
