import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BannerCarousel } from '@/components/home/BannerCarousel';
import { CategoryGrid } from '@/components/home/CategoryGrid';
import { HowItWorks } from '@/components/home/HowItWorks';
import { ProductSection } from '@/components/home/ProductSection';
import { ProductGrid } from "@/components/products/ProductGrid";
import { Button } from "@/components/ui/button";
import { banners, categories, products } from '@/lib/mock-data';

export default function Home() {
  const weeklyOffers = products.filter((p) => p.emPromocao).slice(0, 8);
  const bestSellers = products
    .sort((a, b) => (b.vezesVendido ?? 0) - (a.vezesVendido ?? 0))
    .slice(0, 8);

  return (
    <div className="flex flex-col">
      <BannerCarousel banners={banners} />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <CategoryGrid categories={categories} />
        <ProductSection
          title="🔥 Ofertas da Semana"
          products={weeklyOffers}
          href="/categorias/ofertas"
        />

        <section className="py-12 md:py-16">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="font-headline text-3xl font-bold tracking-tight">
              ⭐ Mais Vendidos
            </h2>
            {bestSellers.length > 0 && (
               <Button variant="ghost" asChild>
                <Link href="/categorias/mais-vendidos">
                  Ver todos <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            )}
          </div>
          <ProductGrid products={bestSellers} />
        </section>
        
        <HowItWorks />
      </div>
    </div>
  );
}
