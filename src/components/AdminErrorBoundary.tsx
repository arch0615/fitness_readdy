import { Component, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class AdminErrorBoundaryInner extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    // eslint-disable-next-line no-console
    console.error("Admin error boundary caught:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return <AdminFallback error={this.state.error} />;
    }
    return this.props.children;
  }
}

function AdminFallback({ error }: { error: Error | null }) {
  const navigate = useNavigate();

  return (
    <div className="p-4 md:p-8 max-w-3xl">
      <div className="bg-destructive/5 border border-destructive/20 rounded-2xl p-6 md:p-8">
        <div className="flex items-start gap-3 mb-4">
          <i className="ri-bug-line text-xl text-destructive mt-0.5" />
          <div>
            <h2 className="text-display text-lg text-foreground mb-1">
              Error de renderizado
            </h2>
            <p className="text-sm text-muted-foreground">
              Se produjo un error en este panel. Detalles tecnicos a
              continuacion.
            </p>
          </div>
        </div>

        {error && (
          <div className="bg-background border border-border rounded-xl p-4 mb-6 overflow-auto">
            <p className="text-xs font-mono text-destructive whitespace-pre-wrap">
              {error.message}
            </p>
            {error.stack && (
              <pre className="text-[10px] font-mono text-muted-foreground mt-2 whitespace-pre-wrap">
                {error.stack}
              </pre>
            )}
          </div>
        )}

        <div className="flex gap-3">
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 rounded-xl bg-brand-coral text-white text-sm font-medium hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            Reintentar
          </button>
          <button
            onClick={() => navigate("/admin")}
            className="px-4 py-2 rounded-xl border border-border bg-card text-sm font-medium hover:bg-accent transition-colors whitespace-nowrap"
          >
            Volver al dashboard
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AdminErrorBoundary({ children }: { children: ReactNode }) {
  return (
    <AdminErrorBoundaryInner>
      {children}
    </AdminErrorBoundaryInner>
  );
}