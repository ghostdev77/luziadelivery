import React from "react";
import { HorizontalRow } from "./HorizontalRow";
import { ProductCard } from "../products/ProductCard";
import type { Product } from "@/lib/types";

export function PromoRow({ products }: { products: Product[] }) {
  if (!products || products.length === 0) {
    return null;
  }
  return (
    <HorizontalRow title="⭐ Promoções do Dia" ariaLabel="Promoções do dia roláveis">
      {products.map((p) => (
        <div key={p.id} className="snap-start shrink-0 w-56 md:w-64">
          <ProductCard
            product={p}
            className="h-full"
            titleClassName="text-sm"
            priceClassName="text-base font-semibold"
          />
        </div>
      ))}
    </HorizontalRow>
  );
}
