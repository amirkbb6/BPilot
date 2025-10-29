import { useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { SafeAreaView, Text, View } from 'react-native';
import { Button } from '@/components/ui/Button';
import { onboardingIllustration } from '@/lib/media';

export default function OnboardingWelcome() {
  const router = useRouter();
  return (
    <SafeAreaView className="flex-1 justify-between p-6 bg-background-light dark:bg-background-dark">
      <View className="items-center mt-10">
        <Image
          source={onboardingIllustration}
          style={{ width: 220, height: 220 }}
          accessibilityLabel="Illustration Puriva"
        />
        <Text className="text-3xl font-semibold text-center mt-6 text-foreground-light dark:text-foreground-dark">
          Puriva Studio
        </Text>
        <Text className="text-base text-center text-foreground-light/70 dark:text-foreground-dark/70 mt-3">
          Des pièces athleisure pensées pour vos flows quotidiens.
        </Text>
      </View>
      <View className="gap-3">
        <Button label="Continuer" onPress={() => router.push('/onboarding/style-intent')} />
        <Button label="Passer" variant="ghost" onPress={() => router.back()} />
      </View>
    </SafeAreaView>
  );
}
