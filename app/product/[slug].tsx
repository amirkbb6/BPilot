import { useLocalSearchParams, useRouter } from 'expo-router';
import { ScrollView, Text, View, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { useQuery } from '@tanstack/react-query';
import { mockApi } from '@/lib/mockApi';
import { AddToCartButton } from '@/components/commerce/AddToCartButton';
import { VariantPicker } from '@/components/commerce/VariantPicker';
import { Price } from '@/components/commerce/Price';
import { FitFinderForm } from '@/components/fit/FitFinderForm';
import { RecommendationCard } from '@/components/fit/RecommendationCard';
import { useEffect, useMemo, useState } from 'react';
import type { FitRecommendation } from '@/lib/fitFinder';
import { Rating } from '@/components/commerce/Rating';

export default function ProductDetail() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const router = useRouter();
  const [size, setSize] = useState<string | undefined>();
  const [fit, setFit] = useState<FitRecommendation | null>(null);
  const { data: product } = useQuery({ queryKey: ['product', slug], queryFn: () => mockApi.getProduct(slug) });
  const { data: reviews } = useQuery({
    queryKey: ['reviews', product?.id],
    queryFn: () => (product ? mockApi.getReviews(product.id) : Promise.resolve([])),
    enabled: Boolean(product)
  });
  const { data: db } = useQuery({ queryKey: ['db'], queryFn: () => mockApi.getDb() });

  if (!product) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text>Chargement…</Text>
      </View>
    );
  }

  const complements = db?.products.filter((item) => item.id !== product.id).slice(0, 2) ?? [];
  const motionFrames = useMemo(
    () => (product.motion.frames.length ? product.motion.frames : product.images),
    [product]
  );
  const [frameIndex, setFrameIndex] = useState(0);

  useEffect(() => {
    setFrameIndex(0);
    if (motionFrames.length <= 1) {
      return;
    }
    const id = setInterval(
      () => setFrameIndex((current) => (current + 1) % motionFrames.length),
      1600
    );
    return () => clearInterval(id);
  }, [motionFrames]);

  return (
    <ScrollView className="flex-1" contentInsetAdjustmentBehavior="automatic">
      <View className="rounded-b-3xl overflow-hidden">
        <Image source={product.images[0]} style={{ width: '100%', height: 400 }} contentFit="cover" />
      </View>
      <View className="px-4 py-6 gap-5">
        <View className="flex-row items-center justify-between">
          <View>
            <Text className="text-2xl font-semibold text-foreground-light dark:text-foreground-dark">
              {product.title}
            </Text>
            <Text className="text-sm text-foreground-light/60 dark:text-foreground-dark/60">
              {product.category}
            </Text>
          </View>
          <Rating value={product.rating} count={reviews?.length} />
        </View>
        <Price product={product} />
        <Text className="text-base leading-6 text-foreground-light/80 dark:text-foreground-dark/80">
          {product.description}
        </Text>
        <VariantPicker product={product} selectedSize={size} onSelectSize={setSize} />
        <AddToCartButton product={product} />
        <View className="gap-3">
          <Text className="text-lg font-semibold">Voir en mouvement</Text>
          <View className="rounded-3xl overflow-hidden bg-black">
            <Image
              source={motionFrames[frameIndex]}
              style={{ width: '100%', height: 260 }}
              contentFit="cover"
              accessibilityLabel={product.motion.alt}
            />
            {motionFrames.length > 1 ? (
              <View className="absolute bottom-3 right-4 flex-row gap-1">
                {motionFrames.map((frame, index) => (
                  <View
                    key={`${product.id}-frame-${index}`}
                    className={`h-2 w-2 rounded-full ${index === frameIndex ? 'bg-white' : 'bg-white/40'}`}
                    accessibilityElementsHidden
                  />
                ))}
              </View>
            ) : null}
          </View>
          <Text className="text-xs text-foreground-light/60 dark:text-foreground-dark/60">
            {product.motion.alt}
          </Text>
        </View>
        <View>
          <Text className="text-lg font-semibold mb-3">Fiche technique</Text>
          {Object.entries(product.specs).map(([key, value]) => (
            <View key={key} className="flex-row justify-between mb-2">
              <Text className="text-sm font-medium text-foreground-light dark:text-foreground-dark">
                {key}
              </Text>
              <Text className="text-sm text-foreground-light/70 dark:text-foreground-dark/70">{String(value)}</Text>
            </View>
          ))}
        </View>
        <View className="gap-3">
          <Text className="text-lg font-semibold">Fit Finder</Text>
          <FitFinderForm onResult={setFit} />
          <RecommendationCard result={fit} />
        </View>
        <View className="gap-3">
          <Text className="text-lg font-semibold">Compléter le look</Text>
          {complements.map((item) => (
            <View
              key={item.id}
              className="flex-row items-center justify-between p-4 rounded-3xl border border-foreground-light/10 dark:border-foreground-dark/10"
            >
              <Text className="text-base font-semibold">{item.title}</Text>
              <Pressable
                accessibilityRole="button"
                onPress={() => router.push(`/product/${item.slug}`)}
                className="px-3 py-2 rounded-full bg-muted-light dark:bg-muted-dark"
              >
                <Text className="text-sm font-medium">Voir</Text>
              </Pressable>
            </View>
          ))}
        </View>
        <View className="gap-3">
          <Text className="text-lg font-semibold">Avis communauté</Text>
          {reviews?.map((review) => (
            <View key={review.id} className="p-4 rounded-3xl bg-muted-light dark:bg-muted-dark">
              <Text className="text-sm font-semibold">{review.author}</Text>
              <Text className="text-xs text-foreground-light/60 dark:text-foreground-dark/60 mb-2">
                {review.date}
              </Text>
              <Text className="text-sm text-foreground-light dark:text-foreground-dark">{review.text}</Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}
