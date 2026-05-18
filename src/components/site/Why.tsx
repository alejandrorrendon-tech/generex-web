"use client";

import { motion } from "motion/react";
import { reasons } from "@/lib/data";
import { SectionHeader } from "./Process";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const icons: Record<string, React.ReactNode> = {
  "Sistema acústico de fábrica": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M11 5 6 9H2v6h4l5 4z" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7" />
      <path d="M19 5a9 9 0 0 1 0 14" opacity="0.4" />
    </svg>
  ),
  "Arranque automático": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="m13 2-10 12h9l-1 8 10-12h-9z" />
    </svg>
  ),
  "Técnicos certificados": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
  "Soporte sin costo": (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  ),
};

export function Why() {
  return (
    <section id="por-que" className="relative py-24 sm:py-32 border-t border-[color:var(--color-line)]/60">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Por qué nosotros"
          title={<>No solo vendemos generadores. <em className="font-[family-name:var(--font-display)] italic font-normal">Garantizamos la luz.</em></>}
          description="Cada equipo es estudiado, configurado, instalado y seguido por nuestro equipo."
        />

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: EASE_OUT }}
              className="relative flex flex-col gap-3 rounded-2xl border border-[color:var(--color-line)] bg-[color:var(--color-bg-2)]/30 p-6 hover:border-[color:var(--color-line-strong)] transition-colors duration-200 ease-[var(--ease-out-quad)]"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[color:var(--color-accent)]/10 text-[color:var(--color-accent)] [&>svg]:h-5 [&>svg]:w-5">
                {icons[r.title]}
              </div>
              <h3 className="text-base font-medium text-[color:var(--color-fg)]">{r.title}</h3>
              <p className="text-sm leading-relaxed text-[color:var(--color-fg-muted)]">{r.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
