import { Component, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class MemberErrorBoundaryInner extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    // eslint-disable-next-line no-console
    console.error("Member error boundary caught:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return <MemberFallback />;
    }
    return this.props.children;
  }
}

function MemberFallback() {
  const navigate = useNavigate();

  return (
    <div className="container mx-auto px-4 py-16 max-w-lg">
      <div className="bg-card border border-border rounded-2xl p-8 md:p-10 text-center">
        <div className="w-14 h-14 rounded-2xl bg-brand-amber/10 flex items-center justify-center mx-auto mb-5">
          <i className="ri-emotion-sad-line text-2xl text-brand-amber" />
        </div>
        <h2 className="text-display text-xl text-foreground mb-3">
          Ups, algo no funciono
        </h2>
        <p className="text-sm text-muted-foreground mb-6">
          Tuvimos un problema cargando esta seccion. Intenta de nuevo en un
          momento.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => window.location.reload()}
            className="px-5 py-2.5 rounded-xl bg-brand-coral text-white text-sm font-medium hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            Reintentar
          </button>
          <button
            onClick={() => navigate("/app")}
            className="px-5 py-2.5 rounded-xl border border-border bg-background text-sm font-medium hover:bg-accent transition-colors whitespace-nowrap"
          >
            Volver al inicio
          </button>
        </div>
      </div>
    </div>
  );
}

export default function MemberErrorBoundary({ children }: { children: ReactNode }) {
  return (
    <MemberErrorBoundaryInner>
      {children}
    </MemberErrorBoundaryInner>
  );
}