import { useRouter } from 'expo-router';
import { SafeAreaView, ScrollView, Text, View, Pressable } from 'react-native';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';

const shippingOptions = [
  { id: 'express', title: 'Express EU', delay: '1-2 jours', price: '9€' },
  { id: 'standard', title: 'Standard', delay: '3-4 jours', price: 'Offert' }
];

export default function ShippingScreen() {
  const router = useRouter();
  const [selected, setSelected] = useState('standard');

  return (
    <SafeAreaView className="flex-1">
      <ScrollView className="flex-1 px-4 pt-12">
        <Text className="text-2xl font-semibold mb-4">Livraison</Text>
        <View className="gap-4">
          {shippingOptions.map((option) => (
            <Pressable
              key={option.id}
              accessibilityRole="button"
              onPress={() => setSelected(option.id)}
              className={`p-4 rounded-3xl border ${selected === option.id ? 'border-primary bg-primary/10' : 'border-foreground/10'}`}
            >
              <Text className="text-lg font-semibold">{option.title}</Text>
              <Text className="text-sm text-foreground-light/60 dark:text-foreground-dark/60">
                {option.delay} · {option.price}
              </Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
      <View className="p-4">
        <Button label="Paiement" onPress={() => router.push('/checkout/payment')} />
      </View>
    </SafeAreaView>
  );
}
