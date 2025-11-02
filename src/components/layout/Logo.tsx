import { cn } from "@/lib/utils";

export function Logo({ isWhite = false, className }: { isWhite?: boolean, className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img 
        src="/logo.png"
        alt="Luzia Delivery Logo"
        className="object-contain h-10"
        style={{ width: "140px", height: "40px" }}
      />
    </div>
  );
}
