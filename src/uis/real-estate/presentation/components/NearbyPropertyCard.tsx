import { Heart } from 'lucide-react-native';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { resolveImageAsset } from '@core/assets/imageAssets';
import type { Property } from '../../domain/entities/Property';
import { formatNaira } from '../../domain/value-objects/PropertyCategory';

interface NearbyPropertyCardProps {
  property: Property;
  onSelect: (id: string) => void;
  onToggleFavorite: (id: string) => void;
}

export function NearbyPropertyCard({
  property,
  onSelect,
  onToggleFavorite,
}: NearbyPropertyCardProps) {
  return (
    <Pressable
      onPress={() => onSelect(property.id)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <Image
        source={resolveImageAsset(property.heroImage)}
        style={styles.thumb}
        resizeMode="cover"
      />

      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>
          {property.title}
        </Text>
        <Text style={styles.loc} numberOfLines={1}>
          {property.neighborhood}
        </Text>
        <Text style={styles.price} numberOfLines={1}>
          {formatNaira(property.price, property.pricePeriod)}
        </Text>
      </View>

      <Pressable
        onPress={(e) => {
          e.stopPropagation();
          onToggleFavorite(property.id);
        }}
        hitSlop={8}
        style={styles.heartBtn}
      >
        <Heart
          size={16}
          color={property.isFavorite ? '#EF4444' : '#D1D5DB'}
          fill={property.isFavorite ? '#EF4444' : '#D1D5DB'}
        />
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 214,
    padding: 10,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EEF1F0',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    shadowColor: '#111827',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },
  pressed: {
    transform: [{ scale: 0.97 }],
  },
  thumb: {
    width: 52,
    height: 52,
    borderRadius: 13,
  },
  info: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    fontSize: 13,
    fontWeight: '700',
    color: '#111827',
  },
  loc: {
    fontSize: 10.5,
    color: '#6B7280',
    marginTop: 1,
  },
  price: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#0D4A3E',
    marginTop: 2,
  },
  heartBtn: {
    padding: 4,
  },
});
