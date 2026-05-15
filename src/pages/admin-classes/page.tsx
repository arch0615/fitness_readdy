import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Plus,
  Filter,
  MoreHorizontal,
  Eye,
  Pencil,
  Clock,
  AlertTriangle,
} from "lucide-react";
import { classes } from "@/mocks/home";

const statusOptions = ["Todos", "Publicado", "Borrador", "Procesando", "Archivado"];

export default function AdminClasses() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("Todos");

  const filtered = classes.filter((c) => {
    const matchesSearch =
      !search ||
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.description.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = status === "Todos" || c.status === status.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-background">
      <div>
        <div className="p-4 md:p-8 max-w-6xl">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-display text-2xl md:text-3xl text-foreground">Clases</h1>
              <p className="text-sm text-muted-foreground mt-1">
                {classes.length} clases en total
              </p>
            </div>
            <Link
              to="/admin/clases/nueva"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-coral text-white text-sm font-medium hover:opacity-90 transition-opacity whitespace-nowrap self-start"
            >
              <Plus className="w-4 h-4" />
              Nueva clase
            </Link>
          </div>

          {/* Bunny warning */}
          <div className="bg-brand-amber/10 border border-brand-amber/20 rounded-xl p-4 mb-6 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-brand-amber shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-foreground">
                Bunny Stream no esta configurado
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Las clases se crearan sin video hasta que configures la API key en Configuracion.
              </p>
            </div>
          </div>

          {/* Filters */}
          <div className="bg-card border border-border rounded-2xl p-4 mb-6">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Buscar por titulo o descripcion..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-brand-coral/40 transition-colors"
                />
              </div>
              <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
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
          </div>

          {/* Table */}
          <div className="bg-card border border-border rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-accent/50">
                    <th className="text-left px-4 py-3 font-medium text-muted-foreground text-xs uppercase tracking-wider">
                      Clase
                    </th>
                    <th className="text-left px-4 py-3 font-medium text-muted-foreground text-xs uppercase tracking-wider">
                      Categoria
                    </th>
                    <th className="text-left px-4 py-3 font-medium text-muted-foreground text-xs uppercase tracking-wider">
                      Nivel
                    </th>
                    <th className="text-left px-4 py-3 font-medium text-muted-foreground text-xs uppercase tracking-wider">
                      Duracion
                    </th>
                    <th className="text-left px-4 py-3 font-medium text-muted-foreground text-xs uppercase tracking-wider">
                      Estado
                    </th>
                    <th className="px-4 py-3 w-12" />
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((cls) => (
                    <tr
                      key={cls.id}
                      className="border-b border-border last:border-0 hover:bg-accent/30 transition-colors"
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={cls.thumbnail}
                            alt={cls.title}
                            className="w-12 h-8 rounded-lg object-cover shrink-0"
                          />
                          <span className="font-medium text-foreground whitespace-nowrap">
                            {cls.title}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                        {cls.category}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                            cls.level === "Principiante"
                              ? "bg-brand-teal/10 text-brand-teal"
                              : cls.level === "Intermedio"
                                ? "bg-brand-amber/10 text-brand-amber"
                                : "bg-brand-coral/10 text-brand-coral"
                          }`}
                        >
                          {cls.level}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {cls.duration} min
                        </span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-brand-teal/10 text-brand-teal">
                          Publicado
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <Link
                            to={`/admin/clases/${cls.id}`}
                            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-accent transition-colors"
                            title="Editar"
                          >
                            <Pencil className="w-4 h-4 text-muted-foreground" />
                          </Link>
                          <Link
                            to={`/app/clase/${cls.slug}`}
                            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-accent transition-colors"
                            title="Ver"
                          >
                            <Eye className="w-4 h-4 text-muted-foreground" />
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {filtered.length === 0 && (
              <div className="p-8 text-center">
                <p className="text-sm text-muted-foreground">
                  No se encontraron clases con esos filtros.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}