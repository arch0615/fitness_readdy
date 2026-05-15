import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  ArrowLeft,
  Crown,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Plus,
  Ban,
  Mail,
  ArrowUpRight,
} from "lucide-react";

const memberData = {
  id: "1",
  name: "Camila Rodriguez",
  email: "camila@email.com",
  plan: "Trimestral",
  status: "active" as const,
  accessUntil: "15 ago 2026",
  joined: "15 feb 2026",
};

const recentPayments = [
  { id: "pay-001", date: "15 may 2026", amount: 39000, status: "approved" as const },
  { id: "pay-002", date: "15 feb 2026", amount: 39000, status: "approved" as const },
];

export default function AdminMemberDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [showExtend, setShowExtend] = useState(false);
  const [extendDays, setExtendDays] = useState(30);
  const [showSuspend, setShowSuspend] = useState(false);
  const [showManualAccess, setShowManualAccess] = useState(false);
  const [manualPlan, setManualPlan] = useState("mensual");

  return (
    <div className="min-h-screen bg-background">
      <div>
        <div className="p-4 md:p-8 max-w-4xl">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver a miembros
          </button>

          {/* Identity */}
          <div className="bg-card border border-border rounded-2xl p-6 md:p-8 mb-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-full bg-sunset flex items-center justify-center text-white text-xl font-bold">
                {memberData.name.charAt(0)}
              </div>
              <div>
                <h1 className="text-display text-xl md:text-2xl text-foreground">
                  {memberData.name}
                </h1>
                <p className="text-sm text-muted-foreground">{memberData.email}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-brand-teal/10 text-brand-teal">
                <CheckCircle2 className="w-3 h-3" />
                Activa
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-accent text-muted-foreground">
                <Crown className="w-3 h-3" />
                {memberData.plan}
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-accent text-muted-foreground">
                <Clock className="w-3 h-3" />
                Hasta {memberData.accessUntil}
              </span>
            </div>
          </div>

          {/* Actions grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <button
              onClick={() => setShowExtend(true)}
              className="flex items-center gap-3 p-4 rounded-2xl border border-border bg-card hover:bg-accent transition-colors text-left"
            >
              <div className="w-9 h-9 rounded-xl bg-brand-coral/10 flex items-center justify-center">
                <Plus className="w-4 h-4 text-brand-coral" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Extender</p>
                <p className="text-xs text-muted-foreground">Agregar dias</p>
              </div>
            </button>
            <button
              onClick={() => setShowSuspend(true)}
              className="flex items-center gap-3 p-4 rounded-2xl border border-border bg-card hover:bg-accent transition-colors text-left"
            >
              <div className="w-9 h-9 rounded-xl bg-destructive/10 flex items-center justify-center">
                <Ban className="w-4 h-4 text-destructive" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Suspender</p>
                <p className="text-xs text-muted-foreground">Revocar acceso</p>
              </div>
            </button>
            <button className="flex items-center gap-3 p-4 rounded-2xl border border-border bg-card hover:bg-accent transition-colors text-left">
              <div className="w-9 h-9 rounded-xl bg-brand-amber/10 flex items-center justify-center">
                <Mail className="w-4 h-4 text-brand-amber" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">
                  Reset pass
                </p>
                <p className="text-xs text-muted-foreground">Enviar email</p>
              </div>
            </button>
          </div>

          {/* Manual access */}
          <div className="bg-card border border-border rounded-2xl p-6 md:p-8 mb-6">
            <h2 className="text-display text-sm text-foreground mb-5">
              Otorgar acceso manual
            </h2>
            <div className="flex flex-col sm:flex-row gap-3">
              <select
                value={manualPlan}
                onChange={(e) => setManualPlan(e.target.value)}
                className="flex-1 px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-brand-coral/40 transition-colors appearance-none"
              >
                <option value="mensual">Mensual</option>
                <option value="trimestral">Trimestral</option>
                <option value="anual">Anual</option>
              </select>
              <button
                onClick={() => setShowManualAccess(true)}
                className="px-5 py-2.5 rounded-xl bg-sunset text-white text-sm font-bold uppercase tracking-wider hover:-translate-y-0.5 transition-all whitespace-nowrap"
              >
                Activar
              </button>
            </div>
          </div>

          {/* Payments */}
          <div className="bg-card border border-border rounded-2xl p-6 md:p-8">
            <h2 className="text-display text-sm text-foreground mb-5">
              Pagos recientes
            </h2>
            <div className="space-y-3">
              {recentPayments.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between py-3 border-b border-border last:border-0"
                >
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {p.id}
                    </p>
                    <p className="text-xs text-muted-foreground">{p.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-foreground">
                      ${p.amount.toLocaleString("es-AR")} ARS
                    </p>
                    <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold tracking-wide text-brand-teal">
                      <CheckCircle2 className="w-3 h-3" />
                      Aprobado
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <Link
              to="/admin/pagos"
              className="mt-4 inline-flex items-center gap-1 text-xs text-brand-coral hover:underline"
            >
              Ver todos los pagos <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>

          {/* Extend dialog */}
          {showExtend && (
            <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center px-4">
              <div className="bg-card border border-border rounded-2xl p-6 md:p-8 w-full max-w-sm">
                <h2 className="text-display text-sm text-foreground mb-4">
                  Extender suscripcion
                </h2>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Dias a agregar (1-365)
                </label>
                <input
                  type="number"
                  min={1}
                  max={365}
                  value={extendDays}
                  onChange={(e) => setExtendDays(Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-brand-coral/40 transition-colors mb-5"
                />
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowExtend(false)}
                    className="flex-1 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:bg-accent transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={() => setShowExtend(false)}
                    className="flex-1 py-2.5 rounded-xl bg-sunset text-white text-sm font-bold uppercase tracking-wider hover:-translate-y-0.5 transition-all"
                  >
                    Extender
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Suspend dialog */}
          {showSuspend && (
            <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center px-4">
              <div className="bg-card border border-border rounded-2xl p-6 md:p-8 w-full max-w-sm">
                <div className="flex items-start gap-3 mb-4">
                  <AlertTriangle className="w-5 h-5 text-destructive mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Suspender miembro?
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Revoca el acceso inmediatamente. Puede reactivarse despues.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowSuspend(false)}
                    className="flex-1 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:bg-accent transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={() => setShowSuspend(false)}
                    className="flex-1 py-2.5 rounded-xl bg-destructive text-white text-sm font-medium hover:opacity-90 transition-opacity"
                  >
                    Suspender
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Manual access confirm */}
          {showManualAccess && (
            <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center px-4">
              <div className="bg-card border border-border rounded-2xl p-6 md:p-8 w-full max-w-sm">
                <h2 className="text-display text-sm text-foreground mb-2">
                  Confirmar acceso manual
                </h2>
                <p className="text-sm text-muted-foreground mb-5">
                  Se activara el plan <strong className="text-foreground">{manualPlan}</strong> para{" "}
                  <strong className="text-foreground">{memberData.name}</strong>.
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowManualAccess(false)}
                    className="flex-1 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:bg-accent transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={() => setShowManualAccess(false)}
                    className="flex-1 py-2.5 rounded-xl bg-sunset text-white text-sm font-bold uppercase tracking-wider hover:-translate-y-0.5 transition-all"
                  >
                    Confirmar
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}