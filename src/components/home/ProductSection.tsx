import Link from "next/link";
import type { Product } from "@/lib/types";
import { ProductCard } from "../products/ProductCard";
import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";
import { HorizontalRow } from "./HorizontalRow";
import { cn } from "@/lib/utils";
import { ProductGrid } from "../products/ProductGrid";

interface ProductSectionProps {
  title: string;
  products: Product[];
  href?: string;
  cardSize?: 'default' | 'small';
  layout?: 'carousel' | 'grid';
}

export function ProductSection({ title, products, href, cardSize = 'default', layout = 'carousel' }: ProductSectionProps) {
  if (products.length === 0) return null;

  const isSmall = cardSize === 'small';

  const cardWrapperClass = isSmall ? "w-36" : "w-48 md:w-56";
  const cardTitleClass = isSmall ? "text-xs" : "text-sm";
  const cardPriceClass = isSmall ? "text-base" : "text-lg";
  const cardImageHeight = isSmall ? "h-24" : "h-32";

  if (layout === 'grid') {
    return (
        <section className="py-8 md:py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
                        {title}
                    </h2>
                    {href && (
                        <Button variant="ghost" asChild>
                            <Link href={href}>
                                Ver todos
                                <ArrowRight className="h-4 w-4 ml-2" />
                            </Link>
                        </Button>
                    )}
                </div>
                <ProductGrid products={products} cardSize={cardSize} />
            </div>
        </section>
    )
  }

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
