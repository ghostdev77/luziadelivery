import { ProductCard } from "./ProductCard";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";

interface ProductGridProps {
    products: Product[];
    cardSize?: 'default' | 'small';
}

export function ProductGrid({ products, cardSize = 'default' }: ProductGridProps) {
    if (products.length === 0) {
        return <p className="col-span-full text-center text-muted-foreground">Nenhum produto encontrado.</p>
    }

    const isSmall = cardSize === 'small';
    const cardTitleClass = isSmall ? "text-xs" : "text-sm";
    const cardPriceClass = isSmall ? "text-base" : "text-lg";
    const cardImageHeight = isSmall ? "h-24" : "h-32";
    
    return (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {products.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product}
                  imageClassName={cardImageHeight}
                  titleClassName={cardTitleClass}
                  priceClassName={cardPriceClass}
                />
            ))}
        </div>
    );
}
