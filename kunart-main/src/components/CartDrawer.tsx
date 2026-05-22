import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart";
import { useEffect } from "react";

export function CartDrawer() {
  const { items, open, setOpen, setQty, remove, total, clear } = useCart();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);
  const shipping = total >= 50 ? 0 : 15.00;
  const finalTotal = total + shipping;

  return (
    <>
      <div
        className={`fixed inset-0 z-50 bg-black/50 transition-opacity ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={() => setOpen(false)}
      />
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-background shadow-2xl transition-transform ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <header className="flex items-center justify-between border-b border-border p-4">
          <h2 className="flex items-center gap-2 font-display text-lg font-semibold">
            <ShoppingBag className="h-5 w-5" /> Tu carrito
          </h2>
          <button onClick={() => setOpen(false)} className="rounded-full p-2 hover:bg-muted" aria-label="Cerrar">
            <X className="h-5 w-5" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center text-muted-foreground">
              <ShoppingBag className="mb-3 h-12 w-12 opacity-30" />
              <p>Tu carrito está vacío</p>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map(({ product, qty }) => (
                <li key={product.id} className="flex gap-3 rounded-lg border border-border p-3">
                  <img src={product.image} alt={product.name} className="h-20 w-20 rounded-md object-cover" />
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="line-clamp-2 text-sm font-medium">{product.name}</h3>
                      <button onClick={() => remove(product.id)} className="text-muted-foreground hover:text-destructive" aria-label="Eliminar">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <span className="text-xs text-muted-foreground">{product.category}</span>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-border">
                        <button onClick={() => setQty(product.id, qty - 1)} className="p-1.5 hover:bg-muted" aria-label="Quitar">
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center text-sm">{qty}</span>
                        <button onClick={() => setQty(product.id, qty + 1)} className="p-1.5 hover:bg-muted" aria-label="Agregar">
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="font-display font-semibold">${(product.price * qty).toFixed(2)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <footer className="space-y-3 border-t border-border p-4">
            <div className="space-y-2">
  <div className="flex items-center justify-between text-sm">
    <span className="text-muted-foreground">Subtotal</span>
    <span>${total.toFixed(2)}</span>
  </div>

  <div className="flex items-center justify-between text-sm">
    <span className="text-muted-foreground">
      Envío
      {shipping === 0 && (
        <span className="ml-1 text-green-600">
          (Gratis)
        </span>
      )}
    </span>

    <span>
      {shipping === 0 ? "$0.00" : `$${shipping.toFixed(2)}`}
    </span>
  </div>

  <div className="border-t border-border pt-3">
    <div className="flex items-center justify-between text-lg">
      <span className="font-medium">Total</span>
      <span className="font-display text-2xl font-bold">
        ${finalTotal.toFixed(2)}
      </span>
    </div>
  </div>
</div>

{total < 40 && (
  <p className="text-xs text-muted-foreground">
    Agrega ${(50 - total).toFixed(2)} más para obtener envío gratis.
  </p>
)}

{total >= 50 && (
  <p className="text-xs font-medium text-green-600">
    ¡Tienes envío gratis!
  </p>
)}
            <button className="w-full rounded-full bg-primary py-3 font-semibold text-primary-foreground transition hover:opacity-90">
              Finalizar compra
            </button>
            <button onClick={clear} className="w-full text-sm text-muted-foreground hover:text-destructive">
              Vaciar carrito
            </button>
          </footer>
        )}
      </aside>
    </>
  );
}
