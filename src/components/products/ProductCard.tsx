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
  titleClassName?: string;
  priceClassName?: string;
}

export function ProductCard({ product, className, titleClassName, priceClassName }: ProductCardProps) {
  const { addToCart } = useCart();
  const discount = product.emPromocao && product.precoAntigo
    ? Math.round(((product.precoAntigo - product.preco) / product.precoAntigo) * 100)
    : 0;

  const isOutOfStock = product.estoque === 0;

  return (
    <div className={cn("group relative flex h-full flex-col overflow-hidden rounded-lg border bg-card text-card-foreground shadow-sm transition-all duration-300 hover:shadow-lg", className)}>
      <Link href={`/produtos/${product.id}`} className="flex flex-col h-full">
        <div className="relative overflow-hidden">
          {product.emPromocao && discount > 0 && (
            <Badge
              variant="destructive"
              className="absolute left-2 top-2 z-10 rounded-full !bg-destructive text-destructive-foreground"
            >
              🔥 {discount}% OFF
            </Badge>
          )}
          {product.estoque > 0 && product.estoque < product.estoqueMinimo && (
             <Badge className="absolute right-2 top-2 z-10 rounded-full !bg-yellow-500 text-black">
                ⚠️ Últimas unidades
             </Badge>
          )}
          <Image
            src={product.imagemThumb}
            alt={product.nome}
            width={300}
            height={300}
            className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint="product image"
          />
        </div>

        <div className="flex flex-1 flex-col p-4">
          <h3 className={cn("font-headline text-lg font-semibold leading-tight tracking-tight", titleClassName)}>
            {product.nome}
          </h3>
          {product.peso && <p className="text-sm text-muted-foreground">{product.peso}</p>}

          <div className="mt-2 flex-grow">
            {product.emPromocao && product.precoAntigo && (
              <span className="mr-2 text-sm text-muted-foreground line-through">
                {formatPrice(product.precoAntigo)}
              </span>
            )}
            <span className={cn("font-headline text-2xl font-bold text-primary", priceClassName)}>
              {formatPrice(product.preco)}
            </span>
          </div>

          <div className="mt-2 text-sm">
             {isOutOfStock ? (
                <span className="font-semibold text-destructive">❌ Fora de estoque</span>
             ) : (
                <span className="font-semibold text-green-600">✅ {product.estoque} disponíveis</span>
             )}
          </div>
        </div>
      </Link>
      <div className="mt-auto p-4 pt-0">
          <Button
            className="h-12 w-full text-base font-semibold"
            onClick={() => addToCart(product)}
            disabled={isOutOfStock}
          >
            {isOutOfStock ? 'Indisponível' : (
              <>
                <Plus className="mr-2 h-5 w-5" /> Adicionar
              </>
            )}
          </Button>
        </div>
    </div>
  );
}
