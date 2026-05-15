import { useSearchParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  CreditCard,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { plans } from "@/mocks/home";

export default function Checkout() {
  const [searchParams] = useSearchParams();
  const planSlug = searchParams.get("plan") || "mensual";
  const plan = plans.find((p) => p.slug === planSlug) || plans[0];

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("es-AR").format(price);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <Link
          to="/"
          className="text-2xl font-bold tracking-tight text-foreground mb-12 whitespace-nowrap"
        >
          Body by <span className="text-gradient-sunset">Millie</span>
        </Link>

        <div className="w-full max-w-md bg-card border border-border rounded-2xl p-8 md:p-10">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-coral/10 border border-brand-coral/20 mb-4">
              <Sparkles className="w-3.5 h-3.5 text-brand-coral" />
              <span className="text-[10px] uppercase font-bold tracking-widest text-brand-coral">
                Checkout
              </span>
            </div>
            <h1 className="text-display text-2xl sm:text-3xl text-foreground mb-2">
              Confirma tu suscripcion
            </h1>
            <p className="text-sm text-muted-foreground">
              Revisa tu plan antes de continuar
            </p>
          </div>

          <div className="bg-accent/50 border border-border rounded-xl p-5 mb-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-foreground">
                {plan.name}
              </span>
              <span className="text-sm text-muted-foreground">
                /{plan.interval}
              </span>
            </div>
            <div className="text-display text-3xl text-foreground mb-3">
              ${formatPrice(plan.price)}
            </div>
            <ul className="space-y-2">
              {plan.features.map((f) => (
                <li
                  key={f}
                  className="flex items-center gap-2 text-xs text-muted-foreground"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-coral" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <Link
              to={`/checkout/manual?sub=${plan.slug}`}
              className="flex items-center justify-center gap-2 w-full bg-sunset text-white py-3.5 rounded-xl font-bold uppercase tracking-wider text-sm shadow-glow-coral hover:-translate-y-0.5 transition-all whitespace-nowrap"
            >
              <CreditCard className="w-4 h-4" />
              Suscribirme ahora
            </Link>
            <Link
              to="/membresia"
              className="flex items-center justify-center w-full py-3 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent transition-all whitespace-nowrap"
            >
              Cambiar plan
            </Link>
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