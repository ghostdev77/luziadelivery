import { cn } from "@/lib/utils";
import Image from "next/image";

export function Logo({ isWhite = false, className }: { isWhite?: boolean, className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Image 
        src="/logo.png"
        alt="Luzia Delivery Logo"
        width={140}
        height={40}
        className="object-contain h-10"
        style={{ width: "auto" }}
        priority
      />
    </div>
  );
}
