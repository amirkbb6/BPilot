import { useRouter } from 'expo-router';
import { SafeAreaView, Text, View } from 'react-native';
import { Button } from '@/components/ui/Button';

export default function NotificationsScreen() {
  const router = useRouter();
  return (
    <SafeAreaView className="flex-1 justify-between p-6">
      <View className="mt-12">
        <Text className="text-3xl font-semibold mb-4">Notifications inspirantes</Text>
        <Text className="text-base text-foreground-light/70 dark:text-foreground-dark/70">
          Nous vous enverrons (en démo) des rappels de capsule et astuces de pratique.
        </Text>
      </View>
      <View className="gap-3">
        <Button label="Autoriser (mock)" onPress={() => router.push('/onboarding/create-profile')} />
        <Button label="Plus tard" variant="ghost" onPress={() => router.push('/onboarding/create-profile')} />
      </View>
    </SafeAreaView>
  );
}
