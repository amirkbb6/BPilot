import { useColorScheme } from 'react-native';
import { useMemo } from 'react';
import { useSettingsStore } from '@/lib/stores';

export const useColorTheme = () => {
  const system = useColorScheme();
  const theme = useSettingsStore((state) => state.theme);
  return useMemo(() => {
    if (theme === 'system') {
      return system === 'dark' ? 'dark' : 'light';
    }
    return theme;
  }, [theme, system]);
};
