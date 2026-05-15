import { Link } from "react-router-dom";
import { Mail } from "lucide-react";

export default function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-plum text-white/80">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div>
            <Link
              to="/"
              className="text-xl md:text-2xl font-bold tracking-tight text-white whitespace-nowrap"
            >
              Body by{" "}
              <span className="text-gradient-sunset">Millie</span>
            </Link>
            <p className="mt-2 text-sm text-white/50 max-w-xs">
              Tu plataforma de fitness on-demand. Entrena cuando quieras, donde quieras.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-3">
            <Link
              to="/terminos"
              className="text-sm text-white/60 hover:text-brand-coral transition-colors whitespace-nowrap"
            >
              Terminos
            </Link>
            <Link
              to="/privacidad"
              className="text-sm text-white/60 hover:text-brand-coral transition-colors whitespace-nowrap"
            >
              Privacidad
            </Link>
            <Link
              to="/cookies"
              className="text-sm text-white/60 hover:text-brand-coral transition-colors whitespace-nowrap"
            >
              Cookies
            </Link>
            <a
              href="mailto:hola@bodybymillie.com"
              className="text-sm text-white/60 hover:text-brand-coral transition-colors flex items-center gap-1.5 whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5" />
              Contacto
            </a>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            {currentYear} Body by Millie. Todos los derechos reservados.
          </p>
          <p className="text-xs text-white/40">
            Hecho con amor en Argentina
          </p>
        </div>
      </div>
    </footer>
  );
}