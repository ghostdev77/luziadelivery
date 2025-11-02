"use client";

import Link from "next/link";
import { Logo } from "./Logo";
import { Search } from "../search/Search";
import { CartButton } from "../cart/CartButton";
import { Button } from "../ui/button";
import { Menu, Phone, Clock } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "../ui/sheet";
import { categories, siteConfig } from "@/lib/mock-data";
import { Separator } from "../ui/separator";
import { useCart } from "@/contexts/CartContext";
import { CartSheet } from "../cart/CartSheet";
import { useEffect, useState } from "react";
import { isStoreOpen } from "@/lib/utils";

export function Header() {
  const { isCartOpen, setIsCartOpen } = useCart();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Check on client-side to avoid hydration mismatch
    const updateStoreStatus = () => setIsOpen(isStoreOpen(siteConfig));
    updateStoreStatus();
    
    // Optional: check periodically
    const interval = setInterval(updateStoreStatus, 60000); // every minute
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <MobileNav />
          <Link href="/" className="hidden sm:block">
            <Logo />
          </Link>
          <nav className="hidden items-center gap-4 text-sm font-medium lg:flex">
            {categories.slice(0, 4).map((category) => (
              <Link
                key={category.id}
                href={`/categorias/${category.id}`}
                className="text-foreground/80 transition-colors hover:text-foreground"
              >
                {category.nome}
              </Link>
            ))}
          </nav>
        </div>

        <div className="sm:hidden">
          <Link href="/">
            <Logo />
          </Link>
        </div>
        
        <div className="flex flex-1 items-center justify-end gap-2 sm:gap-4">
          <div className="hidden w-full max-w-xs md:block">
            <Search />
          </div>
          <div
            className={`hidden items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold sm:flex ${
              isOpen ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
            }`}
          >
            <div className={`h-2.5 w-2.5 rounded-full ${isOpen ? "bg-green-500" : "bg-red-500"}`}></div>
            {isOpen ? "Aberto" : "Fechado"}
          </div>
          <CartButton />
        </div>
      </div>
      <CartSheet open={isCartOpen} onOpenChange={setIsCartOpen} />
    </header>
  );
}

function MobileNav() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="lg:hidden">
          <Menu className="h-5 w-5" />
          <span className="sr-only">Abrir menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="flex flex-col p-0">
        <div className="p-4">
          <Logo />
        </div>
        <Separator />
        <div className="p-4">
          <Search />
        </div>
        <nav className="flex-grow space-y-2 px-4">
          <SheetClose asChild>
            <Link href="/" className="block rounded-md px-3 py-2 text-base font-medium hover:bg-accent">
                Início
            </Link>
          </SheetClose>
          <p className="px-3 text-sm font-semibold text-muted-foreground">Categorias</p>
          {categories.map((category) => (
            <SheetClose asChild key={category.id}>
              <Link
                href={`/categorias/${category.id}`}
                className="block rounded-md px-3 py-2 text-base font-medium hover:bg-accent"
              >
                {category.icone} {category.nome}
              </Link>
            </SheetClose>
          ))}
        </nav>
        <Separator />
        <div className="space-y-4 p-4 text-sm">
            <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span>{siteConfig.whatsappNumero}</span>
            </div>
            <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span>{siteConfig.horarioAbertura} - {siteConfig.horarioFechamento}</span>
            </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
