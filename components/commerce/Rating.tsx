import { View, Text } from 'react-native';
import { Star } from 'lucide-react-native';

export const Rating = ({ value, count }: { value: number; count?: number }) => (
  <View className="flex-row items-center gap-1">
    <Star size={16} color="#FACC15" fill="#FACC15" accessibilityLabel={`Note ${value}`} />
    <Text className="text-sm text-foreground-light dark:text-foreground-dark">{value.toFixed(1)}</Text>
    {count ? (
      <Text className="text-xs text-foreground-light/60 dark:text-foreground-dark/60">({count})</Text>
    ) : null}
  </View>
);
