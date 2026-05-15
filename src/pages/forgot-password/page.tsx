import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, ArrowLeft, CheckCircle2 } from "lucide-react";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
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
              Email enviado
            </h2>
            <p className="text-sm text-muted-foreground mb-6">
              Si tu email esta registrado, recibiras instrucciones para
              restablecer tu contraseña. Revisa tu bandeja de entrada y spam.
            </p>
            <Link
              to="/login"
              className="inline-block bg-sunset text-white px-8 py-3.5 rounded-xl font-bold uppercase tracking-wider text-sm shadow-glow-coral hover:-translate-y-0.5 transition-all whitespace-nowrap"
            >
              Volver al inicio de sesion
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
              Recuperar contraseña
            </h1>
            <p className="text-sm text-muted-foreground">
              Ingresa tu email y te enviaremos un link para restablecerla.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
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
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-sunset text-white py-3.5 rounded-xl font-bold uppercase tracking-wider text-sm shadow-glow-coral hover:-translate-y-0.5 transition-all disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap"
            >
              {loading ? "Enviando..." : "Enviar link"}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-border text-center">
            <Link
              to="/login"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Ya te acordas?{" "}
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