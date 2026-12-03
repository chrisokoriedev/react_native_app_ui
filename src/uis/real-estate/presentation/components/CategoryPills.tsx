import { ScrollView, StyleSheet } from 'react-native';
import { Chip } from '@core/presentation/ui-kit';
import {
  PROPERTY_CATEGORIES,
  type PropertyCategory,
} from '../../domain/value-objects/PropertyCategory';

interface CategoryPillsProps {
  selected: PropertyCategory | 'All';
  onSelect: (category: PropertyCategory | 'All') => void;
}

export function CategoryPills({ selected, onSelect }: CategoryPillsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      {PROPERTY_CATEGORIES.map((category) => {
        const isActive = selected === category;
        return (
          <Chip
            key={category}
            active={isActive}
            onPress={() => onSelect(isActive ? 'All' : category)}
          >
            {category}
          </Chip>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    paddingHorizontal: 20,
    gap: 8,
    alignItems: 'center',
  },
});
