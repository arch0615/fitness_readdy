import { Link, useSearchParams } from "react-router-dom";
import {
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Star,
  AlertTriangle,
} from "lucide-react";
import { useState } from "react";
import SiteHeader from "@/components/feature/SiteHeader";
import SiteFooter from "@/components/feature/SiteFooter";
import { plans, faqItems } from "@/mocks/home";

export default function Membership() {
  const [searchParams] = useSearchParams();
  const noSub = searchParams.get("reason") === "no-sub";
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-AR").format(price);
  };

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      {/* No-sub banner */}
      {noSub && (
        <div className="fixed top-16 md:top-20 left-0 right-0 z-40 bg-brand-amber/15 border-b border-brand-amber/30 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-3 flex items-center justify-center gap-2">
            <AlertTriangle className="w-4 h-4 text-brand-amber shrink-0" />
            <span className="text-sm text-foreground/80 font-medium">
              Necesitas una suscripcion activa para acceder a esa seccion.
            </span>
            <Link
              to="/registro"
              className="text-sm text-brand-coral font-semibold hover:underline whitespace-nowrap"
            >
              Suscribirme
            </Link>
          </div>
        </div>
      )}

      {/* HERO */}
      <section
        className={`relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-ink-hero texture-grain animate-gradient-drift ${
          noSub ? "pt-32" : "pt-20"
        }`}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-plum/40 via-transparent to-brand-plum/60" />

        <div className="relative z-10 container mx-auto px-4 text-center py-20 md:py-28">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-coral/15 border border-brand-coral/20 mb-8">
            <Sparkles className="w-4 h-4 text-brand-coral" />
            <span className="text-[10px] uppercase font-bold tracking-widest text-brand-coral">
              Membresia
            </span>
          </div>

          <h1 className="text-display-tight text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white leading-none mb-2">
            ELEGÍ
          </h1>
          <h1 className="text-display-tight text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-gradient-sunset leading-none mb-2">
            CÓMO QUERÉS
          </h1>
          <h1 className="text-display-tight text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-stroke-white leading-none mb-8">
            ENTRENAR.
          </h1>

          <p className="max-w-xl mx-auto text-base md:text-lg text-white/70">
            Mismo acceso ilimitado en todos los planes. El más largo te ahorra
            más. Cancelás cuando quieras, sin letra chica.
          </p>
        </div>
      </section>

      {/* PRICING CARDS */}
      <section className="py-16 md:py-24 bg-background -mt-8 relative z-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-start">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`relative bg-card border rounded-2xl p-6 md:p-8 transition-all duration-300 ${
                  plan.popular
                    ? "border-brand-coral/40 shadow-xl shadow-brand-plum/5 lg:scale-105 z-10"
                    : "border-border hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-plum/5"
                }`}
              >
                {plan.popular && (
                  <>
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-sunset text-white text-[10px] uppercase font-bold tracking-widest">
                        <Sparkles className="w-3 h-3" />
                        Más elegido
                      </div>
                    </div>
                    <div
                      className="absolute inset-0 rounded-2xl pointer-events-none"
                      style={{
                        background:
                          "linear-gradient(135deg, rgba(230,107,92,0.1) 0%, rgba(224,163,94,0.1) 100%)",
                      }}
                    />
                  </>
                )}

                <div className="relative">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-brand-coral block mb-4">
                    {plan.name}
                  </span>

                  <div className="flex items-baseline gap-1 mb-2">
                    <span className="text-display text-5xl md:text-6xl text-foreground">
                      ${formatPrice(plan.price)}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      /{plan.interval}
                    </span>
                  </div>

                  {plan.monthlyEquivalent && (
                    <p className="text-sm text-muted-foreground mb-6">
                      Equivale a ${formatPrice(plan.monthlyEquivalent)}/mes —{" "}
                      <span className="text-brand-amber font-semibold">
                        ahorrás {plan.savings}%
                      </span>
                    </p>
                  )}

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-foreground/80"
                      >
                        <CheckCircle2 className="w-5 h-5 text-brand-coral mt-0.5 shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={`/registro?plan=${plan.slug}`}
                    className={`block w-full text-center py-4 rounded-xl font-bold uppercase tracking-wider text-sm transition-all whitespace-nowrap ${
                      plan.popular
                        ? "bg-sunset text-white shadow-glow-coral hover:-translate-y-0.5"
                        : "border border-border text-foreground hover:bg-accent"
                    }`}
                  >
                    Elegir {plan.name}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ALL INCLUDED */}
      <section className="py-16 md:py-24 bg-accent/30">
        <div className="container mx-auto px-4">
          <div className="bg-card border border-border rounded-3xl p-8 md:p-12">
            <h2 className="text-display text-2xl sm:text-3xl text-foreground text-center mb-10">
              Todo incluido en cualquier plan
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-5 max-w-2xl mx-auto">
              {[
                "Acceso ilimitado 24/7",
                "Nuevas clases semanales",
                "Filtrado por nivel y duracion",
                "Favoritos y playlists",
                "Multi-dispositivo",
                "Cancelacion flexible",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-coral shrink-0" />
                  <span className="text-sm text-foreground/80">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-16">
            <span className="inline-block text-[10px] uppercase font-bold tracking-widest text-brand-coral mb-3">
              Testimonios
            </span>
            <h2 className="text-display text-3xl sm:text-4xl text-foreground">
              Lo que dicen nuestras miembros
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                name: "Lucia",
                city: "Buenos Aires",
                text: "Nunca pense que podia entrenar desde casa y sentirme tan acompanada. Las clases de Millie son un viaje de ida.",
                initial: "L",
              },
              {
                name: "Camila",
                city: "Cordoba",
                text: "Desde que empece Body by Millie, mi energia cambio por completo. Las clases de movilidad me salvaron la espalda.",
                initial: "C",
              },
              {
                name: "Sofia",
                city: "Rosario",
                text: "La flexibilidad de poder elegir cuando entreno y por cuanto tiempo es invaluable. Vale cada peso.",
                initial: "S",
              },
            ].map((t) => (
              <div
                key={t.name}
                className="bg-card border border-border rounded-2xl p-6 md:p-8 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-plum/5 transition-all duration-300"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className="w-4 h-4 fill-brand-amber text-brand-amber"
                    />
                  ))}
                </div>
                <p className="text-foreground/80 text-sm leading-relaxed mb-6">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-sunset flex items-center justify-center">
                    <span className="text-white font-bold text-sm">
                      {t.initial}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-foreground">
                      {t.name}
                    </p>
                    <p className="text-xs text-muted-foreground">{t.city}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24 bg-accent/30">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-12 md:mb-16">
            <span className="inline-block text-[10px] uppercase font-bold tracking-widest text-brand-coral mb-3">
              Preguntas sobre facturacion
            </span>
            <h2 className="text-display text-3xl sm:text-4xl text-foreground">
              Dudas sobre el pago?
            </h2>
          </div>

          <div className="space-y-3">
            {faqItems.slice(0, 5).map((item, idx) => (
              <div
                key={idx}
                className="bg-card border border-border rounded-2xl overflow-hidden"
              >
                <button
                  className="w-full flex items-center justify-between p-5 md:p-6 text-left"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                >
                  <span className="font-semibold text-foreground text-sm md:text-base pr-4">
                    {item.question}
                  </span>
                  {openFaq === idx ? (
                    <ChevronUp className="w-5 h-5 text-brand-coral shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-muted-foreground shrink-0" />
                  )}
                </button>
                {openFaq === idx && (
                  <div className="px-5 md:px-6 pb-5 md:pb-6">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 md:py-28 bg-plum-hero texture-grain relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-plum/40 via-transparent to-brand-plum/60" />
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h2 className="text-display-tight text-4xl sm:text-5xl md:text-6xl text-white mb-6">
            Empezá cuando estés lista.
          </h2>
          <p className="max-w-lg mx-auto text-base text-white/60 mb-10">
            No hay presion. No hay compromisos. Solo vos y tu camino hacia una
            version mas fuerte de ti.
          </p>
          <Link
            to="/registro"
            className="inline-flex items-center gap-2 bg-sunset text-white px-10 py-5 rounded-xl font-bold uppercase tracking-wider text-sm shadow-glow-coral hover:-translate-y-0.5 transition-all whitespace-nowrap"
          >
            Crear mi cuenta
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}