import { Text, View } from 'react-native';
import type { Product } from '@/app/_mock/types';
import { formatCurrency, getOmnibusBaseline } from '@/lib/price';

export const Price = ({ product }: { product: Product }) => {
  const baseline = getOmnibusBaseline(product);
  const isLower = product.price < baseline;
  return (
    <View className="flex-row items-baseline gap-2">
      <Text className="text-xl font-semibold text-foreground-light dark:text-foreground-dark">
        {formatCurrency(product.price)}
      </Text>
      {isLower ? (
        <View accessibilityRole="text" className="flex-row items-center gap-1">
          <Text className="text-sm text-foreground-light/60 dark:text-foreground-dark/60 line-through">
            {formatCurrency(baseline)}
          </Text>
          <Text className="text-xs text-secondary font-medium">Omnibus</Text>
        </View>
      ) : null}
    </View>
  );
};
