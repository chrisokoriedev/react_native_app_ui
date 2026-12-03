import { useRef, type ReactNode } from 'react';
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  disabled?: boolean;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'lg',
  fullWidth = false,
  disabled = false,
  onPress,
  style,
  children,
}: ButtonProps) {
  const scale = useRef(new Animated.Value(1)).current;

  const animateTo = (toValue: number) => {
    Animated.spring(scale, {
      toValue,
      useNativeDriver: true,
      speed: 40,
      bounciness: 4,
    }).start();
  };

  const containerStyle: ViewStyle[] = [
    styles.base,
    styles[`size_${size}`],
    styles[`variant_${variant}`],
  ];
  if (fullWidth) containerStyle.push(styles.fullWidth);
  if (disabled) containerStyle.push(styles.disabled);

  const isStringOnly =
    typeof children === 'string' || typeof children === 'number';

  return (
    <Animated.View
      style={[
        { transform: [{ scale }] },
        fullWidth ? styles.fullWidth : undefined,
      ]}
    >
      <Pressable
        disabled={disabled}
        onPress={onPress}
        onPressIn={() => !disabled && animateTo(0.97)}
        onPressOut={() => animateTo(1)}
        style={[...containerStyle, style]}
      >
        {isStringOnly ? (
          <Text
            style={[
              styles.textBase,
              styles[`textSize_${size}`],
              styles[`text_${variant}`],
            ]}
          >
            {children}
          </Text>
        ) : (
          <View style={styles.rowContent}>{children}</View>
        )}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullWidth: {
    width: '100%',
  },
  disabled: {
    opacity: 0.55,
  },
  size_sm: {
    height: 36,
    paddingHorizontal: 14,
    borderRadius: 11,
  },
  size_md: {
    height: 44,
    paddingHorizontal: 16,
    borderRadius: 13,
  },
  size_lg: {
    height: 50,
    paddingHorizontal: 20,
    borderRadius: 14,
  },
  variant_primary: {
    backgroundColor: '#0D4A3E',
    shadowColor: '#0D4A3E',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 4,
  },
  variant_secondary: {
    backgroundColor: '#EFF5F3',
  },
  variant_outline: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D8E0DD',
  },
  variant_ghost: {
    backgroundColor: 'transparent',
  },
  rowContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  textBase: {
    fontWeight: '600',
  },
  textSize_sm: { fontSize: 12 },
  textSize_md: { fontSize: 13 },
  textSize_lg: { fontSize: 14 },
  text_primary: { color: '#FFFFFF' },
  text_secondary: { color: '#0D4A3E' },
  text_outline: { color: '#111827' },
  text_ghost: { color: '#4B5563' },
});
