import { cn } from "@/lib/utils";

const MarketStallIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M4 20h16" />
    <path d="M4 16h16" />
    <path d="M2 12l2-8h16l2 8" />
    <path d="M4 12v4" />
    <path d="M20 12v4" />
    <path d="M12 12V4" />
    <path d="M8 12V4" />
    <path d="M16 12V4" />
    <path d="m2.5 12 19-0" />
    <path d="m3.5 8 17 0" />
  </svg>
);


export function Logo({ isWhite = false, className }: { isWhite?: boolean, className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="relative h-8 w-8">
        <MarketStallIcon
          className={`h-8 w-8 ${
            isWhite ? "text-primary-foreground" : "text-primary"
          }`}
        />
        <svg
          viewBox="0 0 100 25"
          className="absolute -bottom-1 left-0 w-full"
        >
          <defs>
            <pattern
              id="stripe"
              patternUnits="userSpaceOnUse"
              width="20"
              height="10"
              patternTransform="rotate(0)"
            >
              <path d="M0,0 l20,0" stroke="#e63946" strokeWidth="10" />
              <path d="M0,10 l20,10" stroke="#ffffff" strokeWidth="10" />
            </pattern>
          </defs>
          <path d="M0,0 Q50,25 100,0 L100,12 Q50,37 0,12 Z" fill="url(#stripe)" />
        </svg>
      </div>
      <span
        className={`font-headline text-2xl font-bold tracking-tight ${
          isWhite ? "text-accent" : "text-accent"
        }`}
      >
        Luzia
      </span>
      <span
        className={`font-headline text-2xl font-bold tracking-tight ${
          isWhite ? "text-primary-foreground" : "text-primary"
        }`}
      >
        Delivery
      </span>
    </div>
  );
}
