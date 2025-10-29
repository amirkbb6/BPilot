import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { useOnboardingStore } from '@/lib/stores';

export default function Index() {
  const router = useRouter();
  const completed = useOnboardingStore((state) => state.completed);

  useEffect(() => {
    if (completed) {
      router.replace('/(tabs)/home');
    } else {
      router.replace('/onboarding/welcome');
    }
  }, [completed, router]);

  return (
    <View className="flex-1 items-center justify-center">
      <ActivityIndicator />
    </View>
  );
}
