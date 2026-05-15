import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import ClassCard from "@/components/ClassCard";
import { classes } from "@/mocks/home";

export default function Favorites() {
  const [favorites] = useState(() => classes.slice(0, 4));

  return (
    <div className="min-h-screen bg-background">

      <main className="pt-20 md:pt-24 pb-16">
        <div className="container mx-auto px-4">
          <h1 className="text-display text-3xl sm:text-4xl text-foreground mb-2">
            Mis favoritos
          </h1>
          <p className="text-sm text-muted-foreground mb-8">
            Las clases que guardaste para volver a ver.
          </p>

          {favorites.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {favorites.map((cls) => (
                <ClassCard key={cls.id} {...cls} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-16 h-16 rounded-2xl bg-accent flex items-center justify-center mx-auto mb-4">
                <Heart className="w-7 h-7 text-muted-foreground" />
              </div>
              <h3 className="font-bold text-lg text-foreground mb-2">
                No tenes favoritos
              </h3>
              <p className="text-sm text-muted-foreground mb-6">
                Guarda las clases que mas te gusten para encontrarlas facil.
              </p>
              <Link
                to="/app/clases"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-coral text-white text-sm font-medium hover:opacity-90 transition-opacity"
              >
                Explorar clases
              </Link>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}