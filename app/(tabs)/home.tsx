import { useRouter } from 'expo-router';
import { FlashList } from '@shopify/flash-list';
import { useQuery } from '@tanstack/react-query';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { mockApi } from '@/lib/mockApi';
import { heroMedia, lookbookMedia } from '@/lib/media';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Skeleton } from '@/components/ui/Skeleton';
import { Badge } from '@/components/ui/Badge';
import { Price } from '@/components/commerce/Price';
import type { Product } from '@/app/_mock/types';

const Hero = ({ onCta }: { onCta: () => void }) => {
  return (
    <View className="rounded-3xl overflow-hidden mb-6">
      <Image
        source={heroMedia}
        accessibilityLabel="Visuel héro Puriva montrant une posture de yoga"
        style={{ width: '100%', aspectRatio: 16 / 9 }}
        contentFit="cover"
      />
      <View className="absolute inset-0 bg-black/30" accessibilityElementsHidden pointerEvents="none" />
      <View className="absolute bottom-6 left-6 right-6">
        <Text className="text-3xl font-semibold text-white mb-3">Unleash Your Flow</Text>
        <Pressable accessibilityRole="button" className="bg-primary rounded-full px-6 py-3 self-start" onPress={onCta}>
          <Text className="text-white text-base font-semibold">Shop New Arrivals</Text>
        </Pressable>
      </View>
    </View>
  );
};

const ProductCard = ({ product, onPress }: { product: Product; onPress: () => void }) => (
  <Pressable
    onPress={onPress}
    accessibilityRole="button"
    accessibilityLabel={`Découvrir ${product.title}`}
    className="w-[220px] mr-4"
  >
    <View className="rounded-3xl overflow-hidden mb-3">
      <Image source={product.images[0]} style={{ width: 220, height: 260 }} contentFit="cover" />
    </View>
    <View className="gap-2">
      <Text className="text-base font-semibold text-foreground-light dark:text-foreground-dark">
        {product.title}
      </Text>
      <View className="flex-row gap-2">
        {product.tags.slice(0, 2).map((tag) => (
          <Badge key={tag} label={tag} />
        ))}
      </View>
      <Price product={product} />
    </View>
  </Pressable>
);

export default function HomeScreen() {
  const router = useRouter();
  const { data, isLoading } = useQuery({ queryKey: ['catalog'], queryFn: () => mockApi.getCatalog() });

  if (isLoading || !data) {
    return (
      <ScrollView contentInsetAdjustmentBehavior="automatic" className="flex-1 px-4 pt-12">
        <Skeleton height={300} />
        <View className="mt-6 gap-4">
          <Skeleton height={200} />
          <Skeleton height={200} />
        </View>
      </ScrollView>
    );
  }

  const bestsellers = data.slice(0, 3);

  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" className="flex-1 px-4 pt-12">
      <Hero onCta={() => router.push('/(tabs)/catalog')} />
      <View className="flex-row items-center justify-between bg-muted-light dark:bg-muted-dark px-4 py-3 rounded-3xl mb-6">
        {['Fit Guarantee 14j', 'Livraison UE', 'Matières responsables'].map((usp) => (
          <Text key={usp} className="text-xs font-medium text-foreground-light dark:text-foreground-dark">
            {usp}
          </Text>
        ))}
      </View>
      <SectionHeader title="Capsules en vedette" subtitle="Sélection éditoriale" />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-8">
        <View className="flex-row">
          {data.map((product) => (
            <ProductCard key={product.id} product={product} onPress={() => router.push(`/product/${product.slug}`)} />
          ))}
        </View>
      </ScrollView>
      <SectionHeader title="Meilleures ventes" />
      <FlashList
        data={bestsellers}
        estimatedItemSize={260}
        horizontal
        renderItem={({ item }) => (
          <ProductCard product={item} onPress={() => router.push(`/product/${item.slug}`)} />
        )}
        showsHorizontalScrollIndicator={false}
      />
      <SectionHeader title="Lookbook" subtitle="Capsules shoppables" />
      <Pressable
        accessibilityRole="button"
        className="rounded-3xl overflow-hidden mb-16"
        onPress={() => router.push('/lookbooks')}
      >
        <Image
          source={lookbookMedia.city}
          style={{ width: '100%', height: 220 }}
          contentFit="cover"
        />
      </Pressable>
      <View className="mb-12 mt-6 p-4 rounded-3xl border border-foreground-light/10 dark:border-foreground-dark/10">
        <Text className="text-xs text-foreground-light/60 dark:text-foreground-dark/60">Ce site mobile utilise uniquement des cookies mock pour la démo.</Text>
      </View>
    </ScrollView>
  );
}
