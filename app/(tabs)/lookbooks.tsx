import { useRouter } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { mockApi } from '@/lib/mockApi';
import { Skeleton } from '@/components/ui/Skeleton';

export default function LookbooksScreen() {
  const router = useRouter();
  const { data, isLoading } = useQuery({ queryKey: ['db'], queryFn: () => mockApi.getDb() });

  if (isLoading || !data) {
    return (
      <ScrollView className="flex-1 px-4 pt-12">
        <Skeleton height={220} />
      </ScrollView>
    );
  }

  return (
    <ScrollView className="flex-1 px-4 pt-12">
      <Text className="text-2xl font-semibold mb-4">Lookbooks shoppables</Text>
      {data.lookbooks.map((lookbook) => (
        <Pressable
          key={lookbook.id}
          accessibilityRole="button"
          className="mb-6"
          onPress={() => router.push(`/lookbooks/${lookbook.id}`)}
        >
          <View className="rounded-3xl overflow-hidden">
            <Image source={lookbook.cover} style={{ height: 240, width: '100%' }} contentFit="cover" />
          </View>
          <Text className="text-lg font-semibold mt-2 text-foreground-light dark:text-foreground-dark">
            {lookbook.title}
          </Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}
