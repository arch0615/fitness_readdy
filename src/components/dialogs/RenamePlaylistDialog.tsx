import { useState, useEffect } from "react";
import { Pencil } from "lucide-react";

interface RenamePlaylistDialogProps {
  open: boolean;
  onClose: () => void;
  onSave: (name: string, description?: string) => void;
  currentName: string;
  currentDescription?: string;
}

export default function RenamePlaylistDialog({
  open,
  onClose,
  onSave,
  currentName,
  currentDescription = "",
}: RenamePlaylistDialogProps) {
  const [name, setName] = useState(currentName);
  const [description, setDescription] = useState(currentDescription);

  useEffect(() => {
    setName(currentName);
    setDescription(currentDescription);
  }, [currentName, currentDescription, open]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSave(name.trim(), description.trim() || undefined);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center px-4">
      <div className="bg-card border border-border rounded-2xl p-6 md:p-8 w-full max-w-md">
        <h2 className="text-display text-xl text-foreground mb-4">
          Renombrar lista
        </h2>
        <form onSubmit={handleSubmit}>
          <label className="block text-sm font-medium text-foreground mb-1.5">
            Nombre
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-brand-coral/40 transition-colors mb-4"
            placeholder="Nombre de la lista"
            autoFocus
            required
          />
          <label className="block text-sm font-medium text-foreground mb-1.5">
            Descripcion (opcional)
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            maxLength={500}
            className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-brand-coral/40 transition-colors resize-none mb-5"
            placeholder="Breve descripcion..."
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
              <Pencil className="w-4 h-4" />
              Guardar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}