import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import type { Category } from "@/lib/types";

interface CategoryGridProps {
  categories: Category[];
}

export function CategoryGrid({ categories }: CategoryGridProps) {
  return (
    <section className="py-12 md:py-16">
      <h2 className="mb-8 text-center font-headline text-3xl font-bold tracking-tight">
        📂 Navegue por Categorias
      </h2>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7">
        {categories.map((category) => (
          <Link href={`/categorias/${category.id}`} key={category.id}>
            <Card className="flex h-full flex-col items-center justify-center p-3 text-center transition-all hover:border-accent hover:shadow-md">
              <CardContent className="p-0">
                <div className="text-4xl">{category.icone}</div>
                <p className="mt-1.5 text-sm font-semibold">{category.nome}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
