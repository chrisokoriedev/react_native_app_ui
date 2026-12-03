import type { ReactNode } from 'react';
import { Platform, StyleSheet, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface PhoneFrameProps {
  children: ReactNode;
  elevated?: boolean;
  size?: 'app' | 'compact';
}

export function PhoneFrame({
  children,
  elevated = false,
  size = 'app',
}: PhoneFrameProps) {
  const { width, height } = useWindowDimensions();
  const isDesktopWeb = Platform.OS === 'web' && width >= 640;

  if (!isDesktopWeb) {
    return (
      <SafeAreaView style={styles.nativeContainer} edges={['bottom']}>
        <View style={styles.inner}>{children}</View>
      </SafeAreaView>
    );
  }

  const frameWidth = size === 'compact' ? 320 : 380;
  const frameHeight = size === 'compact' ? 676 : Math.min(800, Math.max(640, height - 48));

  return (
    <View
      style={[
        styles.webPhoneShell,
        { width: frameWidth, height: frameHeight },
        elevated ? styles.webShadowElevated : styles.webShadow,
      ]}
    >
      <View style={styles.inner}>{children}</View>
      <View style={styles.homeBarWrap}>
        <View style={styles.homeBar} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  nativeContainer: {
    flex: 1,
    width: '100%',
    backgroundColor: '#FFFFFF',
  },
  webPhoneShell: {
    backgroundColor: '#FFFFFF',
    borderRadius: 44,
    borderWidth: 6,
    borderColor: 'rgba(255,255,255,0.96)',
    overflow: 'hidden',
  },
  webShadow: {
    shadowColor: '#141821',
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.14,
    shadowRadius: 36,
    elevation: 12,
  },
  webShadowElevated: {
    shadowColor: '#141821',
    shadowOffset: { width: 0, height: 24 },
    shadowOpacity: 0.2,
    shadowRadius: 48,
    elevation: 16,
  },
  inner: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
  },
  homeBarWrap: {
    height: 20,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  homeBar: {
    width: 112,
    height: 4,
    borderRadius: 99,
    backgroundColor: 'rgba(20,24,33,0.85)',
  },
});
