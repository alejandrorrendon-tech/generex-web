"use client";

import { motion } from "motion/react";
import { processSteps } from "@/lib/data";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function Process() {
  return (
    <section id="proceso" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Proceso"
          title={<>Cuatro pasos. <em className="font-[family-name:var(--font-display)] italic font-normal">Cero improvisación.</em></>}
          description="Estudio sin costo, generador a medida, instalación con técnicos certificados y seguimiento permanente."
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-[color:var(--color-line)] bg-[color:var(--color-line)]">
          {processSteps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: EASE_OUT }}
              className="relative group bg-[color:var(--color-bg)] p-6 sm:p-8 hover:bg-[color:var(--color-bg-2)] transition-colors duration-200 ease-[var(--ease-out-quad)]"
            >
              <div className="flex items-baseline gap-3">
                <span className="text-[10px] uppercase tracking-[0.18em] text-[color:var(--color-fg-dim)]">
                  Paso {i + 1}
                </span>
                <span className="text-[color:var(--color-accent)] text-sm font-medium">{s.pct}</span>
              </div>
              <h3 className="mt-4 text-xl font-medium text-[color:var(--color-fg)]">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[color:var(--color-fg-muted)]">{s.body}</p>
              <div className="absolute inset-x-6 sm:inset-x-8 bottom-6 sm:bottom-8 h-px bg-gradient-to-r from-[color:var(--color-accent)]/0 via-[color:var(--color-accent)]/40 to-[color:var(--color-accent)]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 ease-[var(--ease-out-quad)]" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <motion.span
        initial={{ opacity: 0, y: 6 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.4, ease: EASE_OUT }}
        className="inline-flex items-center gap-2 rounded-full border border-[color:var(--color-line)] bg-white/[0.02] px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-[color:var(--color-fg-muted)]"
      >
        {eyebrow}
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, delay: 0.05, ease: EASE_OUT }}
        className="mt-4 text-balance text-3xl sm:text-5xl tracking-tight leading-[1.05]"
      >
        {title}
      </motion.h2>
      {description ? (
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.1, ease: EASE_OUT }}
          className="mt-4 text-balance text-[color:var(--color-fg-muted)] leading-relaxed"
        >
          {description}
        </motion.p>
      ) : null}
    </div>
  );
}
