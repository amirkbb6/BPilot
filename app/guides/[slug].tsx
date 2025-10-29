import { useLocalSearchParams } from 'expo-router';
import { SafeAreaView, ScrollView, Text, View } from 'react-native';
import { guides, type GuideSlug } from '@/lib/guides';

export default function GuideDetail() {
  const params = useLocalSearchParams<{ slug: GuideSlug }>();
  const guide = guides[params.slug ?? 'size-guide'];

  return (
    <SafeAreaView className="flex-1">
      <ScrollView className="flex-1 px-4 pt-12">
        <Text className="text-2xl font-semibold mb-4">{guide.title}</Text>
        <View className="gap-3">
          {guide.content.map((paragraph, index) => (
            <Text key={index} className="text-base leading-6 text-foreground-light/80 dark:text-foreground-dark/80">
              {paragraph}
            </Text>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
