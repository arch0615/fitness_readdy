import { Component, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  digest: string;
}

class RootErrorBoundaryInner extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null, digest: "" };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      error,
      digest: Math.random().toString(36).slice(2, 10).toUpperCase(),
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    // eslint-disable-next-line no-console
    console.error("Root error boundary caught:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return <RootFallback digest={this.state.digest} />;
    }
    return this.props.children;
  }
}

function RootFallback({ digest }: { digest: string }) {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="w-16 h-16 rounded-2xl bg-destructive/10 flex items-center justify-center mx-auto mb-6">
          <i className="ri-error-warning-line text-3xl text-destructive" />
        </div>
        <h1 className="text-display text-2xl text-foreground mb-3">
          Algo salio mal
        </h1>
        <p className="text-sm text-muted-foreground mb-6">
          Encontramos un problema inesperado. Nuestro equipo ya fue
          notificado. Disculpa las molestias.
        </p>
        <p className="text-xs font-mono text-muted-foreground/60 mb-8">
          ref: {digest}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => window.location.reload()}
            className="px-5 py-2.5 rounded-xl bg-brand-coral text-white text-sm font-medium hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            Reintentar
          </button>
          <button
            onClick={() => navigate("/")}
            className="px-5 py-2.5 rounded-xl border border-border bg-card text-sm font-medium hover:bg-accent transition-colors whitespace-nowrap"
          >
            Volver al inicio
          </button>
        </div>
      </div>
    </div>
  );
}

export default function RootErrorBoundary({ children }: { children: ReactNode }) {
  return (
    <RootErrorBoundaryInner>
      {children}
    </RootErrorBoundaryInner>
  );
}