import Link from "next/link";
import type { Product } from "@/lib/types";
import { ProductCard } from "../products/ProductCard";
import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";
import { HorizontalRow } from "./HorizontalRow";
import { cn } from "@/lib/utils";

interface ProductSectionProps {
  title: string;
  products: Product[];
  href?: string;
  cardSize?: 'default' | 'small';
}

export function ProductSection({ title, products, href, cardSize = 'default' }: ProductSectionProps) {
  if (products.length === 0) return null;

  const isSmall = cardSize === 'small';

  const cardWrapperClass = isSmall ? "w-32" : "w-44 md:w-48";
  const cardTitleClass = isSmall ? "text-xs" : "text-sm";
  const cardPriceClass = isSmall ? "text-base" : "text-lg";
  const cardImageHeight = isSmall ? "h-24" : "h-36";

  return (
    <HorizontalRow title={title}>
      {products.map((product) => (
         <div key={product.id} className={cn("snap-start shrink-0", cardWrapperClass)}>
            <ProductCard 
              product={product} 
              className="h-full"
              imageClassName={cardImageHeight}
              titleClassName={cardTitleClass}
              priceClassName={cardPriceClass}
            />
        </div>
      ))}
      {href && (
        <div className={cn("snap-start shrink-0 flex items-center justify-center", cardWrapperClass)}>
            <Button variant="outline" asChild className="h-full w-full flex-col gap-2 rounded-2xl">
                <Link href={href}>
                    Ver todos
                    <ArrowRight className="h-6 w-6" />
                </Link>
            </Button>
        </div>
      )}
    </HorizontalRow>
  );
}
