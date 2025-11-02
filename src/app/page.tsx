
import { CategoryRow } from '@/components/home/CategoryRow';
import { HowItWorks } from '@/components/home/HowItWorks';
import { ProductSection } from '@/components/home/ProductSection';
import { categories, products, banners } from '@/lib/mock-data';
import { HeroCarousel } from '@/components/home/HeroCarousel';

export default function Home() {
  const weeklyOffers = products.filter((p) => p.emPromocao).slice(0, 10);
  const bestSellers = products
    .sort((a, b) => (b.vezesVendido ?? 0) - (a.vezesVendido ?? 0))
    .slice(0, 10);
  
  const bebidas = products.filter(p => p.categoria === 'bebidas').slice(0, 8);
  const laticinios = products.filter(p => p.categoria === 'laticinios').slice(0, 8);
  const limpeza = products.filter(p => p.categoria === 'limpeza').slice(0, 8);
  const padaria = products.filter(p => p.categoria === 'padaria').slice(0, 8);
  const hortifruti = products.filter(p => p.categoria === 'hortifruti').slice(0, 8);
  const doces = products.filter(p => p.categoria === 'doces').slice(0, 8);


  return (
    <div className="flex flex-col">
      <HeroCarousel banners={banners} />
      <CategoryRow categories={categories} />
      <ProductSection
        title="🔥 Ofertas da Semana"
        products={weeklyOffers}
        href="/categorias/ofertas"
        layout="carousel"
      />
      <ProductSection 
        title="⭐ Mais Vendidos"
        products={bestSellers}
        href="/categorias/mais-vendidos"
      />
      <ProductSection title="1️⃣ Bebidas" products={bebidas} href="/categorias/bebidas" cardSize="small" layout="carousel" />
      <ProductSection title="2️⃣ Laticínios e Frios" products={laticinios} href="/categorias/laticinios" cardSize="small" layout="carousel" />
      <ProductSection title="3️⃣ Limpeza" products={limpeza} href="/categorias/limpeza" cardSize="small" layout="carousel" />
      <ProductSection title="4️⃣ Padaria" products={padaria} href="/categorias/padaria" cardSize="small" layout="carousel" />
      <ProductSection title="5️⃣ Hortifruti" products={hortifruti} href="/categorias/hortifruti" cardSize="small" layout="carousel" />
      <ProductSection title="6️⃣ Doces e Biscoitos" products={doces} href="/categorias/doces" cardSize="small" layout="carousel" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <HowItWorks />
      </div>
      <div className="h-16"></div>
    </div>
  );
}
