import React from "react";

type Props = {
  title?: string;
  children: React.ReactNode;
  ariaLabel?: string;
};

export function HorizontalRow({ title, children, ariaLabel }: Props) {
  return (
    <section className="py-8 md:py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            {title && (
                <h2 className="mb-6 text-2xl md:text-3xl font-bold tracking-tight">
                {title}
                </h2>
            )}
        </div>

      <div
        role="region"
        aria-label={ariaLabel ?? title ?? "Scroll list"}
        className="overflow-x-hidden"
      >
        <div
          className="inline-flex space-x-4 overflow-x-auto no-scrollbar snap-x snap-mandatory touch-pan-x scroll-smooth pl-4 sm:pl-6 lg:pl-8"
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          {children}
          <div className="shrink-0 w-1 h-1"></div>
        </div>
      </div>
    </section>
  );
}
