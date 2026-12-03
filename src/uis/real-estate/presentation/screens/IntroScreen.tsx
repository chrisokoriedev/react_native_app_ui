import { useState } from 'react';
import { ArrowRight } from 'lucide-react-native';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { resolveImageAsset } from '@core/assets/imageAssets';
import { Button } from '@core/presentation/ui-kit';

interface IntroScreenProps {
  onFinish: () => void;
  onSkipToApp: () => void;
}

const SLIDES = [
  {
    id: 'discover',
    title: 'Find homes you can actually trust',
    description:
      'Browse physically inspected houses, duplexes, shortlets, and apartments across Lagos, Abuja, Port Harcourt, and Aba.',
    image: '/images/classical-house.jpg',
  },
  {
    id: 'pricing',
    title: 'Clear Naira pricing from day one',
    description:
      'Know the rent, service charge, and payment schedule upfront with zero surprise fees.',
    image: '/images/lekki-duplex.jpg',
  },
  {
    id: 'tours',
    title: 'Message advisors & book visits',
    description:
      'Schedule an in-person inspection or live video walkthrough directly with verified estate agents.',
    image: '/images/abuja-villa.jpg',
  },
];

export function IntroScreen({ onFinish, onSkipToApp }: IntroScreenProps) {
  const [step, setStep] = useState(0);
  const current = SLIDES[step];
  const isLast = step === SLIDES.length - 1;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.brand}>haven</Text>
        <Pressable onPress={onSkipToApp}>
          <Text style={styles.skip}>Skip</Text>
        </Pressable>
      </View>

      <View style={styles.slideArea}>
        <View style={styles.imageCard}>
          <Image
            source={resolveImageAsset(current.image)}
            style={styles.image}
            resizeMode="cover"
          />
        </View>

        <View style={styles.copyBox}>
          <Text style={styles.title}>{current.title}</Text>
          <Text style={styles.desc}>{current.description}</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <View style={styles.dotsRow}>
          {SLIDES.map((slide, idx) => {
            const active = idx === step;
            return (
              <Pressable
                key={slide.id}
                onPress={() => setStep(idx)}
                style={styles.dotHit}
              >
                <View style={[styles.dot, active ? styles.dotActive : styles.dotIdle]} />
              </Pressable>
            );
          })}
        </View>

        <Button
          fullWidth
          onPress={() => (isLast ? onFinish() : setStep((s) => s + 1))}
        >
          <Text style={styles.btnText}>{isLast ? 'Get Started' : 'Next'}</Text>
          <ArrowRight size={16} color="#FFFFFF" />
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  brand: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0D4A3E',
    letterSpacing: -0.4,
  },
  skip: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#6B7773',
    padding: 4,
  },
  slideArea: {
    flex: 1,
  },
  imageCard: {
    flex: 1,
    minHeight: 240,
    maxHeight: 360,
    borderRadius: 26,
    overflow: 'hidden',
    backgroundColor: '#F3F4F6',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  copyBox: {
    marginTop: 22,
  },
  title: {
    fontSize: 23,
    fontWeight: '700',
    color: '#111827',
    lineHeight: 28,
    letterSpacing: -0.4,
  },
  desc: {
    marginTop: 10,
    fontSize: 13,
    lineHeight: 20,
    color: '#6B7280',
  },
  footer: {
    marginTop: 18,
    gap: 16,
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  dotHit: {
    paddingVertical: 4,
  },
  dot: {
    height: 6,
    borderRadius: 99,
  },
  dotActive: {
    width: 24,
    backgroundColor: '#0D4A3E',
  },
  dotIdle: {
    width: 6,
    backgroundColor: '#D1D8D5',
  },
  btnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
