import Link from "next/link";
import type { Product } from "@/lib/types";
import { ProductCard } from "../products/ProductCard";
import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";
import { HorizontalRow } from "./HorizontalRow";

interface ProductSectionProps {
  title: string;
  products: Product[];
  href?: string;
}

export function ProductSection({ title, products, href }: ProductSectionProps) {
  if (products.length === 0) return null;

  return (
    <HorizontalRow title={title}>
      {products.map((product) => (
         <div key={product.id} className="snap-start shrink-0 w-56 md:w-64">
            <ProductCard product={product} className="h-full" />
        </div>
      ))}
      {href && (
        <div className="snap-start shrink-0 flex items-center justify-center w-56 md:w-64">
            <Button variant="outline" asChild className="h-full w-full flex-col gap-2">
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
