import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Truck, ShieldCheck, Heart, Users } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Sobre nosotros — KunArt" },
      { name: "description", content: "Conoce la historia, misión y equipo detrás de KunArt." },
      { property: "og:title", content: "Sobre nosotros — KunArt" },
      { property: "og:description", content: "Conoce la historia y misión de KunArt." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-16">
        <span className="text-sm font-semibold uppercase tracking-wider text-primary">Sobre nosotros</span>
        <h1 className="mt-2 font-display text-4xl font-extrabold md:text-5xl">
          Realizamos costureria y artesania de <span className="text-primary">alta calidad</span>.
        </h1>
        <p className="mt-6 text-lg text-muted-foreground">
          En KunArt nos dedicamos a crear prendas y accesorios inspirados en la cultura kuna y el arte artesanal panameño. Nuestro objetivo es combinar tradición y diseño moderno para ofrecer productos únicos que resalten la identidad cultural de Panamá a través de detalles hechos con creatividad y pasión.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {[
            { icon: Truck, title: "Envío", text: "Realizamos envios a toda la capital de Panamá." },
            { icon: ShieldCheck, title: "Compra segura", text: "Pagos cifrados y garantía de devolución de 30 días." },
            { icon: Heart, title: "Hecho con pasión", text: "Todos nuestros productos estan echo con amor." },
            { icon: Users, title: "Pedidos personalizados", text: "Puedes escribirnos al Whatsapp, para realizar un pedido personalizado. escribenos al +507 6737-3090." },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-xl border border-border bg-card p-6">
              <Icon className="h-8 w-8 text-accent" />
              <h3 className="mt-3 font-display text-lg font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
