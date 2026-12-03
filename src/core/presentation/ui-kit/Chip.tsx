import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

interface ChipProps {
  active?: boolean;
  onPress?: () => void;
  children: ReactNode;
}

export function Chip({ active = false, onPress, children }: ChipProps) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.chip,
        active ? styles.chipActive : styles.chipInactive,
      ]}
    >
      <Text style={[styles.text, active ? styles.textActive : styles.textInactive]}>
        {children}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 99,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipActive: {
    backgroundColor: '#0D4A3E',
  },
  chipInactive: {
    backgroundColor: '#F4F6F5',
  },
  text: {
    fontSize: 12.5,
    fontWeight: '600',
  },
  textActive: {
    color: '#FFFFFF',
  },
  textInactive: {
    color: '#5B6561',
  },
});
