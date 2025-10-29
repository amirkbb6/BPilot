import { useRouter } from 'expo-router';
import { SafeAreaView, ScrollView, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { Button } from '@/components/ui/Button';
import { useCartStore } from '@/lib/stores';
import { formatCurrency } from '@/lib/price';

export default function CartScreen() {
  const router = useRouter();
  const items = useCartStore((state) => state.items);
  const total = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const clear = useCartStore((state) => state.clear);

  return (
    <SafeAreaView className="flex-1 bg-background-light dark:bg-background-dark">
      <ScrollView className="flex-1 px-4 pt-12">
        <Text className="text-2xl font-semibold mb-4">Votre panier</Text>
        {items.length === 0 ? (
          <Text className="text-base">Panier vide pour le moment.</Text>
        ) : (
          <View className="gap-4">
            {items.map((item) => (
              <View key={item.product.id} className="flex-row gap-4">
                <View className="w-24 h-24 rounded-2xl overflow-hidden">
                  <Image source={item.product.images[0]} style={{ width: '100%', height: '100%' }} contentFit="cover" />
                </View>
                <View className="flex-1">
                  <Text className="text-base font-semibold">{item.product.title}</Text>
                  <Text className="text-sm text-foreground-light/60 dark:text-foreground-dark/60">
                    Quantité {item.quantity}
                  </Text>
                  <Text className="text-sm font-medium mt-1">{formatCurrency(item.product.price)}</Text>
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
      <View className="p-4 border-t border-foreground/10 bg-background-light/90 dark:bg-background-dark/90">
        <Text className="text-lg font-semibold mb-2">Total {formatCurrency(total)}</Text>
        <Text className="text-xs text-foreground-light/60 dark:text-foreground-dark/60 mb-2">Retours gratuits sous 14 jours (démo).</Text>
        <Button
          label="Passer au checkout"
          onPress={() => {
            router.push('/checkout');
          }}
        />
        <Button label="Vider" variant="ghost" onPress={clear} />
      </View>
    </SafeAreaView>
  );
}
