import { Link } from "react-router-dom";
import {
  XCircle,
  RefreshCw,
  Mail,
  ArrowLeft,
} from "lucide-react";

export default function CheckoutError() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <Link
          to="/"
          className="text-2xl font-bold tracking-tight text-foreground mb-12 whitespace-nowrap"
        >
          Body by <span className="text-gradient-sunset">Millie</span>
        </Link>

        <div className="w-full max-w-md bg-card border border-border rounded-2xl p-8 md:p-10 text-center">
          <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-6">
            <XCircle className="w-8 h-8 text-destructive" />
          </div>

          <h1 className="text-display text-2xl sm:text-3xl text-foreground mb-3">
            Algo salio mal
          </h1>
          <p className="text-sm text-muted-foreground mb-8">
            No pudimos procesar tu pago. No te preocupes, no se te cobro
            nada. Podes intentarlo de nuevo.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              to="/membresia"
              className="flex items-center justify-center gap-2 flex-1 bg-sunset text-white py-3.5 rounded-xl font-bold uppercase tracking-wider text-sm shadow-glow-coral hover:-translate-y-0.5 transition-all whitespace-nowrap"
            >
              <RefreshCw className="w-4 h-4" />
              Reintentar
            </Link>
            <a
              href="mailto:hola@bodybymillie.com"
              className="flex items-center justify-center gap-2 flex-1 py-3.5 rounded-xl text-sm font-medium border border-border text-foreground hover:bg-accent transition-all whitespace-nowrap"
              rel="nofollow"
            >
              <Mail className="w-4 h-4" />
              Contactar
            </a>
          </div>
        </div>

        <Link
          to="/"
          className="mt-8 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}