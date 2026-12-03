import { Image, StyleSheet, View } from 'react-native';
import { resolveImageAsset } from '../../assets/imageAssets';

interface AvatarProps {
  src: string;
  alt: string;
  size?: 'sm' | 'md' | 'lg';
  online?: boolean;
}

const SIZES = {
  sm: 36,
  md: 42,
  lg: 48,
} as const;

export function Avatar({ src, alt, size = 'md', online }: AvatarProps) {
  const dim = SIZES[size];
  return (
    <View style={[styles.wrap, { width: dim, height: dim }]}>
      <Image
        source={resolveImageAsset(src)}
        accessibilityLabel={alt}
        style={[
          styles.img,
          { width: dim, height: dim, borderRadius: dim / 2 },
        ]}
        resizeMode="cover"
      />
      {online ? <View style={styles.onlineDot} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'relative',
  },
  img: {
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.08)',
  },
  onlineDot: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: '#10B981',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
});
