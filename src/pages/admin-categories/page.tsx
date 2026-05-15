import { useState } from "react";
import {
  Plus,
  Trash2,
  GripVertical,
  AlertTriangle,
} from "lucide-react";
import { categories } from "@/mocks/home";

export default function AdminCategories() {
  const [items, setItems] = useState(
    categories.map((c) => ({ ...c, isEditing: false }))
  );
  const [newName, setNewName] = useState("");
  const [newSlug, setNewSlug] = useState("");
  const [showNewForm, setShowNewForm] = useState(false);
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
        description: "",
        color: "#E66B5C",
        isEditing: false,
      },
    ]);
    setNewName("");
    setNewSlug("");
    setShowNewForm(false);
  };

  const handleDelete = (id: string) => {
    setItems(items.filter((i) => i.id !== id));
    setDeleteId(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <div>
        <div className="p-4 md:p-8 max-w-3xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-display text-2xl md:text-3xl text-foreground">
                Categorias
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                {items.length} categorias
              </p>
            </div>
            <button
              onClick={() => setShowNewForm(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-coral text-white text-sm font-medium hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              Nueva categoria
            </button>
          </div>

          {/* New category inline form */}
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
                    placeholder="Ej: Pilates"
                    autoFocus
                    required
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
                    placeholder="pilates"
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

          {/* Category list */}
          <div className="bg-card border border-border rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-accent/50">
                    <th className="text-left px-4 py-3 font-medium text-muted-foreground text-xs uppercase tracking-wider w-10" />
                    <th className="text-left px-4 py-3 font-medium text-muted-foreground text-xs uppercase tracking-wider">
                      Nombre
                    </th>
                    <th className="text-left px-4 py-3 font-medium text-muted-foreground text-xs uppercase tracking-wider">
                      Slug
                    </th>
                    <th className="text-left px-4 py-3 font-medium text-muted-foreground text-xs uppercase tracking-wider">
                      Clases
                    </th>
                    <th className="px-4 py-3 w-12" />
                  </tr>
                </thead>
                <tbody>
                  {items.map((cat) => (
                    <tr
                      key={cat.id}
                      className="border-b border-border last:border-0 hover:bg-accent/30 transition-colors"
                    >
                      <td className="px-4 py-3">
                        <GripVertical className="w-4 h-4 text-muted-foreground cursor-grab" />
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: cat.color }}
                          />
                          <span className="font-medium text-foreground">
                            {cat.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {cat.slug}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {/* Mock count based on classes data */}
                        {Math.floor(Math.random() * 10) + 2}
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => setDeleteId(cat.id)}
                          className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-destructive/10 transition-colors"
                          title="Eliminar"
                        >
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Delete confirm dialog */}
          {deleteId && (
            <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center px-4">
              <div className="bg-card border border-border rounded-2xl p-6 md:p-8 w-full max-w-sm">
                <div className="flex items-start gap-3 mb-4">
                  <AlertTriangle className="w-5 h-5 text-destructive mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Eliminar categoria?
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Si hay clases asignadas, no se podra eliminar.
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