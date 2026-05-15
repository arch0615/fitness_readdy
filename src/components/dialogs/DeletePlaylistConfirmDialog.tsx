import { AlertTriangle } from "lucide-react";

interface DeletePlaylistConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  playlistName: string;
}

export default function DeletePlaylistConfirmDialog({
  open,
  onClose,
  onConfirm,
  playlistName,
}: DeletePlaylistConfirmDialogProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center px-4">
      <div className="bg-card border border-border rounded-2xl p-6 md:p-8 w-full max-w-sm">
        <div className="flex items-start gap-3 mb-4">
          <AlertTriangle className="w-5 h-5 text-destructive mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-medium text-foreground">
              Eliminar lista?
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Se eliminara permanentemente <strong className="text-foreground">{playlistName}</strong> y todas sus clases.
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:bg-accent transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-2.5 rounded-xl bg-destructive text-white text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
}