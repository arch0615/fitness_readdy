import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ListVideo,
  Clock,
  Plus,
  Play,
} from "lucide-react";
import { playlists } from "@/mocks/home";

export default function PlaylistsPage() {
  const [showNewDialog, setShowNewDialog] = useState(false);
  const [newName, setNewName] = useState("");

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    setShowNewDialog(false);
    setNewName("");
  };

  return (
    <div className="min-h-screen bg-background">

      <main className="pt-20 md:pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-display text-3xl sm:text-4xl text-foreground mb-2">
                Mis listas
              </h1>
              <p className="text-sm text-muted-foreground">
                Organiza tus clases en colecciones.
              </p>
            </div>
            <button
              onClick={() => setShowNewDialog(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-coral text-white text-sm font-medium hover:opacity-90 transition-opacity whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              Nueva lista
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            {playlists.map((pl) => (
              <Link
                key={pl.id}
                to={`/app/listas/${pl.id}`}
                className="group relative rounded-2xl overflow-hidden bg-black border border-white/5 hover:border-white/15 transition-all duration-300"
              >
                <div className="aspect-[16/9] relative">
                  <img
                    src={pl.cover}
                    alt={pl.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center">
                      <Play className="w-6 h-6 text-white fill-white" />
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <div
                      className="w-1 h-6 rounded-full absolute left-0 top-5"
                      style={{ backgroundColor: pl.color }}
                    />
                    <div className="pl-4">
                      <h3 className="font-bold text-lg text-white mb-1">
                        {pl.title}
                      </h3>
                      <p className="text-sm text-white/60 mb-2">
                        {pl.tagline}
                      </p>
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center gap-1.5 text-xs text-white/50 bg-white/10 px-2.5 py-1 rounded-full">
                          <ListVideo className="w-3.5 h-3.5" />
                          {pl.classCount} clases
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs text-white/50 bg-white/10 px-2.5 py-1 rounded-full">
                          <Clock className="w-3.5 h-3.5" />
                          {pl.totalMinutes} min
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>

      {/* New playlist dialog */}
      {showNewDialog && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center px-4">
          <div className="bg-card border border-border rounded-2xl p-6 md:p-8 w-full max-w-md">
            <h2 className="text-display text-xl text-foreground mb-4">
              Nueva lista
            </h2>
            <form onSubmit={handleCreate}>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Nombre
              </label>
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-brand-coral/40 transition-colors mb-5"
                placeholder="Ej: Fuerza de lunes"
                autoFocus
              />
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowNewDialog(false)}
                  className="flex-1 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:bg-accent transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-sunset text-white text-sm font-bold uppercase tracking-wider hover:-translate-y-0.5 transition-all"
                >
                  Crear
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}