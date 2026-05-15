import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Search, SlidersHorizontal, X } from "lucide-react";
import ClassCard from "@/components/ClassCard";
import { classes, categories } from "@/mocks/home";

const levels = ["Todos", "Principiante", "Intermedio", "Avanzado"];
const durations = ["Todos", "10-20 min", "20-30 min", "30+ min"];

export default function ClassesPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [activeLevel, setActiveLevel] = useState("Todos");
  const [activeDuration, setActiveDuration] = useState("Todos");
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const filtered = useMemo(() => {
    return classes.filter((cls) => {
      const matchesSearch =
        search.trim() === "" ||
        cls.title.toLowerCase().includes(search.toLowerCase()) ||
        cls.category.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        activeCategory === "Todos" || cls.category === activeCategory;

      const matchesLevel =
        activeLevel === "Todos" || cls.level === activeLevel;

      const matchesDuration =
        activeDuration === "Todos" ||
        (activeDuration === "10-20 min" && cls.duration >= 10 && cls.duration <= 20) ||
        (activeDuration === "20-30 min" && cls.duration > 20 && cls.duration <= 30) ||
        (activeDuration === "30+ min" && cls.duration > 30);

      return matchesSearch && matchesCategory && matchesLevel && matchesDuration;
    });
  }, [search, activeCategory, activeLevel, activeDuration]);

  const hasActiveFilters =
    activeCategory !== "Todos" ||
    activeLevel !== "Todos" ||
    activeDuration !== "Todos" ||
    search.trim() !== "";

  const clearFilters = () => {
    setSearch("");
    setActiveCategory("Todos");
    setActiveLevel("Todos");
    setActiveDuration("Todos");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <section className="pt-24 pb-10 md:pt-32 md:pb-14 bg-gradient-to-b from-[#0d0d0d] to-background">
        <div className="container mx-auto px-4">
          <span className="inline-block text-[10px] uppercase font-bold tracking-widest text-brand-coral mb-3">
            Biblioteca
          </span>
          <h1 className="text-display text-3xl sm:text-4xl md:text-5xl text-white mb-4">
            Todas las clases
          </h1>
          <p className="text-sm md:text-base text-white/50 max-w-lg">
            Encontra tu clase ideal. Filtra por categoria, nivel o duracion.
          </p>
        </div>
      </section>

      {/* Filters + Grid */}
      <section className="py-8 md:py-12 bg-background">
        <div className="container mx-auto px-4">
          {/* Search + mobile filter toggle */}
          <div className="flex items-center gap-3 mb-8">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Buscar clase..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-card border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-brand-coral/40 transition-colors"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                >
                  <X className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                </button>
              )}
            </div>
            <button
              onClick={() => setShowMobileFilters((s) => !s)}
              className="md:hidden flex items-center gap-2 px-4 py-2.5 rounded-xl bg-card border border-border text-sm font-medium text-foreground"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filtros
            </button>
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="hidden md:flex items-center gap-1.5 text-sm text-brand-coral hover:underline"
              >
                <X className="w-3.5 h-3.5" />
                Limpiar
              </button>
            )}
          </div>

          {/* Desktop filters */}
          <div className="hidden md:flex flex-wrap items-center gap-6 mb-10">
            {/* Category */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground">
                Categoria
              </span>
              <div className="flex items-center gap-1.5">
                {["Todos", ...categories.map((c) => c.name)].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
                      activeCategory === cat
                        ? "bg-brand-coral text-white"
                        : "bg-card border border-border text-foreground/70 hover:border-brand-coral/30"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Level */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground">
                Nivel
              </span>
              <div className="flex items-center gap-1.5">
                {levels.map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setActiveLevel(lvl)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
                      activeLevel === lvl
                        ? "bg-brand-amber text-white"
                        : "bg-card border border-border text-foreground/70 hover:border-brand-amber/30"
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            {/* Duration */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground">
                Duracion
              </span>
              <div className="flex items-center gap-1.5">
                {durations.map((dur) => (
                  <button
                    key={dur}
                    onClick={() => setActiveDuration(dur)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
                      activeDuration === dur
                        ? "bg-brand-teal text-white"
                        : "bg-card border border-border text-foreground/70 hover:border-brand-teal/30"
                    }`}
                  >
                    {dur}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile filters panel */}
          {showMobileFilters && (
            <div className="md:hidden space-y-4 mb-8 p-4 bg-card border border-border rounded-2xl">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground block mb-2">
                  Categoria
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {["Todos", ...categories.map((c) => c.name)].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
                        activeCategory === cat
                          ? "bg-brand-coral text-white"
                          : "bg-background border border-border text-foreground/70"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground block mb-2">
                  Nivel
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {levels.map((lvl) => (
                    <button
                      key={lvl}
                      onClick={() => setActiveLevel(lvl)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
                        activeLevel === lvl
                          ? "bg-brand-amber text-white"
                          : "bg-background border border-border text-foreground/70"
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground block mb-2">
                  Duracion
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {durations.map((dur) => (
                    <button
                      key={dur}
                      onClick={() => setActiveDuration(dur)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
                        activeDuration === dur
                          ? "bg-brand-teal text-white"
                          : "bg-background border border-border text-foreground/70"
                      }`}
                    >
                      {dur}
                    </button>
                  ))}
                </div>
              </div>
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="flex items-center gap-1.5 text-sm text-brand-coral"
                >
                  <X className="w-3.5 h-3.5" />
                  Limpiar filtros
                </button>
              )}
            </div>
          )}

          {/* Active filter summary */}
          {hasActiveFilters && (
            <div className="flex items-center gap-2 mb-6">
              <span className="text-xs text-muted-foreground">
                {filtered.length} {filtered.length === 1 ? "clase" : "clases"} encontradas
              </span>
            </div>
          )}

          {/* Results grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {filtered.map((cls) => (
                <ClassCard key={cls.id} {...cls} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-16 h-16 rounded-2xl bg-accent flex items-center justify-center mx-auto mb-4">
                <Search className="w-7 h-7 text-muted-foreground" />
              </div>
              <h3 className="font-bold text-lg text-foreground mb-2">
                No encontramos clases
              </h3>
              <p className="text-sm text-muted-foreground mb-6 max-w-xs mx-auto">
                Probá con otros filtros o busca por nombre de clase.
              </p>
              <button
                onClick={clearFilters}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-coral text-white text-sm font-medium hover:opacity-90 transition-opacity"
              >
                <X className="w-4 h-4" />
                Limpiar filtros
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}