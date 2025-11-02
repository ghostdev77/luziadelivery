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
    <section className="w-full container px-4 sm:px-6 lg:px-8 pt-8">
      <Carousel
        plugins={[Autoplay({ delay: 5000, stopOnInteraction: true })]}
        opts={{ loop: true }}
        className="group overflow-hidden rounded-3xl"
      >
        <CarouselContent>
          {banners.map((banner) => (
            <CarouselItem key={banner.id}>
              <Link href={banner.link}>
                <div className="relative h-56 w-full md:h-[400px]">
                  <Image
                    src={banner.imagemURL}
                    alt={banner.titulo}
                    fill
                    className="object-cover"
                    priority={banner.ordem === 1}
                    data-ai-hint="promotion banner"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-0 left-0 flex flex-col items-start p-6 md:p-10 text-left text-white">
                    <h2 className="font-headline text-3xl font-bold drop-shadow-lg md:text-5xl">
                      {banner.titulo}
                    </h2>
                    <p className="mt-2 max-w-md text-base drop-shadow-md md:text-lg">
                      {banner.descricao}
                    </p>
                    <Button
                      size="lg"
                      className="mt-6 bg-accent text-accent-foreground hover:bg-accent/90"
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
