"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { useRef } from "react";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
    layoutEffect: false,
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -40]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.5]);

  return (
    <section
      id="top"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative isolate overflow-hidden grain pt-32 pb-24 sm:pt-40 sm:pb-32"
    >
      {/* radial glow */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-[700px]"
        style={{
          background:
            "radial-gradient(800px 500px at 50% 0%, rgba(255,192,67,0.16), transparent 70%)",
        }}
      />
      {/* grid */}
      <svg
        aria-hidden
        className="absolute inset-0 -z-10 h-full w-full opacity-[0.08]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      <motion.div
        style={{ y, opacity }}
        className="mx-auto max-w-7xl px-5 sm:px-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="mx-auto inline-flex w-full max-w-fit items-center gap-2 rounded-full border border-[color:var(--color-line)] bg-white/[0.02] px-3 py-1 text-xs text-[color:var(--color-fg-muted)]"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[color:var(--color-accent)] opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[color:var(--color-accent)]" />
          </span>
          Catálogo 2026 — disponible
        </motion.div>

        <h1 className="mt-6 text-balance text-center font-[family-name:var(--font-display)] text-[clamp(2.6rem,7vw,5.5rem)] leading-[0.95] tracking-tight">
          <StaggerLine>
            <span>Energía</span>
            <span>
              <em className="italic">automática</em>
            </span>
            <span>para tu casa</span>
          </StaggerLine>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.4, ease: EASE_OUT }}
          className="mx-auto mt-6 max-w-xl text-balance text-center text-base sm:text-lg text-[color:var(--color-fg-muted)] leading-relaxed"
        >
          Generadores residenciales y comerciales con estudio de carga, instalación profesional
          y mantenimiento incluido. Cuando se va la luz, tú no te enteras.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.55, ease: EASE_OUT }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#cotizar"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[color:var(--color-accent)] px-5 py-3 text-sm font-medium text-[color:var(--color-bg)] active:scale-[0.97] transition-[transform,background-color] duration-150 ease-[var(--ease-out-quad)] hover:bg-[color:var(--color-accent-2)]"
          >
            <span>Solicitar estudio gratis</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-200 ease-[var(--ease-out-quad)] group-hover:translate-x-0.5">
              <path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>
            </svg>
          </a>
          <a
            href="#residencial"
            className="inline-flex items-center gap-2 rounded-full border border-[color:var(--color-line-strong)] bg-white/[0.02] px-5 py-3 text-sm text-[color:var(--color-fg)] hover:bg-white/[0.04] active:scale-[0.97] transition-[transform,background-color] duration-150 ease-[var(--ease-out-quad)]"
          >
            Ver catálogo
          </a>
        </motion.div>

        {/* product showcase */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.5, ease: EASE_OUT }}
          className="relative mx-auto mt-16 max-w-4xl"
        >
          <div
            aria-hidden
            className="absolute inset-x-10 -bottom-6 h-16 rounded-[100%] blur-2xl bg-[color:var(--color-accent)]/30"
          />
          <div className="relative overflow-hidden rounded-3xl border border-[color:var(--color-line-strong)] bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-2">
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-[color:var(--color-bg-2)]">
              <Image
                src="/products/generac-residencial.png"
                alt="Generador Generac"
                fill
                priority
                sizes="(min-width: 768px) 768px, 100vw"
                className="object-contain p-8"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,192,67,0.20),transparent_55%)]"
              />
            </div>
          </div>

          {/* floating spec chips */}
          <FloatingChip className="absolute -left-2 sm:left-6 top-8" delay={0.9}>
            <span className="text-[10px] uppercase tracking-wider text-[color:var(--color-fg-dim)]">Capacidad</span>
            <span className="text-sm font-medium text-[color:var(--color-fg)]">8 kW — 2,100 kW</span>
          </FloatingChip>
          <FloatingChip className="absolute -right-2 sm:right-6 bottom-12" delay={1.05}>
            <span className="text-[10px] uppercase tracking-wider text-[color:var(--color-fg-dim)]">Combustible</span>
            <span className="text-sm font-medium text-[color:var(--color-fg)]">Gas LP · Diésel</span>
          </FloatingChip>
        </motion.div>
      </motion.div>
    </section>
  );
}

function StaggerLine({ children }: { children: React.ReactNode }) {
  const items = Array.isArray(children) ? children : [children];
  return (
    <span className="block">
      {items.map((child, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 + i * 0.08, ease: EASE_OUT }}
          className="inline-block mr-3"
        >
          {child}
        </motion.span>
      ))}
    </span>
  );
}

function FloatingChip({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: EASE_OUT }}
      className={`hidden sm:flex flex-col gap-0.5 rounded-2xl border border-[color:var(--color-line-strong)] bg-[color:var(--color-bg-2)]/80 backdrop-blur-md px-4 py-2.5 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] ${className ?? ""}`}
    >
      {children}
    </motion.div>
  );
}
