import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  ArrowLeft,
  Save,
  Play,
  Upload,
  CheckCircle2,
  Eye,
} from "lucide-react";
import { categories, classes } from "@/mocks/home";

export default function AdminClassEdit() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const cls = classes.find((c) => c.id === id) || classes[0];

  const [title, setTitle] = useState(cls.title);
  const [description, setDescription] = useState(cls.description);
  const [category, setCategory] = useState(cls.categorySlug);
  const [level, setLevel] = useState(cls.level);
  const [duration, setDuration] = useState(cls.duration);
  const [equipment, setEquipment] = useState("");
  const [status, setStatus] = useState("published");

  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <div>
        <div className="p-4 md:p-8 max-w-5xl">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver a clases
          </button>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h1 className="text-display text-2xl md:text-3xl text-foreground">
                Editar clase
              </h1>
              <p className="text-sm text-muted-foreground mt-1">{cls.title}</p>
            </div>
            <div className="flex gap-2">
              <Link
                to={`/app/clase/${cls.slug}`}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-card text-sm font-medium hover:bg-accent transition-colors whitespace-nowrap"
              >
                <Eye className="w-4 h-4" />
                Previsualizar
              </Link>
              <button
                onClick={handleSave}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-coral text-white text-sm font-medium hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                <Save className="w-4 h-4" />
                Guardar
              </button>
            </div>
          </div>

          {saved && (
            <div className="bg-brand-teal/10 border border-brand-teal/20 rounded-xl p-4 mb-6 flex items-center gap-2 text-brand-teal text-sm font-medium">
              <CheckCircle2 className="w-4 h-4" />
              Cambios guardados
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: metadata form */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-card border border-border rounded-2xl p-6 md:p-8">
                <h2 className="text-display text-sm text-foreground mb-5">
                  Informacion de la clase
                </h2>
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">
                      Titulo
                    </label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-brand-coral/40 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">
                      Descripcion
                    </label>
                    <textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-brand-coral/40 transition-colors resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">
                        Categoria
                      </label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-brand-coral/40 transition-colors appearance-none"
                      >
                        {categories.map((cat) => (
                          <option key={cat.id} value={cat.slug}>
                            {cat.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">
                        Nivel
                      </label>
                      <select
                        value={level}
                        onChange={(e) => setLevel(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-brand-coral/40 transition-colors appearance-none"
                      >
                        <option>Principiante</option>
                        <option>Intermedio</option>
                        <option>Avanzado</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">
                        Duracion (minutos)
                      </label>
                      <input
                        type="number"
                        value={duration}
                        onChange={(e) => setDuration(Number(e.target.value))}
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-brand-coral/40 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">
                        Equipamiento
                      </label>
                      <input
                        type="text"
                        value={equipment}
                        onChange={(e) => setEquipment(e.target.value)}
                        placeholder="Ej: colchoneta, banda elastica"
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-brand-coral/40 transition-colors"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: video + publish */}
            <div className="space-y-6">
              <div className="bg-card border border-border rounded-2xl p-6">
                <h2 className="text-display text-sm text-foreground mb-5">
                  Video
                </h2>
                <div className="aspect-video rounded-xl bg-accent flex flex-col items-center justify-center gap-3 mb-4">
                  <Play className="w-10 h-10 text-muted-foreground" />
                  <p className="text-xs text-muted-foreground">
                    Video pendiente
                  </p>
                </div>
                <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-accent text-sm font-medium hover:bg-accent/70 transition-colors">
                  <Upload className="w-4 h-4" />
                  Subir video
                </button>
              </div>

              <div className="bg-card border border-border rounded-2xl p-6">
                <h2 className="text-display text-sm text-foreground mb-5">
                  Publicacion
                </h2>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-3 rounded-xl border border-border hover:bg-accent/50 cursor-pointer transition-colors">
                    <input
                      type="radio"
                      name="status"
                      value="published"
                      checked={status === "published"}
                      onChange={() => setStatus("published")}
                      className="w-4 h-4 accent-brand-coral"
                    />
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        Publicado
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Visible para todos los miembros
                      </p>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-3 rounded-xl border border-border hover:bg-accent/50 cursor-pointer transition-colors">
                    <input
                      type="radio"
                      name="status"
                      value="draft"
                      checked={status === "draft"}
                      onChange={() => setStatus("draft")}
                      className="w-4 h-4 accent-brand-coral"
                    />
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        Borrador
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Solo visible para admins
                      </p>
                    </div>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}