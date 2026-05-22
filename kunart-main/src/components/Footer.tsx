import { Link } from "@tanstack/react-router";
import { Store, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-[var(--header)] text-[var(--header-foreground)]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-4">
        <div>
          <div className="flex items-center justify-center overflow-visible">
  <img
    src="/imagenesP/logo kunart.png"
    alt="KunArt Logo"
    className="h-12 w-auto scale-[3.8] translate-y-2"
  />
</div>
          <p className="mt-3 text-sm text-white/70"><br></br>
            ¿Por qué no tener algo representativo de panama? puedes adquirlo aqui en KunArt.
          </p>
        </div>

        <div>
  <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-accent">
    Sobre nosotros
  </h4>

  <ul className="space-y-2 text-sm text-white/80">

    <li>
      <a
        href="https://instagram.com/kunart_pty/"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-accent"
      >
        Instagram
      </a>
    </li>

    <li>
      <a
        href="https://wa.me/50767373090"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-accent"
      >
        Whatsapp
      </a>
    </li>

  </ul>
</div>

        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-accent">Contáctanos</h4>
          <ul className="space-y-2 text-sm text-white/80">
            <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> Kunart@gmail.com</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> +507 1234-123</li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Panamá, Panamá</li>
            <li><Link to="/contact" className="text-accent hover:underline">Formulario de contacto →</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-accent">Ayuda</h4>
          <ul className="space-y-2 text-sm text-white/80">
            <li>Envíos y devoluciones</li>
            <li>Política de privacidad</li>
            <li>Términos y condiciones</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/50">
        © {new Date().getFullYear()} KunArt. Todos los derechos reservados.
      </div>
    </footer>
  );
}
