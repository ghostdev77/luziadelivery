import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("text-2xl font-bold font-headline tracking-tight text-primary", className)}>
      Luzia Delivery
    </div>
  );
}
