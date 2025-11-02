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
    const cardTitleClass = isSmall ? "text-sm" : "text-base";
    const cardPriceClass = isSmall ? "text-xl" : "text-2xl";
    const cardImageHeight = isSmall ? "h-32" : "h-48";
    
    return (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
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
