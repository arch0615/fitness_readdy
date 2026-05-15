import { useState } from "react";
import {
  Plus,
  Save,
  Trash2,
  CheckCircle2,
  XCircle,
  AlertTriangle,
} from "lucide-react";
import { plans } from "@/mocks/home";

export default function AdminPlans() {
  const [items, setItems] = useState(
    plans.map((p) => ({ ...p, isEditing: false }))
  );
  const [showNewForm, setShowNewForm] = useState(false);
  const [newName, setNewName] = useState("");
  const [newSlug, setNewSlug] = useState("");
  const [newInterval, setNewInterval] = useState("mes");
  const [newPrice, setNewPrice] = useState(15000);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const id = String(Date.now());
    setItems([
      ...items,
      {
        id,
        name: newName,
        slug: newSlug || newName.toLowerCase().replace(/\s+/g, "-"),
        interval: newInterval,
        price: newPrice,
        currency: "ARS",
        features: ["Acceso ilimitado a todas las clases"],
        isEditing: false,
        popular: false,
      } as any,
    ]);
    setNewName("");
    setNewSlug("");
    setNewInterval("mes");
    setNewPrice(15000);
    setShowNewForm(false);
  };

  const toggleActive = (id: string) => {
    setItems(
      items.map((i) =>
        i.id === id ? { ...i, isEditing: !i.isEditing } : i
      )
    );
  };

  const handleDelete = (id: string) => {
    setItems(items.filter((i) => i.id !== id));
    setDeleteId(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <div>
        <div className="p-4 md:p-8 max-w-4xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-display text-2xl md:text-3xl text-foreground">
                Planes
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                {items.length} planes configurados
              </p>
            </div>
            <button
              onClick={() => setShowNewForm(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-coral text-white text-sm font-medium hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              Nuevo plan
            </button>
          </div>

          {/* New plan inline form */}
          {showNewForm && (
            <form
              onSubmit={handleCreate}
              className="bg-card border border-border rounded-2xl p-5 mb-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    Nombre
                  </label>
                  <input
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-brand-coral/40 transition-colors"
                    placeholder="Ej: Semanal"
                    required
                    autoFocus
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    Slug
                  </label>
                  <input
                    type="text"
                    value={newSlug}
                    onChange={(e) => setNewSlug(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-brand-coral/40 transition-colors"
                    placeholder="semanal"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    Intervalo
                  </label>
                  <select
                    value={newInterval}
                    onChange={(e) => setNewInterval(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-brand-coral/40 transition-colors appearance-none"
                  >
                    <option value="mes">Mensual</option>
                    <option value="trimestre">Trimestral</option>
                    <option value="ano">Anual</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    Precio (ARS)
                  </label>
                  <input
                    type="number"
                    value={newPrice}
                    onChange={(e) => setNewPrice(Number(e.target.value))}
                    className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-brand-coral/40 transition-colors"
                  />
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowNewForm(false)}
                  className="px-4 py-2 rounded-xl text-sm font-medium text-muted-foreground hover:bg-accent transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-sunset text-white text-sm font-bold uppercase tracking-wider hover:-translate-y-0.5 transition-all"
                >
                  Crear
                </button>
              </div>
            </form>
          )}

          {/* Plans list */}
          <div className="space-y-4">
            {items.map((plan) => (
              <div
                key={plan.id}
                className="bg-card border border-border rounded-2xl overflow-hidden"
              >
                {/* Header */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-border">
                  <div className="flex items-center gap-3">
                    <h3 className="font-bold text-foreground">{plan.name}</h3>
                    {plan.popular && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider bg-brand-coral/10 text-brand-coral">
                        Mas elegido
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleActive(plan.id)}
                      className="text-xs text-brand-coral hover:underline"
                    >
                      {plan.isEditing ? "Cerrar" : "Editar"}
                    </button>
                    <button
                      onClick={() => setDeleteId(plan.id)}
                      className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-destructive/10 transition-colors"
                    >
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </button>
                  </div>
                </div>

                {/* Body */}
                {plan.isEditing ? (
                  <div className="p-5 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                          Nombre
                        </label>
                        <input
                          type="text"
                          defaultValue={plan.name}
                          className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-brand-coral/40 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                          Precio (ARS)
                        </label>
                        <input
                          type="number"
                          defaultValue={plan.price}
                          className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-brand-coral/40 transition-colors"
                        />
                      </div>
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-coral text-white text-sm font-medium hover:opacity-90 transition-opacity">
                      <Save className="w-4 h-4" />
                      Guardar cambios
                    </button>
                  </div>
                ) : (
                  <div className="p-5">
                    <div className="flex items-baseline gap-1 mb-3">
                      <span className="text-2xl font-bold text-foreground">
                        ${plan.price.toLocaleString("es-AR")}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        / {plan.interval}
                      </span>
                    </div>
                    <ul className="space-y-1.5">
                      {plan.features.map((f) => (
                        <li
                          key={f}
                          className="flex items-center gap-2 text-sm text-foreground/80"
                        >
                          <CheckCircle2 className="w-4 h-4 text-brand-coral shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Delete confirm */}
          {deleteId && (
            <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center px-4">
              <div className="bg-card border border-border rounded-2xl p-6 md:p-8 w-full max-w-sm">
                <div className="flex items-start gap-3 mb-4">
                  <AlertTriangle className="w-5 h-5 text-destructive mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Eliminar plan?
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Las suscripciones existentes no se veran afectadas.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => setDeleteId(null)}
                    className="flex-1 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:bg-accent transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={() => handleDelete(deleteId)}
                    className="flex-1 py-2.5 rounded-xl bg-destructive text-white text-sm font-medium hover:opacity-90 transition-opacity"
                  >
                    Eliminar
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