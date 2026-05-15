import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Crown,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ArrowUpRight,
} from "lucide-react";

const members = [
  { id: "1", name: "Camila Rodriguez", email: "camila@email.com", plan: "Trimestral", status: "active" as const, accessUntil: "15 ago 2026" },
  { id: "2", name: "Sofia Martinez", email: "sofia@email.com", plan: "Mensual", status: "active" as const, accessUntil: "15 jun 2026" },
  { id: "3", name: "Valentina Gomez", email: "valen@email.com", plan: "Anual", status: "active" as const, accessUntil: "15 may 2027" },
  { id: "4", name: "Lucia Perez", email: "lucia@email.com", plan: "Mensual", status: "pending" as const, accessUntil: "—" },
  { id: "5", name: "Martina Lopez", email: "martina@email.com", plan: "Trimestral", status: "cancelled" as const, accessUntil: "15 abr 2026" },
  { id: "6", name: "Julieta Fernandez", email: "juli@email.com", plan: "Mensual", status: "active" as const, accessUntil: "20 jun 2026" },
];

export default function AdminMembers() {
  const [search, setSearch] = useState("");

  const filtered = members.filter((m) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      m.name.toLowerCase().includes(q) || m.email.toLowerCase().includes(q)
    );
  });

  const statusBadge = (status: string) => {
    switch (status) {
      case "active":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-brand-teal/10 text-brand-teal">
            <CheckCircle2 className="w-3 h-3" />
            Activo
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
            Cancelado
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div>
        <div className="p-4 md:p-8 max-w-5xl">
          <div className="mb-6">
            <h1 className="text-display text-2xl md:text-3xl text-foreground">Miembros</h1>
            <p className="text-sm text-muted-foreground mt-1">
              {members.length} miembros registrados
            </p>
          </div>

          {/* Search */}
          <div className="bg-card border border-border rounded-2xl p-4 mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar por nombre o email..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-brand-coral/40 transition-colors"
              />
            </div>
          </div>

          {/* Table */}
          <div className="bg-card border border-border rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-accent/50">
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
                      Acceso hasta
                    </th>
                    <th className="px-4 py-3 w-12" />
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((m) => (
                    <tr
                      key={m.id}
                      className="border-b border-border last:border-0 hover:bg-accent/30 transition-colors"
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-sunset flex items-center justify-center text-white text-xs font-bold">
                            {m.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-medium text-foreground whitespace-nowrap">
                              {m.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {m.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                        <span className="inline-flex items-center gap-1">
                          <Crown className="w-3.5 h-3.5" />
                          {m.plan}
                        </span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        {statusBadge(m.status)}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                        {m.accessUntil}
                      </td>
                      <td className="px-4 py-3">
                        <Link
                          to={`/admin/miembros/${m.id}`}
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
                  No se encontraron miembros.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}