import { useEffect, useMemo, useState } from 'react';
import * as Localization from 'expo-localization';
import fr from '@/translations/fr-BE.json';
import en from '@/translations/en.json';

const dictionaries = {
  'fr-BE': fr,
  en
};

const fallback = 'fr-BE';

export const useI18n = (localePreference?: keyof typeof dictionaries) => {
  const deviceLocale = Localization.locale.startsWith('fr') ? 'fr-BE' : 'en';
  const locale = localePreference ?? (deviceLocale as keyof typeof dictionaries);
  const [current, setCurrent] = useState<keyof typeof dictionaries>(locale);

  useEffect(() => {
    setCurrent(localePreference ?? (deviceLocale as keyof typeof dictionaries));
  }, [localePreference, deviceLocale]);

  return useMemo(() => {
    const dict = dictionaries[current] ?? dictionaries[fallback];
    const t = (path: string): string => {
      const segments = path.split('.');
      let value: Record<string, unknown> | string = dict as Record<string, unknown>;
      for (const segment of segments) {
        if (
          typeof value === 'object' &&
          value !== null &&
          Object.prototype.hasOwnProperty.call(value, segment)
        ) {
          value = (value as Record<string, unknown>)[segment] as string;
        } else {
          return path;
        }
      }
      return value as string;
    };

    return { t, locale: current };
  }, [current]);
};
