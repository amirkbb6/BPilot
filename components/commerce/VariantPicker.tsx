import { memo } from 'react';
import { Pressable, Text, View } from 'react-native';
import type { Product } from '@/app/_mock/types';

export type VariantPickerProps = {
  product: Product;
  selectedSize?: string;
  onSelectSize?: (size: string) => void;
};

export const VariantPicker = memo(({ product, selectedSize, onSelectSize }: VariantPickerProps) => (
  <View className="gap-2">
    <Text className="text-sm font-medium text-foreground-light dark:text-foreground-dark">
      Tailles EU
    </Text>
    <View className="flex-row flex-wrap gap-2">
      {product.sizes.map((size) => {
        const isActive = size === selectedSize;
        return (
          <Pressable
            key={size}
            accessibilityRole="button"
            accessibilityLabel={`Taille ${size}`}
            className={`px-4 py-2 rounded-full border ${isActive ? 'bg-primary border-primary' : 'border-foreground-light/20 dark:border-foreground-dark/20'}`}
            onPress={() => onSelectSize?.(size)}
          >
            <Text
              className={
                isActive
                  ? 'text-white'
                  : 'text-foreground-light dark:text-foreground-dark'
              }
            >
              {size}
            </Text>
          </Pressable>
        );
      })}
    </View>
  </View>
));
