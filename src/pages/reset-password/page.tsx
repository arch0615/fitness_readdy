import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Lock, ArrowLeft, CheckCircle2, AlertTriangle } from "lucide-react";

export default function ResetPassword() {
  const { token } = useParams<{ token: string }>();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Mock token validation — in real app this would be server-side
  const isTokenValid = token && token.length > 8;

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (password.length < 6)
      newErrors.password = "Minimo 6 caracteres";
    if (password !== confirmPassword)
      newErrors.confirmPassword = "Las contraseñas no coinciden";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1500);
  };

  if (!isTokenValid) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
          <Link
            to="/"
            className="text-2xl font-bold tracking-tight text-foreground mb-12 whitespace-nowrap"
          >
            Body by <span className="text-gradient-sunset">Millie</span>
          </Link>

          <div className="w-full max-w-md bg-card border border-border rounded-2xl p-8 md:p-10 text-center">
            <AlertTriangle className="w-12 h-12 text-destructive mx-auto mb-5" />
            <h2 className="text-display text-2xl text-foreground mb-3">
              Link expirado o invalido
            </h2>
            <p className="text-sm text-muted-foreground mb-6">
              Este link de restablecimiento ya no es valido o expiro.
              Solicita uno nuevo.
            </p>
            <Link
              to="/recuperar"
              className="inline-block bg-sunset text-white px-8 py-3.5 rounded-xl font-bold uppercase tracking-wider text-sm shadow-glow-coral hover:-translate-y-0.5 transition-all whitespace-nowrap"
            >
              Solicitar nuevo link
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
          <Link
            to="/"
            className="text-2xl font-bold tracking-tight text-foreground mb-12 whitespace-nowrap"
          >
            Body by <span className="text-gradient-sunset">Millie</span>
          </Link>

          <div className="w-full max-w-md bg-accent/50 border border-border rounded-2xl p-8 md:p-10 text-center">
            <CheckCircle2 className="w-12 h-12 text-brand-coral mx-auto mb-5" />
            <h2 className="text-display text-2xl text-foreground mb-3">
              Contraseña actualizada
            </h2>
            <p className="text-sm text-muted-foreground mb-6">
              Tu contraseña fue restablecida correctamente. Ya podes iniciar
              sesion con tu nueva contraseña.
            </p>
            <Link
              to="/login"
              className="inline-block bg-sunset text-white px-8 py-3.5 rounded-xl font-bold uppercase tracking-wider text-sm shadow-glow-coral hover:-translate-y-0.5 transition-all whitespace-nowrap"
            >
              Iniciar sesion
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <Link
          to="/"
          className="text-2xl font-bold tracking-tight text-foreground mb-12 whitespace-nowrap"
        >
          Body by <span className="text-gradient-sunset">Millie</span>
        </Link>

        <div className="w-full max-w-md bg-card border border-border rounded-2xl p-8 md:p-10">
          <div className="text-center mb-8">
            <h1 className="text-display text-2xl sm:text-3xl text-foreground mb-2">
              Nueva contraseña
            </h1>
            <p className="text-sm text-muted-foreground">
              Elegi una contraseña segura para tu cuenta.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-foreground mb-1.5"
              >
                Nueva contraseña
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-brand-coral/30 focus:border-brand-coral transition-all"
                  placeholder="Minimo 6 caracteres"
                />
              </div>
              {errors?.password && (
                <p className="mt-1.5 text-xs text-destructive">
                  {errors.password}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-medium text-foreground mb-1.5"
              >
                Confirmar contraseña
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  id="confirmPassword"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-brand-coral/30 focus:border-brand-coral transition-all"
                  placeholder="Repite tu contraseña"
                />
              </div>
              {errors?.confirmPassword && (
                <p className="mt-1.5 text-xs text-destructive">
                  {errors.confirmPassword}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-sunset text-white py-3.5 rounded-xl font-bold uppercase tracking-wider text-sm shadow-glow-coral hover:-translate-y-0.5 transition-all disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap"
            >
              {loading ? "Actualizando..." : "Restablecer contraseña"}
            </button>
          </form>
        </div>

        <Link
          to="/"
          className="mt-8 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}