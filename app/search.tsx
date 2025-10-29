import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { SafeAreaView, ScrollView, Text, TextInput, View, Pressable } from 'react-native';
import { mockApi } from '@/lib/mockApi';
import type { Product } from '@/app/_mock/types';
import { guides } from '@/lib/guides';

export default function SearchScreen() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [guideMatches, setGuideMatches] = useState<Array<{ slug: string; title: string }>>([]);
  const [recent, setRecent] = useState<string[]>([]);

  useEffect(() => {
    const fetchResults = async () => {
      const catalog = await mockApi.getCatalog();
      const uniqueCategories = Array.from(new Set(catalog.map((product) => product.category)));
      if (!query) {
        setResults(catalog.slice(0, 3));
        setCategories(uniqueCategories.slice(0, 3));
        setGuideMatches(Object.entries(guides).map(([slug, guide]) => ({ slug, title: guide.title })).slice(0, 2));
      } else {
        const q = query.toLowerCase();
        setResults(catalog.filter((product) => product.title.toLowerCase().includes(q)));
        setCategories(uniqueCategories.filter((cat) => cat.toLowerCase().includes(q)));
        setGuideMatches(
          Object.entries(guides)
            .filter(([, guide]) => guide.title.toLowerCase().includes(q))
            .map(([slug, guide]) => ({ slug, title: guide.title }))
        );
      }
    };
    fetchResults();
  }, [query]);

  return (
    <SafeAreaView className="flex-1">
      <ScrollView className="flex-1 px-4 pt-12">
        <TextInput
          accessibilityLabel="Rechercher"
          value={query}
          onChangeText={setQuery}
          placeholder="Rechercher un produit"
          className="border border-foreground-light/15 dark:border-foreground-dark/15 rounded-3xl px-5 py-4 text-base mb-6"
        />
        {recent.length > 0 ? (
          <View className="mb-6">
            <Text className="text-sm font-medium mb-2">Recherches récentes</Text>
            <View className="flex-row flex-wrap gap-2">
              {recent.map((item) => (
                <Pressable key={item} className="px-4 py-2 bg-muted-light rounded-full" onPress={() => setQuery(item)}>
                  <Text>{item}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        ) : null}
        <Text className="text-sm font-medium mb-3">
          {query ? 'Produits suggérés' : 'À découvrir'}
        </Text>
        <View className="gap-4 mb-8">
          {results.map((product) => (
            <Pressable
              key={product.id}
              className="p-4 rounded-3xl border border-foreground-light/10 dark:border-foreground-dark/10"
              onPress={() => {
                setRecent((prev) => [product.title, ...prev.filter((i) => i !== product.title)].slice(0, 5));
                router.push(`/product/${product.slug}`);
              }}
            >
              <Text className="text-base font-semibold">{product.title}</Text>
              <Text className="text-sm text-foreground-light/60 dark:text-foreground-dark/60">
                {product.category}
              </Text>
            </Pressable>
          ))}
        </View>
        <Text className="text-sm font-medium mb-3">Catégories</Text>
        <View className="flex-row flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <View key={cat} className="px-4 py-2 rounded-full border border-foreground-light/15 dark:border-foreground-dark/15">
              <Text>{cat}</Text>
            </View>
          ))}
        </View>
        <Text className="text-sm font-medium mb-3">Guides</Text>
        <View className="gap-3 mb-16">
          {guideMatches.map((guide) => (
            <Pressable
              key={guide.slug}
              className="p-4 rounded-3xl border border-foreground-light/10 dark:border-foreground-dark/10"
              onPress={() => router.push(`/guides/${guide.slug}`)}
            >
              <Text className="text-base font-semibold">{guide.title}</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
