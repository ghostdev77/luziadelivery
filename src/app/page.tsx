
import { CategoryRow } from '@/components/home/CategoryRow';
import { HowItWorks } from '@/components/home/HowItWorks';
import { ProductSection } from '@/components/home/ProductSection';
import { PromoRow } from '@/components/home/PromoRow';
import { categories, products } from '@/lib/mock-data';

export default function Home() {
  const weeklyOffers = products.filter((p) => p.emPromocao).slice(0, 10);
  const bestSellers = products
    .sort((a, b) => (b.vezesVendido ?? 0) - (a.vezesVendido ?? 0))
    .slice(0, 10);
  
  const bebidas = products.filter(p => p.categoria === 'bebidas').slice(0, 10);
  const laticinios = products.filter(p => p.categoria === 'laticinios').slice(0, 10);
  const limpeza = products.filter(p => p.categoria === 'limpeza').slice(0, 10);
  const padaria = products.filter(p => p.categoria === 'padaria').slice(0, 10);
  const hortifruti = products.filter(p => p.categoria === 'hortifruti').slice(0, 10);
  const doces = products.filter(p => p.categoria === 'doces').slice(0, 10);


  return (
    <div className="flex flex-col space-y-4">
      <section className="w-full container px-4 sm:px-6 lg:px-8 pt-16 md:pt-24 text-center">
        <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tight bg-gradient-to-r from-primary to-accent/80 text-transparent bg-clip-text">
          Luzia Delivery
        </h1>
        <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          Seu supermercado online. Rápido, fácil e na porta da sua casa.
        </p>
      </section>
      <CategoryRow categories={categories} />
      <ProductSection
        title="🔥 Ofertas da Semana"
        products={weeklyOffers}
        href="/categorias/ofertas"
      />
      <PromoRow products={bestSellers} />
      <ProductSection title="1️⃣ Bebidas" products={bebidas} href="/categorias/bebidas" cardSize="small" />
      <ProductSection title="2️⃣ Laticínios e Frios" products={laticinios} href="/categorias/laticinios" cardSize="small" />
      <ProductSection title="3️⃣ Limpeza" products={limpeza} href="/categorias/limpeza" cardSize="small" />
      <ProductSection title="4️⃣ Padaria" products={padaria} href="/categorias/padaria" cardSize="small" />
      <ProductSection title="5️⃣ Hortifruti" products={hortifruti} href="/categorias/hortifruti" cardSize="small" />
      <ProductSection title="6️⃣ Doces e Biscoitos" products={doces} href="/categorias/doces" cardSize="small" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <HowItWorks />
      </div>
      <div className="h-16"></div>
    </div>
  );
}
