import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ChevronLeft,
  Play,
  ArrowUp,
  ArrowDown,
  Trash2,
  MoreVertical,
  Clock,
  ListVideo,
} from "lucide-react";
import { playlists, classes } from "@/mocks/home";

export default function PlaylistDetail() {
  const { id } = useParams<{ id: string }>();
  const [showMenu, setShowMenu] = useState(false);
  const [playlistItems, setPlaylistItems] = useState(() => {
    const pl = playlists.find((p) => p.id === id);
    if (!pl) return [];
    return classes.slice(0, pl.classCount).map((c, i) => ({ ...c, order: i }));
  });

  const playlist = playlists.find((p) => p.id === id) || playlists[0];

  const moveUp = (index: number) => {
    if (index === 0) return;
    setPlaylistItems((prev) => {
      const next = [...prev];
      [next[index - 1], next[index]] = [next[index], next[index - 1]];
      return next;
    });
  };

  const moveDown = (index: number) => {
    if (index === playlistItems.length - 1) return;
    setPlaylistItems((prev) => {
      const next = [...prev];
      [next[index], next[index + 1]] = [next[index + 1], next[index]];
      return next;
    });
  };

  const remove = (index: number) => {
    setPlaylistItems((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-background">

      <main className="pt-20 md:pt-24 pb-16">
        <div className="container mx-auto px-4">
          <Link
            to="/app/listas"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ChevronLeft className="w-4 h-4" />
            Mis listas
          </Link>

          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
            <div>
              <span className="inline-block text-[10px] uppercase font-bold tracking-widest text-brand-coral mb-2">
                Lista
              </span>
              <h1 className="text-display text-3xl sm:text-4xl text-foreground mb-2">
                {playlist.title}
              </h1>
              <p className="text-sm text-muted-foreground">
                {playlist.tagline}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sunset text-white text-sm font-bold uppercase tracking-wider shadow-glow-coral hover:-translate-y-0.5 transition-all whitespace-nowrap">
                <Play className="w-4 h-4" />
                Reproducir todo
              </button>
              <div className="relative">
                <button
                  onClick={() => setShowMenu(!showMenu)}
                  className="w-10 h-10 rounded-xl border border-border flex items-center justify-center hover:bg-accent transition-colors"
                >
                  <MoreVertical className="w-4 h-4 text-foreground" />
                </button>
                {showMenu && (
                  <div className="absolute right-0 top-full mt-2 w-48 bg-card border border-border rounded-2xl shadow-xl py-2 z-10">
                    <button className="w-full text-left px-4 py-2.5 text-sm text-foreground hover:bg-accent transition-colors">
                      Renombrar
                    </button>
                    <button className="w-full text-left px-4 py-2.5 text-sm text-destructive hover:bg-destructive/5 transition-colors">
                      Eliminar lista
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-4 mb-8">
            <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground bg-card border border-border px-3 py-1.5 rounded-full">
              <ListVideo className="w-3.5 h-3.5" />
              {playlistItems.length} clases
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground bg-card border border-border px-3 py-1.5 rounded-full">
              <Clock className="w-3.5 h-3.5" />
              {playlist.totalMinutes} min
            </span>
          </div>

          {/* Items */}
          <div className="space-y-3">
            {playlistItems.map((item, idx) => (
              <div
                key={item.id}
                className="flex items-center gap-4 bg-card border border-border rounded-2xl p-3 md:p-4 hover:border-brand-coral/20 transition-colors"
              >
                <span className="text-sm font-bold text-muted-foreground w-6 text-center">
                  {idx + 1}
                </span>
                <div className="w-32 md:w-40 aspect-video rounded-xl overflow-hidden shrink-0">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <Link
                    to={`/app/clase/${item.slug}`}
                    className="text-sm font-medium text-foreground hover:text-brand-coral transition-colors line-clamp-1"
                  >
                    {item.title}
                  </Link>
                  <p className="text-xs text-muted-foreground mt-1">
                    {item.category} · {item.duration} min · {item.level}
                  </p>
                </div>
                <div className="hidden sm:flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => moveUp(idx)}
                    disabled={idx === 0}
                    className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-accent disabled:opacity-30 transition-colors"
                  >
                    <ArrowUp className="w-4 h-4 text-foreground" />
                  </button>
                  <button
                    onClick={() => moveDown(idx)}
                    disabled={idx === playlistItems.length - 1}
                    className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-accent disabled:opacity-30 transition-colors"
                  >
                    <ArrowDown className="w-4 h-4 text-foreground" />
                  </button>
                  <button
                    onClick={() => remove(idx)}
                    className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-destructive/10 text-destructive transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {playlistItems.length === 0 && (
            <div className="text-center py-16">
              <p className="text-sm text-muted-foreground">
                Esta lista esta vacia.
              </p>
              <Link
                to="/app/clases"
                className="inline-block mt-4 text-sm text-brand-coral hover:underline"
              >
                Agregar clases
              </Link>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}