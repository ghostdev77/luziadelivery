import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2.5 text-xl font-bold font-headline tracking-tight text-primary sm:text-2xl", className)}>
      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary p-1 sm:h-8 sm:w-8">
        <svg
          className="h-full w-full text-primary-foreground"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
      </div>
      <span className="mt-1">Luzia Delivery</span>
    </div>
  );
}
