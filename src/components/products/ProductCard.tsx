"use client";

import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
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
  const priceClass = isSmall ? "text-base" : "text-lg";
  const imageHeight = isSmall ? "h-24" : "h-32";
  const buttonSize = isSmall ? "sm" : "default";

  return (
    <div className={cn("group relative flex h-full flex-col overflow-hidden rounded-3xl bg-card text-card-foreground shadow-soft transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1", className)}>
      <Link href={`/produtos/${product.id}`} className="flex flex-1 flex-col p-3">
        <div className="relative overflow-hidden rounded-2xl">
          {product.emPromocao && discount > 0 && (
            <Badge
              variant="destructive"
              className="absolute left-2 top-2 z-10 rounded-full !text-xs !px-2 !py-0.5 !bg-destructive text-destructive-foreground"
            >
              🔥 {discount}%
            </Badge>
          )}
          {product.estoque > 0 && product.estoque < product.estoqueMinimo && (
             <Badge className="absolute right-2 top-2 z-10 rounded-full !text-xs !px-2 !py-0.5 !bg-yellow-500 text-black">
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

        <div className="flex flex-1 flex-col pt-3 text-left">
          <h3 className={cn("font-semibold leading-tight tracking-tight line-clamp-2", titleClass)}>
            {product.nome}
          </h3>
          
          <div className="mt-1 flex-grow">
             {product.peso && <p className="text-xs text-muted-foreground">{product.peso}</p>}
          </div>

          <div className="mt-2">
            {product.emPromocao && product.precoAntigo && (
              <span className="mr-1.5 text-xs text-muted-foreground line-through">
                {formatPrice(product.precoAntigo)}
              </span>
            )}
            <span className={cn("font-headline font-bold text-primary", priceClass)}>
              {formatPrice(product.preco)}
            </span>
          </div>

        </div>
      </Link>
      <div className="px-3 pb-3">
          <Button
            size={buttonSize}
            className="h-9 w-full font-bold bg-primary/90 hover:bg-primary text-primary-foreground rounded-xl"
            onClick={() => addToCart(product)}
            disabled={isOutOfStock}
          >
            {isOutOfStock ? 'Indisponível' : (
              <>
                <Plus className="mr-2 h-4 w-4" /> Adicionar
              </>
            )}
          </Button>
        </div>
    </div>
  );
}
