import { useSearchParams, Link } from "react-router-dom";
import {
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export default function CheckoutSuccess() {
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
          <div className="w-16 h-16 rounded-full bg-brand-coral/10 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-8 h-8 text-brand-coral" />
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-coral/10 border border-brand-coral/20 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-brand-coral" />
            <span className="text-[10px] uppercase font-bold tracking-widest text-brand-coral">
              Exitoso
            </span>
          </div>

          <h1 className="text-display text-2xl sm:text-3xl text-foreground mb-3">
            Bienvenida!
          </h1>
          <p className="text-sm text-muted-foreground mb-8">
            Tu suscripcion esta activa. Ya podes empezar a entrenar con
            todas las clases.
          </p>

          <Link
            to="/app"
            className="inline-flex items-center gap-2 bg-sunset text-white px-8 py-3.5 rounded-xl font-bold uppercase tracking-wider text-sm shadow-glow-coral hover:-translate-y-0.5 transition-all whitespace-nowrap"
          >
            Ir al dashboard
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}