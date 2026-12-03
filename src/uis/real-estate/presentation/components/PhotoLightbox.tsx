import { ChevronLeft, ChevronRight, X } from 'lucide-react-native';
import { Image, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { resolveImageAsset } from '@core/assets/imageAssets';

interface PhotoLightboxProps {
  photos: readonly string[];
  activeIndex: number | null;
  onChangeIndex: (index: number | null) => void;
}

export function PhotoLightbox({
  photos,
  activeIndex,
  onChangeIndex,
}: PhotoLightboxProps) {
  if (activeIndex === null || photos.length === 0) return null;

  const safeIndex = ((activeIndex % photos.length) + photos.length) % photos.length;

  return (
    <Modal
      visible
      transparent
      animationType="fade"
      onRequestClose={() => onChangeIndex(null)}
      statusBarTranslucent
    >
      <View style={styles.root}>
        <View style={styles.header}>
          <Text style={styles.counter}>
            {safeIndex + 1} / {photos.length}
          </Text>
          <Pressable
            onPress={() => onChangeIndex(null)}
            accessibilityLabel="Close gallery"
            style={styles.closeBtn}
          >
            <X size={18} color="#FFFFFF" />
          </Pressable>
        </View>

        <View style={styles.stage}>
          <Image
            source={resolveImageAsset(photos[safeIndex])}
            style={styles.mainImg}
            resizeMode="contain"
          />

          <Pressable
            onPress={() => onChangeIndex(safeIndex - 1)}
            style={[styles.navBtn, styles.prevBtn]}
          >
            <ChevronLeft size={20} color="#FFFFFF" />
          </Pressable>

          <Pressable
            onPress={() => onChangeIndex(safeIndex + 1)}
            style={[styles.navBtn, styles.nextBtn]}
          >
            <ChevronRight size={20} color="#FFFFFF" />
          </Pressable>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.thumbRow}
          style={styles.thumbScroll}
        >
          {photos.map((photo, idx) => (
            <Pressable
              key={`${photo}-${idx}`}
              onPress={() => onChangeIndex(idx)}
              style={[
                styles.thumbBtn,
                idx === safeIndex ? styles.thumbActive : styles.thumbInactive,
              ]}
            >
              <Image
                source={resolveImageAsset(photo)}
                style={styles.thumbImg}
                resizeMode="cover"
              />
            </Pressable>
          ))}
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.92)',
    paddingTop: 48,
    paddingBottom: 28,
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  counter: {
    fontSize: 13,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.85)',
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stage: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
    position: 'relative',
  },
  mainImg: {
    width: '100%',
    height: '80%',
    borderRadius: 18,
  },
  navBtn: {
    position: 'absolute',
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  prevBtn: { left: 16 },
  nextBtn: { right: 16 },
  thumbScroll: {
    maxHeight: 62,
  },
  thumbRow: {
    paddingHorizontal: 20,
    gap: 10,
    alignItems: 'center',
  },
  thumbBtn: {
    width: 50,
    height: 50,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 2,
  },
  thumbActive: {
    borderColor: '#FFFFFF',
    opacity: 1,
  },
  thumbInactive: {
    borderColor: 'transparent',
    opacity: 0.55,
  },
  thumbImg: {
    width: '100%',
    height: '100%',
  },
});
