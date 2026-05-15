import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

interface TestEmailDialogProps {
  open: boolean;
  onClose: () => void;
  onSend: (email: string) => void;
}

export default function TestEmailDialog({
  open,
  onClose,
  onSend,
}: TestEmailDialogProps) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    onSend(email.trim());
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setEmail("");
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center px-4">
      <div className="bg-card border border-border rounded-2xl p-6 md:p-8 w-full max-w-sm">
        <h2 className="text-display text-sm text-foreground mb-4">
          Enviar email de prueba
        </h2>
        {sent ? (
          <div className="bg-brand-teal/10 border border-brand-teal/20 rounded-xl p-4 flex items-center gap-2 text-brand-teal text-sm font-medium">
            <CheckCircle2 className="w-4 h-4" />
            Email enviado correctamente
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <label className="block text-sm font-medium text-foreground mb-1.5">
              Destinatario
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@email.com"
              className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:border-brand-coral/40 transition-colors mb-5"
              required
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
                <Send className="w-4 h-4" />
                Enviar
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}