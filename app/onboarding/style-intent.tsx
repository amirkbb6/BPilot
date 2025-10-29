import { useRouter } from 'expo-router';
import { SafeAreaView, Text, View } from 'react-native';
import { Button } from '@/components/ui/Button';

const intents = ['Yoga dynamique', 'Pilates contrôle', 'Recovery douce'];

export default function StyleIntentScreen() {
  const router = useRouter();
  return (
    <SafeAreaView className="flex-1 justify-between p-6">
      <View className="mt-12">
        <Text className="text-3xl font-semibold mb-6">Votre pratique préférée ?</Text>
        <View className="gap-3">
          {intents.map((intent) => (
            <Button key={intent} label={intent} onPress={() => router.push('/onboarding/notifications')} />
          ))}
        </View>
      </View>
      <Button label="Passer" variant="ghost" onPress={() => router.push('/onboarding/notifications')} />
    </SafeAreaView>
  );
}
