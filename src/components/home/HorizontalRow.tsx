import React from "react";
import { Button } from "../ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Props = {
  title?: string;
  children: React.ReactNode;
  ariaLabel?: string;
  href?: string;
};

export function HorizontalRow({ title, children, ariaLabel, href }: Props) {
  return (
    <section className="py-6 md:py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-4">
            {title && (
                <h2 className="text-xl md:text-2xl font-bold tracking-tight">
                    {title}
                </h2>
            )}
            {href && (
                <Button variant="ghost" asChild className="hidden md:inline-flex text-sm">
                    <Link href={href}>
                        Ver todos
                        <ArrowRight className="h-4 w-4 ml-2" />
                    </Link>
                </Button>
            )}
        </div>
      </div>

      <div
        role="region"
        aria-label={ariaLabel ?? title ?? "Scroll list"}
        className="overflow-x-auto no-scrollbar pl-4 sm:pl-6 lg:pl-8"
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        <div
          className="inline-flex space-x-3 sm:space-x-4 snap-x snap-mandatory"
        >
          {children}
          <div className="shrink-0 w-1 h-1 pr-4 sm:pr-6 lg:pr-8"></div>
        </div>
      </div>
      {href && (
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-4 md:hidden">
              <Button variant="outline" asChild className="w-full">
                  <Link href={href}>
                      Ver todos
                      <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
              </Button>
          </div>
      )}
    </section>
  );
}
