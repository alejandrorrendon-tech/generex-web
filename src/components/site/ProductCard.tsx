"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useState } from "react";
import type { ProductLine } from "@/lib/data";
import { formatMXN, cn } from "@/lib/utils";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function ProductCard({ product, index = 0 }: { product: ProductLine; index?: number }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = product.specs[activeIndex];
  const minKw = product.specs[0].kw;
  const maxKw = product.specs[product.specs.length - 1].kw;

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: EASE_OUT }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-[color:var(--color-line)] bg-[color:var(--color-bg-2)]/40 backdrop-blur-sm transition-colors duration-200 ease-[var(--ease-out-quad)] hover:border-[color:var(--color-line-strong)]"
    >
      {/* image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-b from-white/[0.05] via-white/[0.02] to-transparent">
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_85%,rgba(255,192,67,0.06),transparent_55%)]"
        />
        <Image
          src={product.image}
          alt={`${product.brand} ${product.family}`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-contain p-6 transition-transform duration-300 ease-[var(--ease-out-quad)] group-hover:scale-[1.03]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,192,67,0.10),transparent_60%)] opacity-0 transition-opacity duration-300 ease-[var(--ease-out-quad)] group-hover:opacity-100"
        />
        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[color:var(--color-bg)]/80 backdrop-blur px-2.5 py-1 text-[10px] uppercase tracking-wider text-[color:var(--color-fg-muted)] border border-[color:var(--color-line)]">
          {product.segment === "residencial" ? "Residencial" : "Comercial"}
        </span>
      </div>

      {/* body */}
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div>
          <p className="text-[10px] uppercase tracking-[0.18em] text-[color:var(--color-fg-dim)]">
            {product.brand}
          </p>
          <h3 className="mt-1 text-xl font-medium text-[color:var(--color-fg)]">
            {product.family}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[color:var(--color-fg-muted)]">
            {product.blurb}
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-[color:var(--color-fg-dim)]">
          <Pill>{minKw}–{maxKw} kW</Pill>
          <Pill>{product.fuel}</Pill>
        </div>

        {/* spec selector */}
        <div className="mt-auto">
          <p className="text-[10px] uppercase tracking-[0.18em] text-[color:var(--color-fg-dim)]">
            Selecciona capacidad
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {product.specs.map((s, i) => (
              <button
                key={s.kw}
                onClick={() => setActiveIndex(i)}
                className={cn(
                  "rounded-full px-2.5 py-1 text-xs font-medium transition-[background-color,color] duration-150 ease-[var(--ease-out-quad)]",
                  i === activeIndex
                    ? "bg-[color:var(--color-accent)] text-[color:var(--color-bg)]"
                    : "bg-white/[0.04] text-[color:var(--color-fg-muted)] hover:bg-white/[0.08] hover:text-[color:var(--color-fg)]"
                )}
              >
                {s.kw} kW
              </button>
            ))}
          </div>

          <div className="mt-4 flex items-end justify-between gap-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-[color:var(--color-fg-dim)]">
                Precio
              </p>
              <motion.p
                key={activeIndex}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18, ease: EASE_OUT }}
                className="mt-0.5 text-xl font-semibold tracking-tight text-[color:var(--color-fg)]"
              >
                {active.onRequest ? "Bajo cotización" : formatMXN(active.price ?? 0)}
              </motion.p>
            </div>
            <a
              href="#cotizar"
              className="inline-flex items-center gap-1 rounded-full border border-[color:var(--color-line-strong)] bg-white/[0.02] px-3 py-1.5 text-xs text-[color:var(--color-fg)] hover:bg-white/[0.06] active:scale-[0.97] transition-[transform,background-color] duration-150 ease-[var(--ease-out-quad)]"
            >
              Cotizar
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-[color:var(--color-line)] bg-white/[0.02] px-2 py-0.5">
      {children}
    </span>
  );
}
