import { useRouter } from 'expo-router';
import { FlashList } from '@shopify/flash-list';
import { useQuery } from '@tanstack/react-query';
import { Pressable, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { mockApi } from '@/lib/mockApi';
import { Skeleton } from '@/components/ui/Skeleton';
import { Price } from '@/components/commerce/Price';
import type { Product } from '@/app/_mock/types';
import { Badge } from '@/components/ui/Badge';

const FilterChip = ({ label }: { label: string }) => (
  <Pressable
    className="px-4 py-2 rounded-full border border-foreground-light/15 dark:border-foreground-dark/15 mr-3 mb-3"
    accessibilityRole="button"
  >
    <Text className="text-sm text-foreground-light dark:text-foreground-dark">{label}</Text>
  </Pressable>
);

const ProductRow = ({ product, onPress }: { product: Product; onPress: () => void }) => (
  <Pressable accessibilityRole="button" onPress={onPress} className="flex-row gap-4 mb-5">
    <View className="rounded-2xl overflow-hidden w-28 h-32">
      <Image source={product.images[0]} contentFit="cover" style={{ width: '100%', height: '100%' }} />
      <View className="absolute top-2 left-2">
        <Badge label={product.tags[0] ?? 'Puriva'} />
      </View>
    </View>
    <View className="flex-1 gap-2">
      <Text className="text-base font-semibold text-foreground-light dark:text-foreground-dark">
        {product.title}
      </Text>
      <Text className="text-sm text-foreground-light/70 dark:text-foreground-dark/70">
        {product.description.slice(0, 90)}…
      </Text>
      <Price product={product} />
    </View>
  </Pressable>
);

export default function CatalogScreen() {
  const router = useRouter();
  const { data, isLoading } = useQuery({ queryKey: ['catalog'], queryFn: () => mockApi.getCatalog() });

  if (isLoading || !data) {
    return (
      <View className="flex-1 px-4 pt-12">
        <Skeleton height={48} />
        <Skeleton height={96} />
      </View>
    );
  }

  return (
    <View className="flex-1 pt-12">
      <Text className="text-2xl font-semibold mb-4 px-4">Catalogue Puriva</Text>
      <FlashList
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 80 }}
        data={data}
        renderItem={({ item }) => (
          <ProductRow product={item} onPress={() => router.push(`/product/${item.slug}`)} />
        )}
        ItemSeparatorComponent={() => (
          <View className="h-px bg-foreground-light/5 dark:bg-foreground-dark/5" />
        )}
        estimatedItemSize={110}
        ListHeaderComponent={() => (
          <View>
            <View className="flex-row flex-wrap mb-6">
              {['Taille EU', 'Couleur', 'Opacity', 'Support', 'Matériaux', 'Compression'].map((filter) => (
                <FilterChip key={filter} label={filter} />
              ))}
            </View>
            <View className="flex-row items-center justify-between mb-4">
              <Text className="text-sm text-foreground-light/60 dark:text-foreground-dark/60">
                Trier par : Nouveautés
              </Text>
              <Pressable accessibilityRole="button">
                <Text className="text-sm text-primary font-medium">Changer</Text>
              </Pressable>
            </View>
          </View>
        )}
      />
    </View>
  );
}
