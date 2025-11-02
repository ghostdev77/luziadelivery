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
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {categories.map((category) => (
          <Link href={`/categorias/${category.id}`} key={category.id}>
            <Card className="flex h-full flex-col items-center justify-center p-4 text-center transition-all hover:border-accent hover:shadow-md">
              <CardContent className="p-0">
                <div className="text-5xl">{category.icone}</div>
                <p className="mt-2 font-semibold">{category.nome}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
