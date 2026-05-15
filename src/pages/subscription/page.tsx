import { useState } from "react";
import {
  CreditCard,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

const billingHistory = [
  {
    id: "inv-001",
    date: "15 may 2026",
    amount: 15000,
    status: "paid" as const,
  },
  {
    id: "inv-002",
    date: "15 abr 2026",
    amount: 15000,
    status: "paid" as const,
  },
  {
    id: "inv-003",
    date: "15 mar 2026",
    amount: 15000,
    status: "paid" as const,
  },
];

export default function Subscription() {
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("es-AR").format(price);

  return (
    <div className="min-h-screen bg-background">
      <main className="pt-20 md:pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-2xl">
          <h1 className="text-display text-3xl sm:text-4xl text-foreground mb-8">
            Mi suscripcion
          </h1>

          {/* Current plan */}
          <div className="bg-card border border-border rounded-2xl p-6 md:p-8 mb-8">
            <div className="flex items-center justify-between mb-4">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-coral/10 border border-brand-coral/20 text-[10px] uppercase font-bold tracking-widest text-brand-coral">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Activa
              </span>
              <span className="text-xs text-muted-foreground">
                Renueva el 15 jun 2026
              </span>
            </div>

            <h2 className="text-display text-2xl text-foreground mb-1">
              Plan Mensual
            </h2>
            <p className="text-sm text-muted-foreground mb-6">
              ${formatPrice(15000)} / mes
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {[
                "Acceso ilimitado 24/7",
                "Nuevas clases semanales",
                "Favoritos y playlists",
                "Multi-dispositivo",
              ].map((f) => (
                <div
                  key={f}
                  className="flex items-center gap-2 text-sm text-foreground/80"
                >
                  <CheckCircle2 className="w-4 h-4 text-brand-coral shrink-0" />
                  {f}
                </div>
              ))}
            </div>

            {!showCancelConfirm ? (
              <button
                onClick={() => setShowCancelConfirm(true)}
                className="px-5 py-2.5 rounded-xl border border-destructive/30 text-destructive text-sm font-medium hover:bg-destructive/5 transition-colors"
              >
                Cancelar suscripcion
              </button>
            ) : (
              <div className="bg-destructive/5 border border-destructive/20 rounded-xl p-4">
                <div className="flex items-start gap-3 mb-4">
                  <AlertTriangle className="w-5 h-5 text-destructive mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Estas segura?
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Perderas el acceso al final del periodo pagado. Podes
                      reactivar cuando quieras.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowCancelConfirm(false)}
                    className="px-4 py-2 rounded-xl text-sm font-medium text-muted-foreground hover:bg-accent transition-colors"
                  >
                    No, mantener
                  </button>
                  <button className="px-4 py-2 rounded-xl bg-destructive text-white text-sm font-medium hover:opacity-90 transition-opacity">
                    Si, cancelar
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Billing history */}
          <div className="bg-card border border-border rounded-2xl p-6 md:p-8">
            <h2 className="text-display text-lg text-foreground mb-5">
              Historial de pagos
            </h2>
            <div className="space-y-3">
              {billingHistory.map((inv) => (
                <div
                  key={inv.id}
                  className="flex items-center justify-between py-3 border-b border-border last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-accent flex items-center justify-center">
                      <CreditCard className="w-4 h-4 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {inv.id}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {inv.date}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-foreground">
                      ${formatPrice(inv.amount)}
                    </p>
                    <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold tracking-wide text-brand-teal">
                      <CheckCircle2 className="w-3 h-3" />
                      Pagado
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}