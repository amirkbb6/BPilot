import { useRouter } from 'expo-router';
import { SafeAreaView, ScrollView, Text, TextInput, View } from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import { Button } from '@/components/ui/Button';

type PaymentForm = {
  cardNumber: string;
  holder: string;
};

export default function PaymentScreen() {
  const router = useRouter();
  const { control, handleSubmit } = useForm<PaymentForm>({
    defaultValues: { cardNumber: '4242 4242 4242 4242', holder: 'Invitée Puriva' }
  });

  return (
    <SafeAreaView className="flex-1">
      <ScrollView className="flex-1 px-4 pt-12">
        <Text className="text-2xl font-semibold mb-4">Paiement simulé</Text>
        <Controller
          control={control}
          name="cardNumber"
          render={({ field: { onChange, value } }) => (
            <View className="mb-4">
              <Text className="text-sm font-medium mb-1">Numéro de carte</Text>
              <TextInput
                accessibilityLabel="Numéro de carte"
                value={value}
                onChangeText={onChange}
                className="border border-foreground/15 rounded-2xl px-4 py-3 text-base"
              />
            </View>
          )}
        />
        <Controller
          control={control}
          name="holder"
          render={({ field: { onChange, value } }) => (
            <View className="mb-4">
              <Text className="text-sm font-medium mb-1">Nom sur la carte</Text>
              <TextInput
                accessibilityLabel="Nom sur la carte"
                value={value}
                onChangeText={onChange}
                className="border border-foreground/15 rounded-2xl px-4 py-3 text-base"
              />
            </View>
          )}
        />
        <Text className="text-sm text-foreground-light/60 dark:text-foreground-dark/60">
          Vos données restent locales pour cette démo.
        </Text>
      </ScrollView>
      <View className="p-4">
        <Button label="Placer la commande" onPress={handleSubmit(() => router.push('/checkout/confirmation'))} />
      </View>
    </SafeAreaView>
  );
}
