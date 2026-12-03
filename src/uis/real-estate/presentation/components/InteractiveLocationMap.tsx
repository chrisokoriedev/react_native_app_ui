import { useState } from 'react';
import { MapPin } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';
import type { PropertyLocation } from '../../domain/entities/Property';

interface InteractiveLocationMapProps {
  location: PropertyLocation;
  propertyTitle: string;
}

export function InteractiveLocationMap({
  location,
  propertyTitle,
}: InteractiveLocationMapProps) {
  const [showCoords, setShowCoords] = useState(false);

  return (
    <View style={styles.wrap}>
      <View style={styles.header}>
        <Text style={styles.heading}>Location</Text>
        <Text style={styles.region}>{location.regionLabel}</Text>
      </View>

      <Pressable
        onPress={() => setShowCoords((prev) => !prev)}
        style={styles.mapBox}
      >
        <Svg viewBox="0 0 320 130" width="100%" height="100%">
          <Rect width="320" height="130" fill="#F3F2EC" />
          <Path d="M0 95 Q90 88 180 105 T320 90 L320 130 L0 130 Z" fill="#C4E1EA" />
          <Path d="M0 15 Q55 5 85 45 L0 65 Z" fill="#DAECD3" />
          <Path d="M220 0 Q275 20 320 12 L320 55 L235 45 Z" fill="#DAECD3" />
          <Path d="M0 45 L320 62" stroke="#FFFFFF" strokeWidth="3.5" />
          <Path d="M0 78 L320 68" stroke="#FFFFFF" strokeWidth="2.5" />
          <Path d="M75 0 L95 130" stroke="#FFFFFF" strokeWidth="3" />
          <Path d="M180 0 L165 130" stroke="#FFFFFF" strokeWidth="3" />
          <Path d="M260 0 L248 130" stroke="#FFFFFF" strokeWidth="2" />
          <Path d="M15 110 Q140 50 315 28" fill="none" stroke="#F8D882" strokeWidth="4" />
        </Svg>

        <View
          style={[
            styles.markerWrap,
            {
              left: `${location.markerXPercent}%`,
              top: `${location.markerYPercent}%`,
            },
          ]}
        >
          <View style={styles.markerDot}>
            <MapPin size={14} color="#FFFFFF" />
          </View>
        </View>

        {showCoords ? (
          <View style={styles.coordsPill}>
            <Text style={styles.coordsText}>
              {propertyTitle} · {location.coordinatesLabel}
            </Text>
          </View>
        ) : null}
      </Pressable>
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
    marginBottom: 8,
  },
  heading: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#111827',
  },
  region: {
    fontSize: 11,
    fontWeight: '500',
    color: '#6B7280',
  },
  mapBox: {
    height: 122,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    position: 'relative',
  },
  markerWrap: {
    position: 'absolute',
    marginLeft: -16,
    marginTop: -16,
  },
  markerDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#0D4A3E',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  coordsPill: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    backgroundColor: 'rgba(13,74,62,0.9)',
  },
  coordsText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
