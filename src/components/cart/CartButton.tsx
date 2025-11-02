"use client";

import { useCart } from "@/contexts/CartContext";
import { Button } from "../ui/button";
import { ShoppingCart } from "lucide-react";

export function CartButton() {
  const { totalQuantity, setIsCartOpen } = useCart();

  return (
    <Button
      variant="outline"
      size="icon"
      className="relative h-11 w-11"
      onClick={() => setIsCartOpen(true)}
      aria-label={`Abrir carrinho com ${totalQuantity} itens`}
    >
      <ShoppingCart className="h-5 w-5" />
      {totalQuantity > 0 && (
        <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
          {totalQuantity}
        </span>
      )}
    </Button>
  );
}
