import { useState } from "react";
import { Plus } from "lucide-react";

interface ExtendSubscriptionDialogProps {
  open: boolean;
  onClose: () => void;
  onExtend: (days: number) => void;
  memberName: string;
}

export default function ExtendSubscriptionDialog({
  open,
  onClose,
  onExtend,
  memberName,
}: ExtendSubscriptionDialogProps) {
  const [days, setDays] = useState(30);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onExtend(days);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center px-4">
      <div className="bg-card border border-border rounded-2xl p-6 md:p-8 w-full max-w-sm">
        <h2 className="text-display text-sm text-foreground mb-2">
          Extender suscripcion
        </h2>
        <p className="text-xs text-muted-foreground mb-4">
          Miembro: <strong className="text-foreground">{memberName}</strong>
        </p>
        <form onSubmit={handleSubmit}>
          <label className="block text-sm font-medium text-foreground mb-1.5">
            Dias a agregar (1-365)
          </label>
          <input
            type="number"
            min={1}
            max={365}
            value={days}
            onChange={(e) => setDays(Number(e.target.value))}
            className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-brand-coral/40 transition-colors mb-5"
            autoFocus
          />
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:bg-accent transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-sunset text-white text-sm font-bold uppercase tracking-wider hover:-translate-y-0.5 transition-all"
            >
              <Plus className="w-4 h-4" />
              Extender
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}