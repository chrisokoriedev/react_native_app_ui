import {
  Bus,
  Cross,
  GraduationCap,
  Landmark,
  TrainFront,
  Utensils,
} from 'lucide-react-native';
import { StyleSheet, Text, View } from 'react-native';
import type { FacilityIconKey, PublicFacility } from '../../domain/entities/Property';

interface PublicFacilitiesGridProps {
  facilities: readonly PublicFacility[];
}

const ICON_MAP: Record<FacilityIconKey, typeof Landmark> = {
  worship: Landmark,
  transit: TrainFront,
  restaurant: Utensils,
  school: GraduationCap,
  bus: Bus,
  hospital: Cross,
};

export function PublicFacilitiesGrid({ facilities }: PublicFacilitiesGridProps) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.heading}>Public Facilities</Text>
      <View style={styles.grid}>
        {facilities.map((facility) => {
          const Icon = ICON_MAP[facility.iconKey];
          return (
            <View key={facility.id} style={styles.cell}>
              <Icon size={14} color="#6B7280" strokeWidth={1.8} />
              <Text style={styles.label} numberOfLines={1}>
                {facility.label}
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
    marginTop: 14,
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
