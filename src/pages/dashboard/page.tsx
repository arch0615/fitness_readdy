import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import ClassCard from "@/components/ClassCard";
import { classes, categories } from "@/mocks/home";

export default function Dashboard() {
  const [greeting, setGreeting] = useState("Hola");

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Buenos dias");
    else if (hour < 18) setGreeting("Buenas tardes");
    else setGreeting("Buenas noches");
  }, []);

  const recentClasses = classes.slice(0, 3);
  const newlyAdded = classes.slice(-3).reverse();

  return (
    <div className="min-h-screen bg-background">
      <main className="pt-20 md:pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Greeting */}
          <div className="mb-8 md:mb-12">
            <h1 className="text-display text-3xl sm:text-4xl text-foreground mb-2">
              {greeting}, Millie
            </h1>
            <p className="text-sm text-muted-foreground">
              Listo para entrenar hoy?
            </p>
          </div>

          {/* Continue watching */}
          <section className="mb-10 md:mb-14">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-display text-lg md:text-xl text-foreground">
                Continuar viendo
              </h2>
              <Link
                to="/app/clases"
                className="text-sm text-brand-coral hover:underline flex items-center gap-1"
              >
                Ver todo <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="flex gap-4 overflow-x-auto scrollbar-none pb-2 -mx-4 px-4">
              {recentClasses.map((cls) => (
                <div key={cls.id} className="shrink-0 w-64 md:w-80">
                  <ClassCard {...cls} />
                </div>
              ))}
            </div>
          </section>

          {/* Newly added */}
          <section className="mb-10 md:mb-14">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-display text-lg md:text-xl text-foreground">
                Recien agregadas
              </h2>
              <Link
                to="/app/clases"
                className="text-sm text-brand-coral hover:underline flex items-center gap-1"
              >
                Ver todo <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="flex gap-4 overflow-x-auto scrollbar-none pb-2 -mx-4 px-4">
              {newlyAdded.map((cls) => (
                <div key={cls.id} className="shrink-0 w-64 md:w-80">
                  <ClassCard {...cls} />
                </div>
              ))}
            </div>
          </section>

          {/* Categories */}
          {categories.map((cat) => {
            const catClasses = classes.filter(
              (c) => c.category === cat.name
            );
            if (catClasses.length === 0) return null;
            return (
              <section key={cat.id} className="mb-10 md:mb-14">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-display text-lg md:text-xl text-foreground">
                    {cat.name}
                  </h2>
                  <Link
                    to={`/app/clases?cat=${cat.slug}`}
                    className="text-sm text-brand-coral hover:underline flex items-center gap-1"
                  >
                    Ver todo <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className="flex gap-4 overflow-x-auto scrollbar-none pb-2 -mx-4 px-4">
                  {catClasses.map((cls) => (
                    <div key={cls.id} className="shrink-0 w-64 md:w-80">
                      <ClassCard {...cls} />
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </main>
    </div>
  );
}