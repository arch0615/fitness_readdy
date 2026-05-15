import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { CheckCircle2, AlertTriangle, ArrowRight } from "lucide-react";

export default function VerifyEmail() {
  const { token } = useParams<{ token: string }>();
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");

  useEffect(() => {
    // Mock server-side verification — in real app this would check the token
    const timer = setTimeout(() => {
      if (token && token.length > 8) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    }, 1500);
    return () => clearTimeout(timer);
  }, [token]);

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
          {status === "loading" && (
            <div className="py-8">
              <div className="w-10 h-10 border-3 border-brand-coral/20 border-t-brand-coral rounded-full animate-spin mx-auto mb-5" />
              <h2 className="text-display text-xl text-foreground mb-2">
                Verificando tu email
              </h2>
              <p className="text-sm text-muted-foreground">
                Un momento...
              </p>
            </div>
          )}

          {status === "success" && (
            <>
              <CheckCircle2 className="w-12 h-12 text-brand-coral mx-auto mb-5" />
              <h2 className="text-display text-2xl text-foreground mb-3">
                Email verificado
              </h2>
              <p className="text-sm text-muted-foreground mb-6">
                Tu cuenta fue activada correctamente. Ya podes iniciar sesion y
                empezar a entrenar.
              </p>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 bg-sunset text-white px-8 py-3.5 rounded-xl font-bold uppercase tracking-wider text-sm shadow-glow-coral hover:-translate-y-0.5 transition-all whitespace-nowrap"
              >
                Iniciar sesion
                <ArrowRight className="w-4 h-4" />
              </Link>
            </>
          )}

          {status === "error" && (
            <>
              <AlertTriangle className="w-12 h-12 text-destructive mx-auto mb-5" />
              <h2 className="text-display text-2xl text-foreground mb-3">
                No pudimos verificar
              </h2>
              <p className="text-sm text-muted-foreground mb-6">
                El link de verificacion es invalido o ya expiro. Podes solicitar
                uno nuevo desde tu cuenta.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center gap-2 bg-sunset text-white px-6 py-3 rounded-xl font-bold uppercase tracking-wider text-sm shadow-glow-coral hover:-translate-y-0.5 transition-all whitespace-nowrap"
                >
                  Iniciar sesion
                </Link>
                <Link
                  to="/registro"
                  className="inline-flex items-center justify-center gap-2 border border-border text-foreground px-6 py-3 rounded-xl font-bold uppercase tracking-wider text-sm hover:bg-accent transition-all whitespace-nowrap"
                >
                  Crear cuenta
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}