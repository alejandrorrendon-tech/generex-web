"use client";

import { motion } from "motion/react";
import { useState } from "react";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function Cta() {
  const [sent, setSent] = useState(false);
  return (
    <section id="cotizar" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="relative overflow-hidden rounded-[2rem] border border-[color:var(--color-line-strong)] bg-gradient-to-br from-[color:var(--color-bg-2)] to-[color:var(--color-bg)] p-8 sm:p-14"
        >
          <div
            aria-hidden
            className="absolute -top-32 -right-24 h-80 w-80 rounded-full bg-[color:var(--color-accent)]/15 blur-3xl"
          />
          <div
            aria-hidden
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "linear-gradient(transparent 95%, rgba(255,255,255,0.4) 95%), linear-gradient(90deg, transparent 95%, rgba(255,255,255,0.4) 95%)",
              backgroundSize: "40px 40px",
            }}
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[color:var(--color-line)] bg-white/[0.02] px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-[color:var(--color-fg-muted)]">
                Cotizar
              </span>
              <h2 className="mt-4 text-balance font-[family-name:var(--font-display)] text-4xl sm:text-5xl leading-[1.02] tracking-tight">
                Estudio de carga <em className="italic">sin costo.</em>
              </h2>
              <p className="mt-4 text-base text-[color:var(--color-fg-muted)] leading-relaxed">
                Cuéntanos qué necesitas. Te respondemos en menos de 24 horas con la capacidad
                recomendada y un precio cerrado.
              </p>

              <div className="mt-8 flex flex-col gap-3 text-sm text-[color:var(--color-fg-muted)]">
                <Row k="Tiempo de respuesta" v="< 24 h" />
                <Row k="Cobertura" v="Nacional" />
                <Row k="Instalación" v="Técnicos certificados" />
                <Row k="Seguimiento" v="Sin costo, de por vida" />
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="relative rounded-2xl border border-[color:var(--color-line)] bg-[color:var(--color-bg)]/60 p-6 backdrop-blur"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Field label="Nombre" placeholder="Ana López" />
                <Field label="Teléfono" placeholder="55 0000 0000" type="tel" />
              </div>
              <div className="mt-3">
                <Field label="Email" placeholder="hola@correo.com" type="email" />
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <Select
                  label="Uso"
                  options={["Residencial", "Comercial / Industrial"]}
                />
                <Select
                  label="Capacidad estimada"
                  options={["No sé aún", "10 kW", "20 kW", "30 kW", "50+ kW", "100+ kW"]}
                />
              </div>
              <div className="mt-3">
                <label className="block text-[10px] uppercase tracking-[0.18em] text-[color:var(--color-fg-dim)] mb-1.5">
                  Detalles
                </label>
                <textarea
                  rows={3}
                  placeholder="¿Casa, negocio, fábrica? ¿Qué quieres que respalde?"
                  className="w-full resize-none rounded-xl border border-[color:var(--color-line)] bg-white/[0.02] px-3 py-2.5 text-sm text-[color:var(--color-fg)] placeholder:text-[color:var(--color-fg-dim)] outline-none focus:border-[color:var(--color-accent)]/60 focus:bg-white/[0.04] transition-[border-color,background-color] duration-150 ease-[var(--ease-out-quad)]"
                />
              </div>
              <button
                type="submit"
                disabled={sent}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[color:var(--color-accent)] px-5 py-3 text-sm font-medium text-[color:var(--color-bg)] active:scale-[0.98] hover:bg-[color:var(--color-accent-2)] transition-[transform,background-color] duration-150 ease-[var(--ease-out-quad)] disabled:opacity-80"
              >
                {sent ? (
                  <>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M20 6 9 17l-5-5"/>
                    </svg>
                    Enviado — te contactamos pronto
                  </>
                ) : (
                  <>
                    Enviar solicitud
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>
                    </svg>
                  </>
                )}
              </button>
              <p className="mt-3 text-center text-[11px] text-[color:var(--color-fg-dim)]">
                Demo: el formulario no envía datos reales.
              </p>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between border-b border-dashed border-[color:var(--color-line)]/60 pb-2 last:border-0 last:pb-0">
      <span className="text-[color:var(--color-fg-dim)]">{k}</span>
      <span className="text-[color:var(--color-fg)]">{v}</span>
    </div>
  );
}

function Field({
  label,
  type = "text",
  placeholder,
}: {
  label: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="block text-[10px] uppercase tracking-[0.18em] text-[color:var(--color-fg-dim)] mb-1.5">
        {label}
      </span>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full rounded-xl border border-[color:var(--color-line)] bg-white/[0.02] px-3 py-2.5 text-sm text-[color:var(--color-fg)] placeholder:text-[color:var(--color-fg-dim)] outline-none focus:border-[color:var(--color-accent)]/60 focus:bg-white/[0.04] transition-[border-color,background-color] duration-150 ease-[var(--ease-out-quad)]"
      />
    </label>
  );
}

function Select({ label, options }: { label: string; options: string[] }) {
  return (
    <label className="block">
      <span className="block text-[10px] uppercase tracking-[0.18em] text-[color:var(--color-fg-dim)] mb-1.5">
        {label}
      </span>
      <select
        className="w-full appearance-none rounded-xl border border-[color:var(--color-line)] bg-white/[0.02] px-3 py-2.5 text-sm text-[color:var(--color-fg)] outline-none focus:border-[color:var(--color-accent)]/60 transition-[border-color,background-color] duration-150 ease-[var(--ease-out-quad)] bg-[length:14px] bg-[position:right_12px_center] bg-no-repeat pr-9"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%23b4b8d6' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='m6 9 6 6 6-6'/></svg>\")",
        }}
      >
        {options.map((o) => (
          <option key={o} value={o} className="bg-[color:var(--color-bg)] text-[color:var(--color-fg)]">
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}
