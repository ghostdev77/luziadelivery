
"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/contexts/CartContext";
import type { Product } from "@/lib/types";
import { formatPrice, cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  product: Product;
  className?: string;
  cardSize?: 'default' | 'small';
}

export function ProductCard({ product, className, cardSize = 'default' }: ProductCardProps) {
  const { addToCart } = useCart();
  const discount = product.emPromocao && product.precoAntigo
    ? Math.round(((product.precoAntigo - product.preco) / product.precoAntigo) * 100)
    : 0;

  const isOutOfStock = product.estoque === 0;

  const isSmall = cardSize === 'small';
  const titleClass = isSmall ? "text-xs" : "text-sm";
  const priceClass = isSmall ? "text-sm" : "text-base";
  const imageHeight = isSmall ? "h-24 sm:h-28" : "h-32 sm:h-40";
  const buttonSize = isSmall ? "sm" : "default";
  const buttonTextSize = isSmall ? "text-xs px-2" : "text-sm";

  return (
    <div className={cn("group relative flex h-full flex-col overflow-hidden rounded-2xl bg-card text-card-foreground shadow-soft transition-shadow duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1", className)}>
      <Link href={`/produtos/${product.id}`} className="flex flex-1 flex-col p-4 text-center">
        <div className="relative overflow-hidden rounded-xl">
          {product.emPromocao && discount > 0 && (
            <Badge
              variant="destructive"
              className="absolute left-1.5 top-1.5 z-10 !px-2 !py-0.5 !text-xs"
            >
              🔥 {discount}%
            </Badge>
          )}
          {product.estoque > 0 && product.estoque < product.estoqueMinimo && (
             <Badge className="absolute right-1.5 top-1.5 z-10 !px-2 !py-0.5 !text-xs !bg-yellow-500 text-black">
                ⚠️ Poucos
             </Badge>
          )}
          <Image
            src={product.imagemThumb}
            alt={product.nome}
            width={200}
            height={200}
            className={cn("w-full object-cover transition-transform duration-300 group-hover:scale-105", imageHeight)}
            data-ai-hint="product image"
          />
        </div>

        <div className="flex flex-1 flex-col pt-3">
          <h3 className={cn("font-semibold leading-tight tracking-tight line-clamp-2", titleClass)}>
            {product.nome}
          </h3>
          
          <div className="mt-1 flex-grow">
             {product.peso && <p className="text-xs text-muted-foreground/80 font-medium">{product.peso}</p>}
          </div>

          <div className="mt-2">
            {product.emPromocao && product.precoAntigo && (
              <span className="mr-1.5 text-xs text-muted-foreground line-through">
                {formatPrice(product.precoAntigo)}
              </span>
            )}
            <span className={cn("font-bold text-primary", priceClass)}>
              {formatPrice(product.preco)}
            </span>
          </div>

        </div>
      </Link>
      <div className="px-4 pb-4">
          <Button
            size={buttonSize}
            variant="default"
            className={cn("h-10 w-full rounded-xl font-bold bg-accent text-accent-foreground hover:bg-accent/90", buttonTextSize)}
            onClick={() => addToCart(product)}
            disabled={isOutOfStock}
          >
            {isOutOfStock ? 'Indisponível' : (
              <>
                + Adicionar 🛒
              </>
            )}
          </Button>
        </div>
    </div>
  );
}
