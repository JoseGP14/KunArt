import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { categories, products } from "@/lib/products";
import { SlidersHorizontal } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KunArt — Tienda online de productos artesanales" },
      { name: "description", content: "Compra productos artesanales de la cultura KUNA en KunArt." },
      { property: "og:title", content: "KunArt" },
      { property: "og:description", content: "Tienda online con los mejores productos seleccionados." },
    ],
  }),
  component: Index,
});

function Index() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<(typeof categories)[number]>("Todas");
  const [maxPrice, setMaxPrice] = useState(800);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return products.filter((p) => {
      if (category !== "Todas" && p.category !== category) return false;
      if (p.price > maxPrice) return false;
      if (q && !p.name.toLowerCase().includes(q) && !p.description.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [search, category, maxPrice]);

  return (
    <div className="flex min-h-screen flex-col">
      <Header search={search} onSearch={setSearch} />

      {/* Hero */}
      <section
  className="relative border-b border-border bg-cover bg-center text-white"
  style={{
    backgroundImage: "url('/imagenesP/baner.png')",
  }}
>
<div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 md:py-24">
          <span className="rounded-full bg-accent/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent">
            Nueva colección
          </span>
          <h1 className="mt-4 max-w-2xl font-display text-4xl font-extrabold leading-tight md:text-6xl">
            Productos artesanales, <span className="text-accent">de alta calidad</span>.
          </h1>
         
        </div>
      </section>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10">
        <div className="grid gap-8 md:grid-cols-[240px_1fr]">
          {/* Filters sidebar */}
          <aside className="space-y-6 self-start rounded-xl border border-border bg-card p-5 md:sticky md:top-20">
            <div className="flex items-center gap-2 font-display text-lg font-semibold">
              <SlidersHorizontal className="h-4 w-4" /> Filtros
            </div>

            <div>
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Categoría</h3>
              <div className="space-y-1">
                {categories.map((c) => (
                  <button
                    key={c}
                    onClick={() => setCategory(c)}
                    className={`block w-full rounded-md px-3 py-2 text-left text-sm transition ${
                      category === c
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-muted"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Precio máx: <span className="text-foreground">${maxPrice}</span>
              </h3>
              <input
                type="range"
                min={5.00}
                max={120.00}
                step={7}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[var(--primary)]"
              />
            </div>
          </aside>

          {/* Product grid */}
          <section>
            <div className="mb-6 flex items-baseline justify-between">
              <h2 className="font-display text-2xl font-bold">
                {category === "Todas" ? "Todos los productos" : category}
              </h2>
              <span className="text-sm text-muted-foreground">{filtered.length} resultados</span>
            </div>

            {filtered.length === 0 ? (
              <div className="rounded-xl border border-dashed border-border p-12 text-center text-muted-foreground">
                No se encontraron productos. Prueba con otros filtros.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
