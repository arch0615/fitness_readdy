import { useState } from "react";
import {
  User,
  Mail,
  Calendar,
  Lock,
  CheckCircle2,
} from "lucide-react";

export default function Profile() {
  const [name, setName] = useState("Millie");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [saved, setSaved] = useState(false);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  return (
    <div className="min-h-screen bg-background">

      <main className="pt-20 md:pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-2xl">
          <h1 className="text-display text-3xl sm:text-4xl text-foreground mb-8">
            Mi perfil
          </h1>

          {/* Identity card */}
          <div className="bg-card border border-border rounded-2xl p-6 md:p-8 mb-8">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-sunset flex items-center justify-center text-white font-bold text-xl">
                M
              </div>
              <div>
                <p className="font-semibold text-foreground">{name}</p>
                <p className="text-sm text-muted-foreground flex items-center gap-1.5 mt-0.5">
                  <Mail className="w-3.5 h-3.5" />
                  millie@bodybymillie.com
                </p>
                <p className="text-xs text-muted-foreground flex items-center gap-1.5 mt-1">
                  <Calendar className="w-3 h-3" />
                  Miembro desde mayo 2026
                </p>
              </div>
            </div>
          </div>

          {/* Name form */}
          <div className="bg-card border border-border rounded-2xl p-6 md:p-8 mb-8">
            <h2 className="text-display text-lg text-foreground mb-5">
              Nombre
            </h2>
            <form onSubmit={handleSaveName} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Nombre de perfil
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-brand-coral/40 transition-colors"
                  />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-sunset text-white text-sm font-bold uppercase tracking-wider shadow-glow-coral hover:-translate-y-0.5 transition-all whitespace-nowrap"
                >
                  Guardar
                </button>
                {saved && (
                  <span className="flex items-center gap-1.5 text-sm text-brand-coral">
                    <CheckCircle2 className="w-4 h-4" />
                    Guardado
                  </span>
                )}
              </div>
            </form>
          </div>

          {/* Password form */}
          <div className="bg-card border border-border rounded-2xl p-6 md:p-8">
            <h2 className="text-display text-lg text-foreground mb-5">
              Cambiar contraseña
            </h2>
            <form onSubmit={handleChangePassword} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Contraseña actual
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-brand-coral/40 transition-colors"
                    placeholder="********"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Nueva contraseña
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-brand-coral/40 transition-colors"
                    placeholder="Minimo 6 caracteres"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Confirmar nueva contraseña
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-brand-coral/40 transition-colors"
                    placeholder="Repite la contraseña"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-sunset text-white text-sm font-bold uppercase tracking-wider shadow-glow-coral hover:-translate-y-0.5 transition-all whitespace-nowrap"
              >
                Actualizar
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}