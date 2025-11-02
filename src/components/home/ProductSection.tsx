import Link from "next/link";
import type { Product } from "@/lib/types";
import { ProductCard } from "../products/ProductCard";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";

interface ProductSectionProps {
  title: string;
  products: Product[];
  href?: string;
}

export function ProductSection({ title, products, href }: ProductSectionProps) {
  if (products.length === 0) return null;

  return (
    <section className="py-12 md:py-16">
      <div className="mb-8 flex items-center justify-between">
        <h2 className="font-headline text-3xl font-bold tracking-tight">
          {title}
        </h2>
        {href && (
          <Button variant="ghost" asChild>
            <Link href={href}>
              Ver todos <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        )}
      </div>
      <Carousel opts={{ align: "start", dragFree: true }}>
        <CarouselContent className="-ml-4">
          {products.map((product) => (
            <CarouselItem
              key={product.id}
              className="basis-1/2 pl-4 sm:basis-1/3 md:basis-1/4 lg:basis-1/5"
            >
              <ProductCard product={product} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute -left-4 top-1/2 -translate-y-1/2 opacity-0 transition-opacity group-hover:opacity-100" />
        <CarouselNext className="absolute -right-4 top-1/2 -translate-y-1/2 opacity-0 transition-opacity group-hover:opacity-100" />
      </Carousel>
    </section>
  );
}
