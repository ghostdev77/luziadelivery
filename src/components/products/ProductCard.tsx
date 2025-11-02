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
  imageClassName?: string;
  titleClassName?: string;
  priceClassName?: string;
}

export function ProductCard({ product, className, imageClassName, titleClassName, priceClassName }: ProductCardProps) {
  const { addToCart } = useCart();
  const discount = product.emPromocao && product.precoAntigo
    ? Math.round(((product.precoAntigo - product.preco) / product.precoAntigo) * 100)
    : 0;

  const isOutOfStock = product.estoque === 0;

  return (
    <div className={cn("group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-sm transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1", className)}>
      <Link href={`/produtos/${product.id}`} className="flex flex-col h-full p-3">
        <div className="relative overflow-hidden rounded-xl">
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
            width={300}
            height={300}
            className={cn("w-full object-cover transition-transform duration-300 group-hover:scale-105", imageClassName ?? "h-48")}
            data-ai-hint="product image"
          />
        </div>

        <div className="flex flex-1 flex-col pt-4">
          <h3 className={cn("font-headline font-semibold leading-tight tracking-tight line-clamp-2", titleClassName ?? "text-base")}>
            {product.nome}
          </h3>
          
          <div className="mt-2 flex-grow">
             {product.peso && <p className="text-xs text-muted-foreground">{product.peso}</p>}
          </div>

          <div className="mt-2">
            {product.emPromocao && product.precoAntigo && (
              <span className="mr-1.5 text-xs text-muted-foreground line-through">
                {formatPrice(product.precoAntigo)}
              </span>
            )}
            <span className={cn("font-headline font-bold text-primary", priceClassName ?? "text-2xl")}>
              {formatPrice(product.preco)}
            </span>
          </div>

        </div>
      </Link>
      <div className="mt-auto px-3 pb-3">
          <Button
            size={cn(titleClassName?.includes("text-sm") ? "sm" : "default")}
            className="h-10 w-full text-sm font-bold"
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
