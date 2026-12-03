import { Search, SlidersHorizontal } from 'lucide-react-native';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onOpenFilter: () => void;
  hasActiveFilters?: boolean;
}

export function SearchBar({
  value,
  onChange,
  onOpenFilter,
  hasActiveFilters = false,
}: SearchBarProps) {
  return (
    <View style={styles.row}>
      <View style={styles.inputBox}>
        <Search size={16} color="#9CA3AF" strokeWidth={2} />
        <TextInput
          value={value}
          onChangeText={onChange}
          placeholder="Search Ikoyi, Lekki, Maitama..."
          placeholderTextColor="#9CA3AF"
          style={styles.input}
          returnKeyType="search"
        />
      </View>

      <Pressable
        onPress={onOpenFilter}
        accessibilityLabel="Filter properties"
        style={styles.filterBtn}
      >
        <SlidersHorizontal size={17} color="#FFFFFF" strokeWidth={2} />
        {hasActiveFilters ? <View style={styles.badge} /> : null}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 20,
  },
  inputBox: {
    flex: 1,
    height: 44,
    borderRadius: 15,
    backgroundColor: '#F3F5F4',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    gap: 8,
  },
  input: {
    flex: 1,
    fontSize: 12.5,
    color: '#111827',
    height: '100%',
  },
  filterBtn: {
    width: 44,
    height: 44,
    borderRadius: 15,
    backgroundColor: '#0D4A3E',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#E09F3E',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
});
