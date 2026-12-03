import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { resolveImageAsset } from '@core/assets/imageAssets';

interface PhotoGalleryStripProps {
  photos: readonly string[];
  onSelectPhoto: (index: number) => void;
  onSeeAll?: () => void;
}

export function PhotoGalleryStrip({
  photos,
  onSelectPhoto,
  onSeeAll,
}: PhotoGalleryStripProps) {
  return (
    <View style={styles.wrap}>
      <View style={styles.header}>
        <Text style={styles.title}>Photos</Text>
        <Pressable onPress={onSeeAll}>
          <Text style={styles.seeAll}>See all</Text>
        </Pressable>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.strip}
      >
        {photos.map((photo, index) => (
          <Pressable
            key={`${photo}-${index}`}
            onPress={() => onSelectPhoto(index)}
            style={styles.thumbWrap}
          >
            <Image
              source={resolveImageAsset(photo)}
              style={styles.thumb}
              resizeMode="cover"
            />
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: 16,
    marginTop: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  title: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#111827',
  },
  seeAll: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#0D4A3E',
  },
  strip: {
    gap: 10,
  },
  thumbWrap: {
    width: 68,
    height: 68,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#F3F4F6',
  },
  thumb: {
    width: '100%',
    height: '100%',
  },
});
