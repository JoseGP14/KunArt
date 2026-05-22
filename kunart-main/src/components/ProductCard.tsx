import { Star, Plus } from "lucide-react";
import type { Product } from "@/lib/products";
import { useCart } from "@/lib/cart";

export function ProductCard({ product }: { product: Product }) {
  const { add, setOpen } = useCart();

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition hover:-translate-y-1 hover:shadow-lg">
      <div className="aspect-square overflow-hidden bg-muted">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{product.category}</span>
        <h3 className="mt-1 line-clamp-2 font-display text-base font-semibold text-foreground">{product.name}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{product.description}</p>
        <div className="mt-2 flex items-center gap-1 text-sm text-accent">
          <Star className="h-4 w-4 fill-current" />
          <span className="font-medium text-foreground">{product.rating}</span>
        </div>
        <div className="mt-auto flex items-end justify-between pt-4">
          <span className="font-display text-2xl font-bold text-foreground">${product.price.toFixed(2)}</span>
          <button
            onClick={() => { add(product); setOpen(true); }}
            className="flex items-center gap-1 rounded-full bg-primary px-3 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90"
            aria-label={`Agregar ${product.name} al carrito`}
          >
            <Plus className="h-4 w-4" /> Agregar
          </button>
        </div>
      </div>
    </article>
  );
}
