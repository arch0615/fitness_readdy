import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Plus } from "lucide-react";
import { categories } from "@/mocks/home";

export default function AdminClassNew() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock: redirect to editor for the new class
    navigate(`/admin/clases/1`);
  };

  return (
    <div className="min-h-screen bg-background">
      <div>
        <div className="p-4 md:p-8 max-w-xl">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver
          </button>

          <h1 className="text-display text-2xl md:text-3xl text-foreground mb-2">
            Nueva clase
          </h1>
          <p className="text-sm text-muted-foreground mb-8">
            Empeza con el titulo y la categoria. Despues vas a poder agregar todos los detalles.
          </p>

          <form onSubmit={handleCreate} className="bg-card border border-border rounded-2xl p-6 md:p-8">
            <div className="mb-5">
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Titulo
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ej: Fuerza de piernas para principiantes"
                className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-brand-coral/40 transition-colors"
                required
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Categoria
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-brand-coral/40 transition-colors appearance-none"
                required
              >
                <option value="">Seleccionar categoria</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-sunset text-white text-sm font-bold uppercase tracking-wider hover:-translate-y-0.5 transition-all"
            >
              <Plus className="w-4 h-4" />
              Crear clase
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}