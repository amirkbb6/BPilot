import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView, ScrollView, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { useQuery } from '@tanstack/react-query';
import { mockApi } from '@/lib/mockApi';
import { Button } from '@/components/ui/Button';

export default function LookbookDetail() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const router = useRouter();
  const { data } = useQuery({ queryKey: ['db'], queryFn: () => mockApi.getDb() });
  const lookbook = data?.lookbooks.find((item) => item.id === slug);

  if (!lookbook || !data) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center">
        <Text>Chargement...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1">
      <ScrollView className="flex-1 px-4 pt-12">
        <Text className="text-2xl font-semibold mb-4">{lookbook.title}</Text>
        <View className="rounded-3xl overflow-hidden mb-4">
          <Image source={lookbook.cover} style={{ height: 320, width: '100%' }} contentFit="cover" />
        </View>
        <View className="gap-4">
          {lookbook.items.map((item) => {
            const product = data.products.find((p) => p.id === item.productId);
            return (
              <View
                key={item.productId}
                className="p-4 rounded-3xl border border-foreground-light/10 dark:border-foreground-dark/10"
              >
                <Text className="text-base font-semibold mb-2">{item.copy}</Text>
                {product ? (
                  <Button
                    label="Voir le produit"
                    variant="secondary"
                    onPress={() => router.push(`/product/${product.slug}`)}
                  />
                ) : null}
              </View>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
