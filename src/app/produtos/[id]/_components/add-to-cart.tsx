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
    <div className="mt-8 flex items-center gap-4">
      <QuantitySelector
        quantity={quantity}
        setQuantity={setQuantity}
        maxQuantity={product.estoque}
      />
      <Button
        size="lg"
        className="h-14 w-full flex-1 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 text-lg font-bold text-white shadow-lg transition-transform duration-200 ease-in-out hover:scale-105 active:scale-100"
        onClick={handleAddToCart}
        disabled={isOutOfStock}
      >
        {isOutOfStock ? (
          "Indisponível"
        ) : (
          <>
            <ShoppingCart className="mr-2 h-5 w-5" />
            Adicionar {formatPrice(product.preco * quantity)}
          </>
        )}
      </Button>
    </div>
  );
}
