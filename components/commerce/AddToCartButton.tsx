import { useCartStore } from '@/lib/stores';
import type { Product } from '@/app/_mock/types';
import { Button } from '@/components/ui/Button';
import { analytics } from '@/lib/analytics';

export const AddToCartButton = ({ product }: { product: Product }) => {
  const add = useCartStore((state) => state.add);
  return (
    <Button
      label="Ajouter au panier"
      onPress={() => {
        add({ product, quantity: 1 });
        analytics.track('add_to_cart', { productId: product.id });
      }}
    />
  );
};
