import { useSearchParams, Link } from "react-router-dom";
import {
  Clock,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

export default function CheckoutManual() {
  const [searchParams] = useSearchParams();
  const subId = searchParams.get("sub") || "";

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
          <div className="w-16 h-16 rounded-full bg-brand-amber/10 flex items-center justify-center mx-auto mb-6">
            <Clock className="w-8 h-8 text-brand-amber" />
          </div>

          <h1 className="text-display text-2xl sm:text-3xl text-foreground mb-3">
            Suscripcion pendiente
          </h1>
          <p className="text-sm text-muted-foreground mb-6">
            Tu solicitud fue recibida. Un administrador la activara
            manualmente en las proximas 24 horas.
          </p>

          <div className="bg-accent/50 border border-border rounded-xl p-4 mb-8 text-left">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-brand-coral mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-medium text-foreground">
                  Plan seleccionado
                </p>
                <p className="text-xs text-muted-foreground mt-1 capitalize">
                  {subId || "No especificado"}
                </p>
              </div>
            </div>
          </div>

          <Link
            to="/app"
            className="inline-flex items-center gap-2 bg-sunset text-white px-8 py-3.5 rounded-xl font-bold uppercase tracking-wider text-sm shadow-glow-coral hover:-translate-y-0.5 transition-all whitespace-nowrap"
          >
            Ir al dashboard
            <ArrowRight className="w-4 h-4" />
          </Link>

          <p className="mt-6 text-xs text-muted-foreground">
            Te enviaremos un email cuando tu cuenta este activa.
          </p>
        </div>
      </div>
    </div>
  );
}