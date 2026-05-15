import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Filter,
  Crown,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ArrowUpRight,
} from "lucide-react";

const statusOptions = ["Todos", "Activa", "Pendiente", "Vencida", "Cancelada", "Expirada"];

const subscriptions = [
  { id: "sub-001", member: "Camila Rodriguez", memberId: "1", plan: "Trimestral", status: "active" as const, periodEnd: "15 ago 2026" },
  { id: "sub-002", member: "Sofia Martinez", memberId: "2", plan: "Mensual", status: "active" as const, periodEnd: "15 jun 2026" },
  { id: "sub-003", member: "Valentina Gomez", memberId: "3", plan: "Anual", status: "active" as const, periodEnd: "15 may 2027" },
  { id: "sub-004", member: "Lucia Perez", memberId: "4", plan: "Mensual", status: "pending" as const, periodEnd: "—" },
  { id: "sub-005", member: "Martina Lopez", memberId: "5", plan: "Trimestral", status: "cancelled" as const, periodEnd: "15 abr 2026" },
  { id: "sub-006", member: "Julieta Fernandez", memberId: "6", plan: "Mensual", status: "active" as const, periodEnd: "20 jun 2026" },
];

export default function AdminSubscriptions() {
  const [status, setStatus] = useState("Todos");

  const filtered = subscriptions.filter((s) => {
    if (status === "Todos") return true;
    const map: Record<string, string> = {
      Activa: "active",
      Pendiente: "pending",
      Vencida: "past_due",
      Cancelada: "cancelled",
      Expirada: "expired",
    };
    return s.status === map[status];
  });

  const statusBadge = (st: string) => {
    switch (st) {
      case "active":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-brand-teal/10 text-brand-teal">
            <CheckCircle2 className="w-3 h-3" />
            Activa
          </span>
        );
      case "pending":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-brand-amber/10 text-brand-amber">
            <Clock className="w-3 h-3" />
            Pendiente
          </span>
        );
      case "cancelled":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-destructive/10 text-destructive">
            <AlertTriangle className="w-3 h-3" />
            Cancelada
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-accent text-muted-foreground">
            {st}
          </span>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div>
        <div className="p-4 md:p-8 max-w-5xl">
          <div className="mb-6">
            <h1 className="text-display text-2xl md:text-3xl text-foreground">
              Suscripciones
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              {subscriptions.length} suscripciones en total
            </p>
          </div>

          {/* Filters */}
          <div className="bg-card border border-border rounded-2xl p-4 mb-6">
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              <Filter className="w-4 h-4 text-muted-foreground shrink-0" />
              {statusOptions.map((s) => (
                <button
                  key={s}
                  onClick={() => setStatus(s)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                    status === s
                      ? "bg-brand-coral text-white"
                      : "bg-accent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Table */}
          <div className="bg-card border border-border rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-accent/50">
                    <th className="text-left px-4 py-3 font-medium text-muted-foreground text-xs uppercase tracking-wider">
                      ID
                    </th>
                    <th className="text-left px-4 py-3 font-medium text-muted-foreground text-xs uppercase tracking-wider">
                      Miembro
                    </th>
                    <th className="text-left px-4 py-3 font-medium text-muted-foreground text-xs uppercase tracking-wider">
                      Plan
                    </th>
                    <th className="text-left px-4 py-3 font-medium text-muted-foreground text-xs uppercase tracking-wider">
                      Estado
                    </th>
                    <th className="text-left px-4 py-3 font-medium text-muted-foreground text-xs uppercase tracking-wider">
                      Periodo hasta
                    </th>
                    <th className="px-4 py-3 w-12" />
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((sub) => (
                    <tr
                      key={sub.id}
                      className="border-b border-border last:border-0 hover:bg-accent/30 transition-colors"
                    >
                      <td className="px-4 py-3 font-mono text-xs text-muted-foreground whitespace-nowrap">
                        {sub.id}
                      </td>
                      <td className="px-4 py-3 text-foreground whitespace-nowrap">
                        {sub.member}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                        <span className="inline-flex items-center gap-1">
                          <Crown className="w-3.5 h-3.5" />
                          {sub.plan}
                        </span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        {statusBadge(sub.status)}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                        {sub.periodEnd}
                      </td>
                      <td className="px-4 py-3">
                        <Link
                          to={`/admin/miembros/${sub.memberId}`}
                          className="text-xs text-brand-coral hover:underline flex items-center gap-1 whitespace-nowrap"
                        >
                          Ver <ArrowUpRight className="w-3 h-3" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {filtered.length === 0 && (
              <div className="p-8 text-center">
                <p className="text-sm text-muted-foreground">
                  No se encontraron suscripciones.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}