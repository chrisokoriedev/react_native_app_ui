import { RotateCcw } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { BottomSheet, Button } from '@core/presentation/ui-kit';
import {
  LISTING_CONCEPTS,
  type ListingConcept,
} from '../../domain/value-objects/PropertyCategory';

interface FilterModalProps {
  isOpen: boolean;
  listingType: ListingConcept;
  maxMonthlyRent: number | null;
  minBedrooms: number | null;
  verifiedOnly: boolean;
  onChangeListingType: (value: ListingConcept) => void;
  onChangeMaxRent: (value: number | null) => void;
  onChangeMinBedrooms: (value: number | null) => void;
  onChangeVerifiedOnly: (value: boolean) => void;
  onReset: () => void;
  onClose: () => void;
}

const RENT_LIMITS = [
  { label: 'Any', value: null },
  { label: '≤ ₦350k', value: 350000 },
  { label: '≤ ₦500k', value: 500000 },
  { label: '≤ ₦650k', value: 650000 },
];

const BEDROOM_OPTIONS = [
  { label: 'Any', value: null },
  { label: '2+', value: 2 },
  { label: '3+', value: 3 },
  { label: '4+', value: 4 },
];

export function FilterModal({
  isOpen,
  listingType,
  maxMonthlyRent,
  minBedrooms,
  verifiedOnly,
  onChangeListingType,
  onChangeMaxRent,
  onChangeMinBedrooms,
  onChangeVerifiedOnly,
  onReset,
  onClose,
}: FilterModalProps) {
  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title="Filter Properties"
      headerAction={
        <Pressable onPress={onReset} style={styles.resetBtn}>
          <RotateCcw size={13} color="#0D4A3E" />
          <Text style={styles.resetText}>Reset</Text>
        </Pressable>
      }
    >
      <View style={styles.body}>
        <View>
          <Text style={styles.sectionLabel}>Listing Type</Text>
          <View style={styles.grid4}>
            {LISTING_CONCEPTS.map((mode) => {
              const active = listingType === mode;
              return (
                <Pressable
                  key={mode}
                  onPress={() => onChangeListingType(mode)}
                  style={[styles.optionBtn, active && styles.optionBtnActive]}
                >
                  <Text
                    style={[styles.optionText, active && styles.optionTextActive]}
                  >
                    {mode === 'Sale' ? 'Buy' : mode}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View>
          <Text style={styles.sectionLabel}>Monthly Rent Budget (₦)</Text>
          <View style={styles.grid4}>
            {RENT_LIMITS.map((option) => {
              const active = maxMonthlyRent === option.value;
              return (
                <Pressable
                  key={option.label}
                  onPress={() => onChangeMaxRent(option.value)}
                  style={[styles.optionBtn, active && styles.optionBtnActive]}
                >
                  <Text
                    style={[styles.optionText, active && styles.optionTextActive]}
                  >
                    {option.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View>
          <Text style={styles.sectionLabel}>Bedrooms</Text>
          <View style={styles.grid4}>
            {BEDROOM_OPTIONS.map((option) => {
              const active = minBedrooms === option.value;
              return (
                <Pressable
                  key={option.label}
                  onPress={() => onChangeMinBedrooms(option.value)}
                  style={[styles.optionBtn, active && styles.optionBtnActive]}
                >
                  <Text
                    style={[styles.optionText, active && styles.optionTextActive]}
                  >
                    {option.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <Pressable
          onPress={() => onChangeVerifiedOnly(!verifiedOnly)}
          style={styles.toggleRow}
        >
          <Text style={styles.toggleLabel}>Verified listings only</Text>
          <View
            style={[
              styles.switchTrack,
              verifiedOnly ? styles.switchOn : styles.switchOff,
            ]}
          >
            <View style={styles.switchThumb} />
          </View>
        </Pressable>

        <Button fullWidth size="md" onPress={onClose}>
          Apply Filters
        </Button>
      </View>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  resetBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 6,
  },
  resetText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#0D4A3E',
  },
  body: {
    gap: 16,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  grid4: {
    flexDirection: 'row',
    gap: 8,
  },
  optionBtn: {
    flex: 1,
    height: 36,
    borderRadius: 12,
    backgroundColor: '#F4F6F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionBtnActive: {
    backgroundColor: '#0D4A3E',
  },
  optionText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#374151',
  },
  optionTextActive: {
    color: '#FFFFFF',
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: '#E2E8E5',
    backgroundColor: '#F9FAFB',
  },
  toggleLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#111827',
  },
  switchTrack: {
    width: 36,
    height: 20,
    borderRadius: 10,
    padding: 2,
    flexDirection: 'row',
    alignItems: 'center',
  },
  switchOn: {
    backgroundColor: '#0D4A3E',
    justifyContent: 'flex-end',
  },
  switchOff: {
    backgroundColor: '#CBD5E1',
    justifyContent: 'flex-start',
  },
  switchThumb: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
  },
});
