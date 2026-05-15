import { useState } from "react";
import {
  Filter,
  CheckCircle2,
  Clock,
  XCircle,
  ArrowUpRight,
} from "lucide-react";

const statusOptions = ["Todos", "Pendiente", "Aprobado", "Rechazado", "Reembolsado"];

const payments = [
  { id: "pay-001", member: "Camila Rodriguez", amount: 39000, status: "approved" as const, date: "15 may 2026", subscriptionId: "sub-001" },
  { id: "pay-002", member: "Sofia Martinez", amount: 15000, status: "approved" as const, date: "15 may 2026", subscriptionId: "sub-002" },
  { id: "pay-003", member: "Lucia Perez", amount: 15000, status: "pending" as const, date: "14 may 2026", subscriptionId: "sub-004" },
  { id: "pay-004", member: "Martina Lopez", amount: 39000, status: "rejected" as const, date: "10 abr 2026", subscriptionId: "sub-005" },
  { id: "pay-005", member: "Valentina Gomez", amount: 120000, status: "approved" as const, date: "15 feb 2026", subscriptionId: "sub-003" },
];

export default function AdminPayments() {
  const [status, setStatus] = useState("Todos");

  const filtered = payments.filter((p) => {
    if (status === "Todos") return true;
    const map: Record<string, string> = {
      Pendiente: "pending",
      Aprobado: "approved",
      Rechazado: "rejected",
      Reembolsado: "refunded",
    };
    return p.status === map[status];
  });

  const statusBadge = (st: string) => {
    switch (st) {
      case "approved":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-brand-teal/10 text-brand-teal">
            <CheckCircle2 className="w-3 h-3" />
            Aprobado
          </span>
        );
      case "pending":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-brand-amber/10 text-brand-amber">
            <Clock className="w-3 h-3" />
            Pendiente
          </span>
        );
      case "rejected":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-destructive/10 text-destructive">
            <XCircle className="w-3 h-3" />
            Rechazado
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
            <h1 className="text-display text-2xl md:text-3xl text-foreground">Pagos</h1>
            <p className="text-sm text-muted-foreground mt-1">
              {payments.length} pagos registrados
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
                      Monto
                    </th>
                    <th className="text-left px-4 py-3 font-medium text-muted-foreground text-xs uppercase tracking-wider">
                      Estado
                    </th>
                    <th className="text-left px-4 py-3 font-medium text-muted-foreground text-xs uppercase tracking-wider">
                      Fecha
                    </th>
                    <th className="px-4 py-3 w-12" />
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((p) => (
                    <tr
                      key={p.id}
                      className="border-b border-border last:border-0 hover:bg-accent/30 transition-colors"
                    >
                      <td className="px-4 py-3 font-mono text-xs text-muted-foreground whitespace-nowrap">
                        {p.id}
                      </td>
                      <td className="px-4 py-3 text-foreground whitespace-nowrap">
                        {p.member}
                      </td>
                      <td className="px-4 py-3 font-medium text-foreground whitespace-nowrap">
                        ${p.amount.toLocaleString("es-AR")} ARS
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        {statusBadge(p.status)}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                        {p.date}
                      </td>
                      <td className="px-4 py-3">
                        {p.status === "pending" && (
                          <button className="text-xs text-brand-coral hover:underline flex items-center gap-1 whitespace-nowrap">
                            Aprobar <ArrowUpRight className="w-3 h-3" />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {filtered.length === 0 && (
              <div className="p-8 text-center">
                <p className="text-sm text-muted-foreground">
                  No se encontraron pagos.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}