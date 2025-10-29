import { View, Text } from 'react-native';

export const SectionHeader = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <View className="flex-row items-center justify-between mb-3">
    <View>
      <Text className="text-lg font-semibold text-foreground-light dark:text-foreground-dark">
        {title}
      </Text>
      {subtitle ? (
        <Text className="text-sm text-foreground-light/60 dark:text-foreground-dark/60">{subtitle}</Text>
      ) : null}
    </View>
  </View>
);
