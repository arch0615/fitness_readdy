import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Lock, User, ArrowLeft, CheckCircle2 } from "lucide-react";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = "El nombre es obligatorio";
    if (!email.trim()) newErrors.email = "El email es obligatorio";
    if (password.length < 6)
      newErrors.password = "Minimo 6 caracteres";
    if (password !== confirmPassword)
      newErrors.confirmPassword = "Las contraseñas no coinciden";
    if (!agreeTerms)
      newErrors.terms = "Debes aceptar los terminos";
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
              Cuenta creada!
            </h2>
            <p className="text-sm text-muted-foreground mb-6">
              Te enviamos un email para verificar tu cuenta. Revisa tu bandeja
              de entrada.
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
              Crear cuenta
            </h1>
            <p className="text-sm text-muted-foreground">
              Empeza a entrenar en menos de un minuto
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-foreground mb-1.5"
              >
                Nombre
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-brand-coral/30 focus:border-brand-coral transition-all"
                  placeholder="Tu nombre"
                />
              </div>
              {errors.name && (
                <p className="mt-1.5 text-xs text-destructive">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-foreground mb-1.5"
              >
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-brand-coral/30 focus:border-brand-coral transition-all"
                  placeholder="tu@email.com"
                />
              </div>
              {errors.email && (
                <p className="mt-1.5 text-xs text-destructive">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-foreground mb-1.5"
              >
                Contraseña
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
              {errors.password && (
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
              {errors.confirmPassword && (
                <p className="mt-1.5 text-xs text-destructive">
                  {errors.confirmPassword}
                </p>
              )}
            </div>

            <div>
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="mt-1 w-4 h-4 rounded border-border text-brand-coral focus:ring-brand-coral/30"
                />
                <span className="text-sm text-muted-foreground">
                  Acepto los{" "}
                  <Link
                    to="/terminos"
                    className="text-brand-coral hover:underline"
                  >
                    terminos
                  </Link>{" "}
                  y{" "}
                  <Link
                    to="/privacidad"
                    className="text-brand-coral hover:underline"
                  >
                    politica de privacidad
                  </Link>
                </span>
              </label>
              {errors.terms && (
                <p className="mt-1.5 text-xs text-destructive">
                  {errors.terms}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-sunset text-white py-3.5 rounded-xl font-bold uppercase tracking-wider text-sm shadow-glow-coral hover:-translate-y-0.5 transition-all disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap"
            >
              {loading ? "Creando cuenta..." : "Crear cuenta"}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-border text-center">
            <Link
              to="/login"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Ya tenes cuenta?{" "}
              <span className="text-brand-coral hover:underline">
                Inicia sesion
              </span>
            </Link>
          </div>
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