import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  DollarSign,
  TrendingUp,
  AlertCircle,
  Video,
  Plus,
  ArrowUpRight,
  Clock,
  Activity,
} from "lucide-react";

const kpiCards = [
  {
    label: "Miembros activos",
    value: "1,247",
    change: "+12%",
    icon: Users,
    color: "text-brand-coral",
    bg: "bg-brand-coral/10",
  },
  {
    label: "MRR",
    value: "$18.7K",
    change: "+8%",
    icon: DollarSign,
    color: "text-brand-amber",
    bg: "bg-brand-amber/10",
  },
  {
    label: "Nuevos 7d / 30d",
    value: "34 / 156",
    change: "+5%",
    icon: TrendingUp,
    color: "text-brand-teal",
    bg: "bg-brand-teal/10",
  },
  {
    label: "Pagos pendientes",
    value: "7",
    change: "-2",
    icon: AlertCircle,
    color: "text-brand-plum",
    bg: "bg-brand-plum/10",
  },
];

const topClasses = [
  { title: "Estiramiento de cuerpo completo", views: 3420, category: "Flexibilidad" },
  { title: "Fuerza de piernas", views: 2890, category: "Fuerza" },
  { title: "HIIT 20 minutos", views: 2450, category: "Entrenamiento" },
  { title: "Yoga suave", views: 2100, category: "Flexibilidad" },
  { title: "Movilidad de caderas", views: 1980, category: "Movilidad" },
];

const recentActivity = [
  { action: "Nueva suscripcion", detail: "Camila R. — Plan Trimestral", time: "Hace 5 min" },
  { action: "Clase publicada", detail: "Cardio dance — Entrenamiento", time: "Hace 12 min" },
  { action: "Pago aprobado", detail: "Sofia M. — $15,000 ARS", time: "Hace 28 min" },
  { action: "Nuevo registro", detail: "Valentina G. — Buenos Aires", time: "Hace 45 min" },
  { action: "Pago pendiente", detail: "Lucia P. — $39,000 ARS", time: "Hace 1 h" },
];

export default function AdminDashboard() {
  const [greeting, setGreeting] = useState("Hola");

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Buenos dias");
    else if (hour < 18) setGreeting("Buenas tardes");
    else setGreeting("Buenas noches");
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <div>
        <div className="p-4 md:p-8 max-w-6xl">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h1 className="text-display text-2xl md:text-3xl text-foreground">
                {greeting}, Admin
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Aca esta el estado de Body by Millie hoy.
              </p>
            </div>
            <div className="flex gap-2">
              <Link
                to="/admin/clases/nueva"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-coral text-white text-sm font-medium hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                Nueva clase
              </Link>
              <Link
                to="/admin/miembros"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-card text-sm font-medium hover:bg-accent transition-colors whitespace-nowrap"
              >
                <Users className="w-4 h-4" />
                Miembros
              </Link>
            </div>
          </div>

          {/* KPIs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {kpiCards.map((kpi) => {
              const Icon = kpi.icon;
              return (
                <div
                  key={kpi.label}
                  className="bg-card border border-border rounded-2xl p-5"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-9 h-9 rounded-xl ${kpi.bg} flex items-center justify-center`}>
                      <Icon className={`w-4 h-4 ${kpi.color}`} />
                    </div>
                    <span className="text-xs font-medium text-brand-teal">
                      {kpi.change}
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-foreground">{kpi.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{kpi.label}</p>
                </div>
              );
            })}
          </div>

          {/* Two columns */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Top classes */}
            <div className="bg-card border border-border rounded-2xl p-5 md:p-6">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-display text-sm text-foreground flex items-center gap-2">
                  <Video className="w-4 h-4 text-brand-coral" />
                  Clases mas vistas
                </h2>
                <Link
                  to="/admin/clases"
                  className="text-xs text-brand-coral hover:underline flex items-center gap-1"
                >
                  Ver todas <ArrowUpRight className="w-3 h-3" />
                </Link>
              </div>
              <div className="space-y-3">
                {topClasses.map((cls, i) => (
                  <div
                    key={cls.title}
                    className="flex items-center justify-between py-2 border-b border-border last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-muted-foreground w-5">
                        {i + 1}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-foreground">{cls.title}</p>
                        <p className="text-xs text-muted-foreground">{cls.category}</p>
                      </div>
                    </div>
                    <span className="text-xs font-medium text-foreground">
                      {cls.views.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent activity */}
            <div className="bg-card border border-border rounded-2xl p-5 md:p-6">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-display text-sm text-foreground flex items-center gap-2">
                  <Activity className="w-4 h-4 text-brand-teal" />
                  Actividad reciente
                </h2>
              </div>
              <div className="space-y-3">
                {recentActivity.map((act) => (
                  <div
                    key={act.detail}
                    className="flex items-start justify-between py-2 border-b border-border last:border-0"
                  >
                    <div>
                      <p className="text-sm font-medium text-foreground">{act.action}</p>
                      <p className="text-xs text-muted-foreground">{act.detail}</p>
                    </div>
                    <span className="text-xs text-muted-foreground flex items-center gap-1 shrink-0">
                      <Clock className="w-3 h-3" />
                      {act.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}