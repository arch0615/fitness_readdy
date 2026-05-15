import { useState } from "react";
import { Plus, ListVideo, Check } from "lucide-react";

interface PlaylistOption {
  id: string;
  name: string;
  classCount: number;
}

interface AddToPlaylistDialogProps {
  open: boolean;
  onClose: () => void;
  onAdd: (playlistId: string) => void;
  onCreateNew: () => void;
  playlists: PlaylistOption[];
  classTitle: string;
}

export default function AddToPlaylistDialog({
  open,
  onClose,
  onAdd,
  onCreateNew,
  playlists,
  classTitle,
}: AddToPlaylistDialogProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center px-4">
      <div className="bg-card border border-border rounded-2xl p-6 md:p-8 w-full max-w-md">
        <h2 className="text-display text-xl text-foreground mb-1">
          Agregar a lista
        </h2>
        <p className="text-sm text-muted-foreground mb-5">
          &quot;{classTitle}&quot;
        </p>

        <div className="space-y-2 mb-4 max-h-60 overflow-y-auto">
          {playlists.map((pl) => (
            <button
              key={pl.id}
              onClick={() => {
                setSelectedId(pl.id);
                onAdd(pl.id);
              }}
              className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all text-left ${
                selectedId === pl.id
                  ? "border-brand-coral bg-brand-coral/5"
                  : "border-border hover:bg-accent"
              }`}
            >
              <ListVideo className="w-4 h-4 text-muted-foreground shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {pl.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {pl.classCount} clases
                </p>
              </div>
              {selectedId === pl.id && (
                <Check className="w-4 h-4 text-brand-coral shrink-0" />
              )}
            </button>
          ))}
        </div>

        <button
          onClick={onCreateNew}
          className="w-full flex items-center gap-2 p-3 rounded-xl border border-dashed border-border hover:bg-accent transition-colors text-left mb-5"
        >
          <Plus className="w-4 h-4 text-brand-coral" />
          <span className="text-sm font-medium text-brand-coral">
            Crear lista nueva
          </span>
        </button>

        <button
          onClick={onClose}
          className="w-full py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:bg-accent transition-colors"
        >
          Cerrar
        </button>
      </div>
    </div>
  );
}