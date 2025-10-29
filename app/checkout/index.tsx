import { useRouter } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { SafeAreaView, ScrollView, Text, TextInput, View } from 'react-native';
import { Button } from '@/components/ui/Button';

type AddressForm = {
  fullName: string;
  street: string;
  city: string;
  postalCode: string;
};

export default function CheckoutAddress() {
  const router = useRouter();
  const { control, handleSubmit } = useForm<AddressForm>({
    defaultValues: {
      fullName: 'Invitée Puriva',
      street: '12 Rue du Flow',
      city: 'Bruxelles',
      postalCode: '1000'
    }
  });

  return (
    <SafeAreaView className="flex-1">
      <ScrollView className="flex-1 px-4 pt-12">
        <Text className="text-2xl font-semibold mb-4">Adresse de livraison</Text>
        {(['fullName', 'street', 'city', 'postalCode'] as const).map((field) => (
          <Controller
            key={field}
            control={control}
            name={field}
            render={({ field: { onChange, value } }) => (
              <View className="mb-4">
                <Text className="text-sm font-medium mb-1">
                  {field === 'fullName'
                    ? 'Nom complet'
                    : field === 'street'
                      ? 'Adresse'
                      : field === 'city'
                        ? 'Ville'
                        : 'Code postal'}
                </Text>
                <TextInput
                  accessibilityLabel={field}
                  value={value}
                  onChangeText={onChange}
                  className="border border-foreground/15 rounded-2xl px-4 py-3 text-base"
                />
              </View>
            )}
          />
        ))}
      </ScrollView>
      <View className="p-4">
        <Button label="Continuer" onPress={handleSubmit(() => router.push('/checkout/shipping'))} />
      </View>
    </SafeAreaView>
  );
}
