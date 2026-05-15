import { AlertTriangle } from "lucide-react";

interface CancelSubscriptionDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  planName: string;
  accessUntil: string;
}

export default function CancelSubscriptionDialog({
  open,
  onClose,
  onConfirm,
  planName,
  accessUntil,
}: CancelSubscriptionDialogProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center px-4">
      <div className="bg-card border border-border rounded-2xl p-6 md:p-8 w-full max-w-sm">
        <div className="flex items-start gap-3 mb-4">
          <AlertTriangle className="w-5 h-5 text-destructive mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-medium text-foreground">
              Cancelar suscripcion?
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Seguis teniendo acceso hasta el <strong className="text-foreground">{accessUntil}</strong>. Despues, tu plan <strong className="text-foreground">{planName}</strong> no se renueva.
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:bg-accent transition-colors"
          >
            No, mantener
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-2.5 rounded-xl bg-destructive text-white text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Si, cancelar
          </button>
        </div>
      </div>
    </div>
  );
}