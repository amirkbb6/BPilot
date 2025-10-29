import { renderHook } from '@testing-library/react-native';
import { useI18n } from '@/lib/i18n';

describe('useI18n', () => {
  it('provides translations', () => {
    const { result } = renderHook(() => useI18n('en'));
    expect(result.current.t('home.heroTitle')).toBe('Unleash Your Flow');
  });
});
