import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Text, TextInput, View } from 'react-native';
import { Button } from '@/components/ui/Button';
import { computeFit, fitFinderSchema, type FitRecommendation } from '@/lib/fitFinder';
import type { SizeProfile } from '@/app/_mock/types';

export const FitFinderForm = ({
  onResult
}: {
  onResult: (result: FitRecommendation) => void;
}) => {
  const { control, handleSubmit } = useForm<SizeProfile>({
    resolver: zodResolver(fitFinderSchema),
    defaultValues: {
      heightCm: 168,
      bustCm: 88,
      waistCm: 68,
      hipsCm: 94,
      compressionPref: 'medium'
    }
  });

  return (
    <View className="gap-4">
      {(['heightCm', 'bustCm', 'waistCm', 'hipsCm'] as const).map((field) => (
        <Controller
          key={field}
          control={control}
          name={field}
          render={({ field: { onChange, value } }) => (
            <View>
              <Text className="text-sm font-medium text-foreground-light dark:text-foreground-dark mb-1">
                {field === 'heightCm'
                  ? 'Taille (cm)'
                  : field === 'bustCm'
                    ? 'Tour de poitrine'
                    : field === 'waistCm'
                      ? 'Tour de taille'
                      : 'Tour de hanches'}
              </Text>
              <TextInput
                accessibilityLabel={`Entrer ${field}`}
                keyboardType="numeric"
                value={String(value)}
                onChangeText={(text) => onChange(Number(text))}
                className="border border-foreground/10 rounded-2xl px-4 py-3 text-base"
              />
            </View>
          )}
        />
      ))}
      <Controller
        control={control}
        name="compressionPref"
        render={({ field: { onChange, value } }) => (
          <View className="gap-2">
            <Text className="text-sm font-medium text-foreground-light dark:text-foreground-dark">
              Niveau de compression
            </Text>
            <View className="flex-row gap-2">
              {(['light', 'medium', 'high'] as const).map((level) => {
                const active = value === level;
                return (
                  <Button
                    key={level}
                    label={
                      level === 'light' ? 'Souple' : level === 'medium' ? 'Équilibre' : 'Soutenue'
                    }
                    variant={active ? 'primary' : 'ghost'}
                    onPress={() => onChange(level)}
                  />
                );
              })}
            </View>
          </View>
        )}
      />
      <Button label="Calculer ma taille" onPress={handleSubmit((values) => onResult(computeFit(values)))} />
    </View>
  );
};
