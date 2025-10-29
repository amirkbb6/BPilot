import { View, Text } from 'react-native';
import type { FitRecommendation } from '@/lib/fitFinder';

export const RecommendationCard = ({ result }: { result: FitRecommendation | null }) => {
  if (!result) return null;
  return (
    <View className="p-4 rounded-3xl bg-secondary/10 border border-secondary/30">
      <Text className="text-base font-semibold text-secondary mb-1">
        Taille recommandée: {result.size}
      </Text>
      <Text className="text-sm text-foreground-light dark:text-foreground-dark">{result.copy}</Text>
    </View>
  );
};
