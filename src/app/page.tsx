import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { BrandStrip } from "@/components/site/BrandStrip";
import { Process } from "@/components/site/Process";
import { Catalog } from "@/components/site/Catalog";
import { Why } from "@/components/site/Why";
import { Cta } from "@/components/site/Cta";
import { Footer } from "@/components/site/Footer";
import { residential, commercial } from "@/lib/data";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="overflow-clip">
        <Hero />
        <BrandStrip />
        <Process />
        <Catalog
          id="residencial"
          eyebrow="Residencial"
          title={<>Para tu casa. <em className="font-[family-name:var(--font-display)] italic font-normal">8 — 30 kW.</em></>}
          description="Generadores automáticos, acústicos y a gas. Cuatro marcas: Generac 2026, Generac Guardian, Enerwell y Genmann."
          products={residential}
        />
        <Catalog
          id="comercial"
          eyebrow="Comercial e industrial"
          title={<>Para tu negocio. <em className="font-[family-name:var(--font-display)] italic font-normal">20 — 2,100 kW.</em></>}
          description="Líneas Comcast Super Silent, Merex y Genmann. Diésel de fábrica, gas LP o natural bajo pedido."
          products={commercial}
        />
        <Why />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
