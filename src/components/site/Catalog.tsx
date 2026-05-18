import { ProductCard } from "./ProductCard";
import { SectionHeader } from "./Process";
import type { ProductLine } from "@/lib/data";

export function Catalog({
  id,
  eyebrow,
  title,
  description,
  products,
}: {
  id: string;
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  products: ProductLine[];
}) {
  return (
    <section id={id} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader eyebrow={eyebrow} title={title} description={description} />
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p, i) => (
            <ProductCard key={p.family} product={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
