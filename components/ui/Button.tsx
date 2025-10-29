import { memo } from 'react';
import { Pressable, Text } from 'react-native';
import Animated, { useAnimatedStyle, withSpring } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type ButtonProps = {
  label: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  accessibilityLabel?: string;
};

export const Button = memo(({ label, onPress, variant = 'primary', accessibilityLabel }: ButtonProps) => {
  const animated = useAnimatedStyle(() => ({
    transform: [{ scale: withSpring(1) }]
  }));
  const background =
    variant === 'primary'
      ? 'bg-primary'
      : variant === 'secondary'
        ? 'bg-secondary'
        : 'bg-transparent border border-foreground-light/20 dark:border-foreground-dark/20';
  const textColor =
    variant === 'ghost'
      ? 'text-foreground-light dark:text-foreground-dark'
      : 'text-white';
  return (
    <AnimatedPressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      className={`rounded-3xl px-5 py-3 items-center justify-center ${background}`}
      style={animated}
      onPress={() => {
        Haptics.selectionAsync();
        onPress?.();
      }}
    >
      <Text className={`font-semibold text-base ${textColor}`}>{label}</Text>
    </AnimatedPressable>
  );
});
