import { cn } from "@/lib/utils";
import { ShoppingBag } from "lucide-react";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 text-xl font-bold font-headline tracking-tight text-primary sm:text-2xl", className)}>
      <ShoppingBag className="h-6 w-6 sm:h-7 sm:w-7" />
      <span>Luzia Delivery</span>
    </div>
  );
}
