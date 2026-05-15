import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, User, LogOut, CreditCard } from "lucide-react";

export default function AppHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { label: "Inicio", href: "/app" },
    { label: "Clases", href: "/app/clases" },
    { label: "Listas", href: "/app/listas" },
    { label: "Favoritos", href: "/app/favoritos" },
  ];

  const isActive = (href: string) => {
    if (href === "/app") return location.pathname === "/app";
    return location.pathname.startsWith(href);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link
            to="/app"
            className="text-xl md:text-2xl font-bold tracking-tight whitespace-nowrap text-foreground"
          >
            Body by <span className="text-gradient-sunset">Millie</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`px-4 py-2 text-sm font-medium rounded-xl transition-all whitespace-nowrap ${
                  isActive(link.href)
                    ? "text-brand-coral bg-brand-coral/5"
                    : "text-foreground/70 hover:text-foreground hover:bg-accent"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <div className="relative">
              <button
                onClick={() => setUserOpen(!userOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-accent transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-sunset flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm font-medium text-foreground">
                  Mi cuenta
                </span>
              </button>
              {userOpen && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-card border border-border rounded-2xl shadow-xl py-2 z-50">
                  <Link
                    to="/app/perfil"
                    onClick={() => setUserOpen(false)}
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-foreground hover:bg-accent transition-colors"
                  >
                    <User className="w-4 h-4" />
                    Perfil
                  </Link>
                  <Link
                    to="/app/suscripcion"
                    onClick={() => setUserOpen(false)}
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-foreground hover:bg-accent transition-colors"
                  >
                    <CreditCard className="w-4 h-4" />
                    Suscripcion
                  </Link>
                  <div className="my-1 border-t border-border" />
                  <button className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-destructive hover:bg-destructive/5 transition-colors">
                    <LogOut className="w-4 h-4" />
                    Cerrar sesion
                  </button>
                </div>
              )}
            </div>
          </div>

          <button
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl hover:bg-accent transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Cerrar menu" : "Abrir menu"}
          >
            {mobileOpen ? (
              <X className="w-5 h-5 text-foreground" />
            ) : (
              <Menu className="w-5 h-5 text-foreground" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-b border-border">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`px-4 py-3 text-sm font-medium rounded-xl transition-all ${
                  isActive(link.href)
                    ? "text-brand-coral bg-brand-coral/5"
                    : "text-foreground/80 hover:bg-accent hover:text-foreground"
                }`}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="my-2 border-t border-border" />
            <Link
              to="/app/perfil"
              className="px-4 py-3 text-sm font-medium rounded-xl text-foreground/80 hover:bg-accent hover:text-foreground"
              onClick={() => setMobileOpen(false)}
            >
              Perfil
            </Link>
            <Link
              to="/app/suscripcion"
              className="px-4 py-3 text-sm font-medium rounded-xl text-foreground/80 hover:bg-accent hover:text-foreground"
              onClick={() => setMobileOpen(false)}
            >
              Suscripcion
            </Link>
            <button className="px-4 py-3 text-sm font-medium rounded-xl text-destructive hover:bg-destructive/5 text-left">
              Cerrar sesion
            </button>
          </div>
        </div>
      )}
    </header>
  );
}