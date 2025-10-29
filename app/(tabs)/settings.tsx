import { ScrollView, Text, View, Switch } from 'react-native';
import { useSettingsStore, useProfileStore } from '@/lib/stores';
import { Button } from '@/components/ui/Button';
import { mockApi } from '@/lib/mockApi';

export default function SettingsScreen() {
  const theme = useSettingsStore((state) => state.theme);
  const setTheme = useSettingsStore((state) => state.setTheme);
  const locale = useSettingsStore((state) => state.locale);
  const setLocale = useSettingsStore((state) => state.setLocale);
  const dev = useSettingsStore((state) => state.dev);
  const setDevSettings = useSettingsStore((state) => state.setDevSettings);
  const profile = useProfileStore((state) => state.profile);

  return (
    <ScrollView className="flex-1 px-4 pt-12">
      <Text className="text-2xl font-semibold mb-4">Réglages</Text>
      <View className="mb-6">
        <Text className="text-sm font-medium mb-2">Thème</Text>
        {(['light', 'dark', 'system'] as const).map((option) => (
          <View key={option} className="flex-row items-center justify-between mb-3">
            <Text className="text-base">{option}</Text>
            <Switch value={theme === option} onValueChange={() => setTheme(option)} />
          </View>
        ))}
      </View>
      <View className="mb-6">
        <Text className="text-sm font-medium mb-2">Langue</Text>
        {(['fr-BE', 'en'] as const).map((lang) => (
          <View key={lang} className="flex-row items-center justify-between mb-3">
            <Text className="text-base">{lang === 'fr-BE' ? 'Français (BE)' : 'English'}</Text>
            <Switch value={locale === lang} onValueChange={() => setLocale(lang)} />
          </View>
        ))}
      </View>
      <View className="mb-6">
        <Text className="text-sm font-medium mb-2">Outils développeur</Text>
        <View className="flex-row items-center justify-between mb-3">
          <Text>Simuler erreurs réseau</Text>
          <Switch
            value={dev.shouldError}
            onValueChange={(value) => {
              setDevSettings({ shouldError: value });
              mockApi.configure({ shouldError: value });
            }}
          />
        </View>
        <View className="flex-row items-center justify-between mb-3">
          <Text>Latence ({dev.latency}ms)</Text>
          <Switch
            value={dev.latency > 400}
            onValueChange={(value) => {
              const latency = value ? 800 : 200;
              setDevSettings({ latency });
              mockApi.configure({ latency });
            }}
          />
        </View>
        <Button
          label="Réinitialiser la base mock"
          onPress={async () => {
            await mockApi.reset();
          }}
        />
      </View>
      <View className="mb-6">
        <Text className="text-sm font-medium mb-2">Profil local</Text>
        <Text className="text-base">{profile?.name ?? 'Invitée Puriva'}</Text>
        <Text className="text-sm text-foreground-light/70 dark:text-foreground-dark/70">
          Wishlist: {profile?.wishlist.length ?? 0} articles
        </Text>
      </View>
    </ScrollView>
  );
}
