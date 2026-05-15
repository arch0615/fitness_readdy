import { useNavigate, useLocation } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen text-center px-4 bg-background">
      <h1 className="absolute bottom-0 text-9xl md:text-[12rem] font-black text-border select-none pointer-events-none z-0">
        404
      </h1>
      <div className="relative z-10 max-w-md">
        <div className="w-16 h-16 rounded-2xl bg-brand-amber/10 flex items-center justify-center mx-auto mb-6">
          <i className="ri-compass-discover-line text-3xl text-brand-amber" />
        </div>
        <h1 className="text-display text-2xl md:text-3xl text-foreground mb-3">
          Esta pagina no existe
        </h1>
        <p className="text-sm text-muted-foreground mb-2">
          La direccion que buscas no esta disponible o fue movida.
        </p>
        <p className="text-xs font-mono text-muted-foreground/50 mb-8">
          {location.pathname}
        </p>
        <button
          onClick={() => navigate("/")}
          className="px-6 py-3 rounded-xl bg-brand-coral text-white text-sm font-medium hover:opacity-90 transition-opacity whitespace-nowrap"
        >
          Volver al inicio
        </button>
      </div>
    </div>
  );
}