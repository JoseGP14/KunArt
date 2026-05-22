import { Link } from "@tanstack/react-router";
import { ShoppingCart, Search, Store } from "lucide-react";
import { useCart } from "@/lib/cart";

type Props = {
  search?: string;
  onSearch?: (v: string) => void;
};

export function Header({ search, onSearch }: Props) {
  const { count, setOpen } = useCart();

  return (
    <header
  className="sticky top-0 z-40 border-b border-white/10 bg-cover bg-center text-white"
  style={{
    backgroundImage: "url('/imagenesP/headerFondo.png')",
  }}
>
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold">
          <img
  src="/imagenesP/logo kunart.png"
  alt="KunArt Logo"
  className="h-20 w-auto scale-[2] origin-left translate-y-2"
/>
        </Link>

        {onSearch && (
          <div className="relative ml-24 flex-1 max-w-2xl">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={search ?? ""}
              onChange={(e) => onSearch(e.target.value)}
              placeholder="Buscar producto..."
              className="w-full rounded-full bg-background py-2 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground outline-none ring-accent focus:ring-2"
            />
          </div>
        )}

        <nav className="ml-auto flex items-center gap-5 text-sm">
          <Link to="/about" className="hidden hover:text-accent sm:block">Sobre nosotros</Link>
          <Link to="/contact" className="hidden hover:text-accent sm:block">Contacto</Link>
          <button
            onClick={() => setOpen(true)}
            className="relative flex items-center gap-2 rounded-full bg-primary px-4 py-2 font-medium text-primary-foreground transition hover:opacity-90"
          >
            <ShoppingCart className="h-4 w-4" />
            <span className="hidden sm:inline">Carrito</span>
            {count > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-xs font-bold text-accent-foreground">
                {count}
              </span>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}
