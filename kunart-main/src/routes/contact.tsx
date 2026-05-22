import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contáctanos — KunArt" },
      { name: "description", content: "Estamos aquí para ayudarte. Escríbenos y te respondemos en menos de 24h." },
      { property: "og:title", content: "Contáctanos — KunArt" },
      { property: "og:description", content: "Habla con nuestro equipo de atención al cliente." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-16">
        <span className="text-sm font-semibold uppercase tracking-wider text-primary">Contáctanos</span>
        <h1 className="mt-2 font-display text-4xl font-extrabold md:text-5xl">
          Hablemos.
        </h1>
        <p className="mt-4 max-w-xl text-lg text-muted-foreground">
          ¿Tienes una pregunta sobre un pedido, una prenda o quieres colaborar? Escríbenos y te respondemos en menos de 24 horas.
        </p>

        <div className="mt-12 grid gap-10 md:grid-cols-[1fr_320px]">
          <form
            onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            className="space-y-4 rounded-xl border border-border bg-card p-6"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="mb-1 block font-medium">Nombre</span>
                <input required className="w-full rounded-md border border-border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-primary" />
              </label>
              <label className="block text-sm">
                <span className="mb-1 block font-medium">Email</span>
                <input required type="email" className="w-full rounded-md border border-border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-primary" />
              </label>
            </div>
            <label className="block text-sm">
              <span className="mb-1 block font-medium">Asunto</span>
              <input required className="w-full rounded-md border border-border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-primary" />
            </label>
            <label className="block text-sm">
              <span className="mb-1 block font-medium">Mensaje</span>
              <textarea required rows={5} className="w-full rounded-md border border-border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-primary" />
            </label>
            <button type="submit" className="flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-semibold text-primary-foreground transition hover:opacity-90">
              <Send className="h-4 w-4" /> Enviar mensaje
            </button>
            {sent && <p className="text-sm text-primary">¡Gracias! Te contactaremos pronto.</p>}
          </form>

          <aside className="space-y-4 text-sm">
            <div className="rounded-xl border border-border bg-card p-5">
              <Mail className="h-5 w-5 text-accent" />
              <h3 className="mt-2 font-semibold">Email</h3>
              <p className="text-muted-foreground">Kunart@gmail.com</p>
            </div>
            <div className="rounded-xl border border-border bg-card p-5">
              <Phone className="h-5 w-5 text-accent" />
              <h3 className="mt-2 font-semibold">Teléfono</h3>
              <p className="text-muted-foreground">+507 1234-123</p>
            </div>
            <div className="rounded-xl border border-border bg-card p-5">
              <MapPin className="h-5 w-5 text-accent" />
              <h3 className="mt-2 font-semibold">Oficina</h3>
              <p className="text-muted-foreground">aun no tenemos :(</p>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}
