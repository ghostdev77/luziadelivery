"use client";

import { useState } from 'react';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { QuantitySelector } from '@/components/products/QuantitySelector';
import type { Product } from '@/lib/types';
import { formatPrice } from '@/lib/utils';
import { ShoppingCart } from 'lucide-react';

export function AddToCart({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const isOutOfStock = product.estoque === 0;

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  return (
    <div className="flex flex-col gap-4 rounded-2xl border bg-card p-4 shadow-soft">
      <div className="flex items-center justify-between">
        <p className="font-semibold">Quantidade:</p>
        <QuantitySelector
          quantity={quantity}
          setQuantity={setQuantity}
          maxQuantity={product.estoque}
        />
      </div>
      <Button
        size="lg"
        className="h-14 w-full text-lg font-bold"
        onClick={handleAddToCart}
        disabled={isOutOfStock}
      >
        {isOutOfStock ? (
          "Indisponível"
        ) : (
          <>
            <ShoppingCart className="mr-2 h-6 w-6" />
            Adicionar {formatPrice(product.preco * quantity)}
          </>
        )}
      </Button>
    </div>
  );
}
