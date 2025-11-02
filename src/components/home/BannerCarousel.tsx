"use client";

import Image from "next/image";
import Link from "next/link";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import type { Banner } from "@/lib/types";

interface BannerCarouselProps {
  banners: Banner[];
}

export function BannerCarousel({ banners }: BannerCarouselProps) {
  return (
    <section className="w-full">
      <Carousel
        plugins={[Autoplay({ delay: 5000, stopOnInteraction: true })]}
        opts={{ loop: true }}
        className="group"
      >
        <CarouselContent>
          {banners.map((banner) => (
            <CarouselItem key={banner.id}>
              <Link href={banner.link}>
                <div className="relative h-64 w-full md:h-[400px]">
                  <Image
                    src={banner.imagemURL}
                    alt={banner.titulo}
                    fill
                    className="object-cover"
                    priority={banner.ordem === 1}
                    data-ai-hint="promotion banner"
                  />
                  <div className="absolute inset-0 bg-black/40" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
                    <h2 className="font-headline text-3xl font-bold drop-shadow-lg md:text-5xl">
                      {banner.titulo}
                    </h2>
                    <p className="mt-2 max-w-md text-lg drop-shadow-md">
                      {banner.descricao}
                    </p>
                    <Button
                      size="lg"
                      className="mt-6 h-12 bg-accent text-accent-foreground hover:bg-accent/90"
                    >
                      Ver Ofertas
                    </Button>
                  </div>
                </div>
              </Link>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-4 opacity-0 transition-opacity group-hover:opacity-100" />
        <CarouselNext className="absolute right-4 opacity-0 transition-opacity group-hover:opacity-100" />
      </Carousel>
    </section>
  );
}
