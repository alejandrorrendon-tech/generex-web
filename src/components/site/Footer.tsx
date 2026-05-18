import Image from "next/image";

export function Footer() {
  return (
    <footer className="relative border-t border-[color:var(--color-line)]/60 bg-[color:var(--color-bg)]/60">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <Image
              src="/brand/generex-logo-cropped.png"
              alt="GenerEx"
              width={140}
              height={36}
              className="h-8 w-auto"
            />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[color:var(--color-fg-muted)]">
              Distribuidores autorizados de generadores residenciales y comerciales.
              Catálogo 2026.
            </p>
          </div>
          <div className="text-sm">
            <p className="text-[10px] uppercase tracking-[0.18em] text-[color:var(--color-fg-dim)] mb-3">
              Catálogo
            </p>
            <ul className="space-y-2 text-[color:var(--color-fg-muted)]">
              <li><a href="#residencial" className="hover:text-[color:var(--color-fg)] transition-colors duration-150 ease-[var(--ease-out-quad)]">Residencial · 8–30 kW</a></li>
              <li><a href="#comercial" className="hover:text-[color:var(--color-fg)] transition-colors duration-150 ease-[var(--ease-out-quad)]">Comercial · 20–2,100 kW</a></li>
              <li><a href="#proceso" className="hover:text-[color:var(--color-fg)] transition-colors duration-150 ease-[var(--ease-out-quad)]">Nuestro proceso</a></li>
            </ul>
          </div>
          <div className="text-sm">
            <p className="text-[10px] uppercase tracking-[0.18em] text-[color:var(--color-fg-dim)] mb-3">
              Contacto
            </p>
            <ul className="space-y-2 text-[color:var(--color-fg-muted)]">
              <li><a href="#cotizar" className="hover:text-[color:var(--color-fg)] transition-colors duration-150 ease-[var(--ease-out-quad)]">Solicitar cotización</a></li>
              <li><a href="mailto:info@generex.mx" className="hover:text-[color:var(--color-fg)] transition-colors duration-150 ease-[var(--ease-out-quad)]">info@generex.mx</a></li>
              <li><a href="https://wa.me/" className="hover:text-[color:var(--color-fg)] transition-colors duration-150 ease-[var(--ease-out-quad)]">WhatsApp</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-[color:var(--color-line)]/60 pt-6 sm:flex-row sm:items-center sm:justify-between text-xs text-[color:var(--color-fg-dim)]">
          <p>© {new Date().getFullYear()} GenerEx. Catálogo 2026 — precios en MXN, no incluyen flete.</p>
          <p>Demo construido con Next.js · Motion · Tailwind.</p>
        </div>
      </div>
    </footer>
  );
}
