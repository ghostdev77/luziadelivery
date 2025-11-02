import { BannerCarousel } from '@/components/home/BannerCarousel';
import { CategoryRow } from '@/components/home/CategoryRow';
import { HowItWorks } from '@/components/home/HowItWorks';
import { ProductSection } from '@/components/home/ProductSection';
import { PromoRow } from '@/components/home/PromoRow';
import { banners, categories, products } from '@/lib/mock-data';

export default function Home() {
  const weeklyOffers = products.filter((p) => p.emPromocao).slice(0, 8);
  const bestSellers = products
    .sort((a, b) => (b.vezesVendido ?? 0) - (a.vezesVendido ?? 0))
    .slice(0, 8);

  return (
    <div className="flex flex-col">
      <BannerCarousel banners={banners} />
      <CategoryRow categories={categories} />
      <ProductSection
        title="🔥 Ofertas da Semana"
        products={weeklyOffers}
        href="/categorias/ofertas"
      />
      <PromoRow products={bestSellers} />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <HowItWorks />
      </div>
    </div>
  );
