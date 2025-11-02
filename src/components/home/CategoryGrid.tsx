import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import type { Category } from "@/lib/types";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

interface CategoryGridProps {
  categories: Category[];
}

export function CategoryGrid({ categories }: CategoryGridProps) {
  return (
    <section className="py-8 md:py-12">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-headline text-2xl font-bold tracking-tight md:text-3xl">
          Navegue por Categorias
        </h2>
        {/* Optional: Add a "See All" button here if needed */}
      </div>
      <ScrollArea className="w-full whitespace-nowrap">
        <div className="flex w-max space-x-3 pb-4">
          {categories.map((category) => (
            <Link href={`/categorias/${category.id}`} key={category.id} className="shrink-0">
              <Card className="flex h-full w-28 flex-col items-center justify-center p-3 text-center transition-all hover:border-accent hover:shadow-md sm:w-32">
                <CardContent className="flex flex-col items-center justify-center p-0">
                  <div className="text-3xl sm:text-4xl">{category.icone}</div>
                  <p className="mt-1.5 w-full truncate text-xs font-semibold sm:text-sm">
                    {category.nome}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </section>
  );
}
