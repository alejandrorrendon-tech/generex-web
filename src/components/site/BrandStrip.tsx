"use client";

import Image from "next/image";

const brands = [
  { name: "Generac", src: "/brand/generac-logo.png", w: 110 },
  { name: "Genmann", src: "/brand/genmann-logo.png", w: 130 },
  { name: "Enerwell", text: "Enerwell" },
  { name: "Comcast Energy", text: "COMCAST" },
  { name: "Merex", text: "Merex" },
];

export function BrandStrip() {
  return (
    <section
      aria-label="Marcas que distribuimos"
      className="relative border-y border-[color:var(--color-line)]/60 bg-[color:var(--color-bg)]/40 py-8 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="text-center text-xs uppercase tracking-[0.18em] text-[color:var(--color-fg-dim)]">
          Distribuidores autorizados
        </p>
        <div
          className="relative mt-6 overflow-hidden"
          style={{
            maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          }}
        >
          <div className="marquee-track flex w-max items-center gap-16">
            {[...brands, ...brands, ...brands].map((b, i) => (
              <div key={`${b.name}-${i}`} className="flex h-10 items-center opacity-70">
                {b.src ? (
                  <Image
                    src={b.src}
                    alt={b.name}
                    width={b.w ?? 120}
                    height={40}
                    className="h-8 w-auto object-contain brightness-0 invert"
                  />
                ) : (
                  <span className="text-lg font-semibold tracking-wide text-[color:var(--color-fg-muted)]">
                    {b.text}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
