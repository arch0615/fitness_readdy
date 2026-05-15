import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Play,
  Clock,
  Heart,
  BookmarkPlus,
  ChevronLeft,
} from "lucide-react";
import { classes } from "@/mocks/home";

export default function ClassDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [isFavorite, setIsFavorite] = useState(false);
  const [inPlaylist, setInPlaylist] = useState(false);

  const cls = classes.find((c) => c.slug === slug) || classes[0];
  const related = classes
    .filter((c) => c.category === cls.category && c.id !== cls.id)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-background">

      <main className="pt-20 md:pt-24 pb-16">
        <div className="container mx-auto px-4">
          <Link
            to="/app/clases"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ChevronLeft className="w-4 h-4" />
            Volver a clases
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main content */}
            <div className="lg:col-span-2">
              {/* Video player placeholder */}
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-black mb-6 group">
                <img
                  src={cls.thumbnail}
                  alt={cls.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/30 transition-colors">
                  <button className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center hover:scale-110 transition-transform">
                    <Play className="w-8 h-8 text-white fill-white" />
                  </button>
                </div>
                <div className="absolute bottom-4 left-4 flex items-center gap-2">
                  <span className="px-2.5 py-1 text-[10px] uppercase font-bold tracking-wide rounded-full bg-black/60 text-white backdrop-blur-sm">
                    {cls.level}
                  </span>
                  <span className="px-2.5 py-1 text-[10px] uppercase font-bold tracking-wide rounded-full bg-black/60 text-white backdrop-blur-sm flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {cls.duration} min
                  </span>
                </div>
              </div>

              {/* Title & actions */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                <div>
                  <span className="inline-block text-[10px] uppercase font-bold tracking-widest text-brand-coral mb-2">
                    {cls.category}
                  </span>
                  <h1 className="text-display text-2xl sm:text-3xl text-foreground mb-2">
                    {cls.title}
                  </h1>
                  <p className="text-sm text-muted-foreground">
                    {cls.description}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => setIsFavorite(!isFavorite)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      isFavorite
                        ? "bg-brand-coral text-white"
                        : "bg-card border border-border text-foreground hover:border-brand-coral/30"
                    }`}
                  >
                    <Heart
                      className={`w-4 h-4 ${isFavorite ? "fill-white" : ""}`}
                    />
                    Favorito
                  </button>
                  <button
                    onClick={() => setInPlaylist(!inPlaylist)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      inPlaylist
                        ? "bg-brand-amber text-white"
                        : "bg-card border border-border text-foreground hover:border-brand-amber/30"
                    }`}
                  >
                    <BookmarkPlus className="w-4 h-4" />
                    {inPlaylist ? "En lista" : "Agregar"}
                  </button>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-card border border-border rounded-2xl p-5">
                <h3 className="text-display text-sm text-foreground mb-4">
                  Clases relacionadas
                </h3>
                <div className="space-y-4">
                  {related.map((rc) => (
                    <Link
                      key={rc.id}
                      to={`/app/clase/${rc.slug}`}
                      className="flex gap-3 group"
                    >
                      <div className="w-24 h-16 rounded-xl overflow-hidden shrink-0">
                        <img
                          src={rc.thumbnail}
                          alt={rc.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground group-hover:text-brand-coral transition-colors line-clamp-2">
                          {rc.title}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {rc.duration} min
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}