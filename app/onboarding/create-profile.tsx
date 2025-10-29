import { useRouter } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { SafeAreaView, Text, TextInput, View } from 'react-native';
import { Button } from '@/components/ui/Button';
import { useOnboardingStore, useProfileStore } from '@/lib/stores';

type FormValues = {
  name: string;
  email?: string;
};

export default function CreateProfileScreen() {
  const router = useRouter();
  const { control, handleSubmit } = useForm<FormValues>({
    defaultValues: { name: 'Invitée Puriva', email: '' }
  });
  const setProfile = useProfileStore((state) => state.setProfile);
  const complete = useOnboardingStore((state) => state.complete);

  return (
    <SafeAreaView className="flex-1 justify-between p-6">
      <View className="mt-12 gap-4">
        <Text className="text-3xl font-semibold">Créons votre profil local</Text>
        <Controller
          control={control}
          name="name"
          rules={{ required: true }}
          render={({ field: { onChange, value } }) => (
            <View>
              <Text className="text-sm font-medium mb-1">Prénom</Text>
              <TextInput
                accessibilityLabel="Votre prénom"
                value={value}
                onChangeText={onChange}
                className="border border-foreground/15 rounded-2xl px-4 py-3 text-base"
              />
            </View>
          )}
        />
        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, value } }) => (
            <View>
              <Text className="text-sm font-medium mb-1">Email (optionnel)</Text>
              <TextInput
                accessibilityLabel="Votre email"
                value={value}
                onChangeText={onChange}
                keyboardType="email-address"
                className="border border-foreground/15 rounded-2xl px-4 py-3 text-base"
              />
            </View>
          )}
        />
      </View>
      <Button
        label="Entrer dans Puriva"
        onPress={handleSubmit(async (values) => {
          await setProfile({ id: 'user-default', wishlist: [], name: values.name, email: values.email });
          await complete();
          router.replace('/(tabs)/home');
        })}
      />
    </SafeAreaView>
  );
}
