import { Tabs } from 'expo-router';
import { Heart, Home, Layers, Settings } from 'lucide-react-native';
import { useColorTheme } from '@/hooks/useColorTheme';

export default function TabsLayout() {
  const theme = useColorTheme();
  const isDark = theme === 'dark';
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#8A7CFF',
        tabBarInactiveTintColor: isDark ? '#94A3B8' : '#64748B',
        headerShown: false,
        tabBarStyle: {
          backgroundColor: isDark ? '#0B1424' : '#FFFFFF',
          borderTopWidth: 0,
          paddingVertical: 10
        }
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Accueil',
          tabBarIcon: ({ color, size }) => <Home color={color} size={size} accessibilityLabel="Accueil" />
        }}
      />
      <Tabs.Screen
        name="catalog"
        options={{
          title: 'Catalogue',
          tabBarIcon: ({ color, size }) => <Layers color={color} size={size} accessibilityLabel="Catalogue" />
        }}
      />
      <Tabs.Screen
        name="lookbooks"
        options={{
          title: 'Lookbooks',
          tabBarIcon: ({ color, size }) => <Heart color={color} size={size} accessibilityLabel="Lookbooks" />
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Réglages',
          tabBarIcon: ({ color, size }) => <Settings color={color} size={size} accessibilityLabel="Réglages" />
        }}
      />
    </Tabs>
  );
}
