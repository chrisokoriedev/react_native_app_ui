import {
  Armchair,
  Bath,
  BedDouble,
  Calendar,
  Car,
  Maximize2,
} from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';
import type { PropertySpecs } from '../../domain/entities/Property';

interface PropertySpecsGridProps {
  specs: PropertySpecs;
}

export function PropertySpecsGrid({ specs }: PropertySpecsGridProps) {
  const rows = [
    { icon: BedDouble, label: `${specs.bedrooms} Bedroom` },
    { icon: Bath, label: `${specs.bathrooms} Bath` },
    { icon: Maximize2, label: `${specs.areaSqft.toLocaleString()} sq ft` },
    { icon: Calendar, label: `Built ${specs.builtYear}` },
    { icon: Armchair, label: `${specs.livingRooms} Living` },
    { icon: Car, label: `${specs.parkingCars} Parking` },
  ];

  return (
    <View style={styles.wrap}>
      <Text style={styles.heading}>Property Details</Text>
      <View style={styles.grid}>
        {rows.map((row) => {
          const Icon = row.icon;
          return (
            <View key={row.label} style={styles.cell}>
              <Icon size={14} color="#6B7280" strokeWidth={1.8} />
              <Text style={styles.label} numberOfLines={1}>
                {row.label}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: 16,
    marginTop: 18,
  },
  heading: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 10,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: 10,
  },
  cell: {
    width: '33.33%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingRight: 4,
  },
  label: {
    fontSize: 11,
    fontWeight: '500',
    color: '#4B5563',
    flexShrink: 1,
  },
});
