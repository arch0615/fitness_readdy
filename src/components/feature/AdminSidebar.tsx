import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Video,
  Tag,
  Users,
  CreditCard,
  Receipt,
  Settings,
  Menu,
  X,
  Crown,
} from "lucide-react";

const navSections = [
  {
    label: "Contenido",
    items: [
      { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
      { label: "Clases", href: "/admin/clases", icon: Video },
      { label: "Categorias", href: "/admin/categorias", icon: Tag },
    ],
  },
  {
    label: "Miembros",
    items: [
      { label: "Miembros", href: "/admin/miembros", icon: Users },
      { label: "Suscripciones", href: "/admin/suscripciones", icon: Crown },
      { label: "Pagos", href: "/admin/pagos", icon: Receipt },
    ],
  },
  {
    label: "Sistema",
    items: [
      { label: "Planes", href: "/admin/planes", icon: CreditCard },
      { label: "Configuracion", href: "/admin/configuracion", icon: Settings },
    ],
  },
];

export default function AdminSidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const isActive = (href: string) => {
    if (href === "/admin") return location.pathname === "/admin";
    return location.pathname.startsWith(href);
  };

  return (
    <>
      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-card border-b border-border">
        <div className="flex items-center justify-between h-14 px-4">
          <Link
            to="/admin"
            className="text-lg font-bold tracking-tight whitespace-nowrap text-foreground"
          >
            Body by <span className="text-gradient-sunset">Millie</span>
          </Link>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-accent transition-colors"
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

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-black/30" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 bottom-0 z-50 w-64 bg-card border-r border-border transition-transform duration-300 lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="h-full flex flex-col overflow-y-auto">
          {/* Logo */}
          <div className="p-5 border-b border-border">
            <Link
              to="/admin"
              className="text-xl font-bold tracking-tight whitespace-nowrap text-foreground"
              onClick={() => setMobileOpen(false)}
            >
              Body by <span className="text-gradient-sunset">Millie</span>
            </Link>
            <p className="text-xs text-muted-foreground mt-1">Panel de admin</p>
          </div>

          {/* Nav */}
          <nav className="flex-1 p-4 space-y-6">
            {navSections.map((section) => (
              <div key={section.label}>
                <p className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground mb-2 px-3">
                  {section.label}
                </p>
                <div className="space-y-0.5">
                  {section.items.map((item) => {
                    const Icon = item.icon;
                    const active = isActive(item.href);
                    return (
                      <Link
                        key={item.href}
                        to={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                          active
                            ? "bg-brand-coral/10 text-brand-coral"
                            : "text-foreground/70 hover:text-foreground hover:bg-accent"
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>

          {/* Bottom */}
          <div className="p-4 border-t border-border">
            <Link
              to="/app"
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm text-muted-foreground hover:text-foreground hover:bg-accent transition-all"
            >
              <Users className="w-4 h-4" />
              Volver a la app
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}