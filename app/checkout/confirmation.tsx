import { useRouter } from 'expo-router';
import { SafeAreaView, Text, View } from 'react-native';
import { Button } from '@/components/ui/Button';
import { useMemo, useEffect } from 'react';
import { useCartStore } from '@/lib/stores';

const generateOrderId = () => `PUR-${Math.floor(100000 + Math.random() * 900000)}`;

export default function ConfirmationScreen() {
  const router = useRouter();
  const orderId = useMemo(generateOrderId, []);
  const clear = useCartStore((state) => state.clear);
  useEffect(() => {
    clear();
  }, [clear]);

  return (
    <SafeAreaView className="flex-1 items-center justify-center px-6">
      <View className="items-center gap-3">
        <Text className="text-3xl font-semibold">Commande démo passée</Text>
        <Text className="text-base text-foreground-light/70 dark:text-foreground-dark/70">
          Numéro de commande {orderId}
        </Text>
        <Button label="Retour à l'accueil" onPress={() => router.replace('/(tabs)/home')} />
      </View>
    </SafeAreaView>
  );
}
