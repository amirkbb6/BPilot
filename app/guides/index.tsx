import { useRouter } from 'expo-router';
import { SafeAreaView, ScrollView, Text, View, Pressable } from 'react-native';
import { guides } from '@/lib/guides';

export default function GuidesIndex() {
  const router = useRouter();
  return (
    <SafeAreaView className="flex-1">
      <ScrollView className="flex-1 px-4 pt-12">
        <Text className="text-2xl font-semibold mb-4">Guides Puriva</Text>
        <View className="gap-3">
          {Object.entries(guides).map(([slug, guide]) => (
            <Pressable
              key={slug}
              accessibilityRole="button"
              className="p-4 rounded-3xl border border-foreground/10"
              onPress={() => router.push(`/guides/${slug}`)}
            >
              <Text className="text-base font-semibold">{guide.title}</Text>
              <Text className="text-sm text-foreground-light/60 dark:text-foreground-dark/60">
                {guide.content[0]}
              </Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
