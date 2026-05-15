import { useState } from "react";
import {
  CheckCircle2,
  XCircle,
  Mail,
  CreditCard,
  Video,
  Shield,
  Send,
} from "lucide-react";

const configSections = [
  {
    label: "Nucleo",
    items: [
      { name: "SUPABASE_URL", status: "configured" as const, description: "Base de datos y auth" },
      { name: "SUPABASE_ANON_KEY", status: "configured" as const, description: "Cliente anonimo" },
    ],
  },
  {
    label: "Email",
    items: [
      { name: "RESEND_API_KEY", status: "missing" as const, description: "Envio de emails" },
    ],
  },
  {
    label: "Mercado Pago",
    items: [
      { name: "MP_ACCESS_TOKEN", status: "missing" as const, description: "Pagos recurrentes" },
      { name: "MP_PUBLIC_KEY", status: "missing" as const, description: "Frontend checkout" },
    ],
  },
  {
    label: "Bunny Stream",
    items: [
      { name: "BUNNY_API_KEY", status: "missing" as const, description: "Subida de videos" },
      { name: "BUNNY_LIBRARY_ID", status: "missing" as const, description: "ID de biblioteca" },
    ],
  },
];

export default function AdminConfig() {
  const [testEmailOpen, setTestEmailOpen] = useState(false);
  const [testEmailDest, setTestEmailDest] = useState("");
  const [testSent, setTestSent] = useState(false);

  const totalConfigured = configSections.flatMap((s) => s.items).filter((i) => i.status === "configured").length;
  const totalItems = configSections.flatMap((s) => s.items).length;

  const handleTestEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setTestSent(true);
    setTimeout(() => {
      setTestSent(false);
      setTestEmailOpen(false);
      setTestEmailDest("");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <div>
        <div className="p-4 md:p-8 max-w-4xl">
          <div className="mb-8">
            <h1 className="text-display text-2xl md:text-3xl text-foreground">
              Configuracion
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Estado de las integraciones del sistema.
            </p>
          </div>

          {/* Hero card */}
          <div className="bg-card border border-border rounded-2xl p-6 md:p-8 mb-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-brand-teal/10 flex items-center justify-center">
                <Shield className="w-6 h-6 text-brand-teal" />
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">
                  {totalConfigured} / {totalItems}
                </p>
                <p className="text-sm text-muted-foreground">
                  variables configuradas
                </p>
              </div>
            </div>
          </div>

          {/* Sections */}
          <div className="space-y-6">
            {configSections.map((section) => {
              const Icon =
                section.label === "Nucleo"
                  ? Shield
                  : section.label === "Email"
                    ? Mail
                    : section.label === "Mercado Pago"
                      ? CreditCard
                      : Video;

              return (
                <div
                  key={section.label}
                  className="bg-card border border-border rounded-2xl overflow-hidden"
                >
                  <div className="px-5 py-4 border-b border-border flex items-center gap-3">
                    <Icon className="w-5 h-5 text-brand-coral" />
                    <h2 className="text-display text-sm text-foreground">
                      {section.label}
                    </h2>
                  </div>
                  <div className="divide-y divide-border">
                    {section.items.map((item) => (
                      <div
                        key={item.name}
                        className="flex items-center justify-between px-5 py-4"
                      >
                        <div>
                          <p className="text-sm font-medium text-foreground font-mono">
                            {item.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {item.description}
                          </p>
                        </div>
                        {item.status === "configured" ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-brand-teal/10 text-brand-teal">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Configurado
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-destructive/10 text-destructive">
                            <XCircle className="w-3.5 h-3.5" />
                            Falta
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                  {section.label === "Email" && (
                    <div className="px-5 py-4 border-t border-border">
                      <button
                        onClick={() => setTestEmailOpen(true)}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-accent text-sm font-medium hover:bg-accent/70 transition-colors"
                      >
                        <Send className="w-4 h-4" />
                        Email de prueba
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Test email dialog */}
          {testEmailOpen && (
            <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center px-4">
              <div className="bg-card border border-border rounded-2xl p-6 md:p-8 w-full max-w-sm">
                <h2 className="text-display text-sm text-foreground mb-4">
                  Enviar email de prueba
                </h2>
                {testSent ? (
                  <div className="bg-brand-teal/10 border border-brand-teal/20 rounded-xl p-4 flex items-center gap-2 text-brand-teal text-sm font-medium">
                    <CheckCircle2 className="w-4 h-4" />
                    Email enviado
                  </div>
                ) : (
                  <form onSubmit={handleTestEmail}>
                    <label className="block text-sm font-medium text-foreground mb-1.5">
                      Destinatario
                    </label>
                    <input
                      type="email"
                      value={testEmailDest}
                      onChange={(e) => setTestEmailDest(e.target.value)}
                      placeholder="tu@email.com"
                      className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-brand-coral/40 transition-colors mb-5"
                      required
                      autoFocus
                    />
                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => setTestEmailOpen(false)}
                        className="flex-1 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:bg-accent transition-colors"
                      >
                        Cancelar
                      </button>
                      <button
                        type="submit"
                        className="flex-1 py-2.5 rounded-xl bg-sunset text-white text-sm font-bold uppercase tracking-wider hover:-translate-y-0.5 transition-all"
                      >
                        Enviar
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}