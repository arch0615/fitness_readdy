import { Link } from "react-router-dom";
import SiteHeader from "@/components/feature/SiteHeader";
import SiteFooter from "@/components/feature/SiteFooter";
import { ArrowLeft } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <main className="pt-24 md:pt-28 pb-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver al inicio
          </Link>

          <div className="bg-card border border-border rounded-2xl p-6 md:p-10">
            <h1 className="text-display text-2xl sm:text-3xl text-foreground mb-2">
              Terminos y condiciones
            </h1>
            <p className="text-sm text-muted-foreground mb-8">
              Ultima actualizacion: 15 de mayo de 2026
            </p>

            <div className="space-y-6 text-sm text-foreground/80 leading-relaxed">
              <section>
                <h2 className="text-base font-semibold text-foreground mb-2">
                  1. Aceptacion de los terminos
                </h2>
                <p>
                  Al acceder y utilizar la plataforma Body by Millie, aceptas
                  quedar vinculado por estos terminos y condiciones. Si no
                  aceptas alguna parte de estos terminos, no deberas utilizar
                  nuestros servicios.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-foreground mb-2">
                  2. Descripcion del servicio
                </h2>
                <p>
                  Body by Millie es una plataforma de membresia que ofrece
                  contenido de fitness on-demand, incluyendo clases de
                  flexibilidad, movilidad, fuerza y entrenamiento. El acceso al
                  contenido esta sujeto a una suscripcion activa.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-foreground mb-2">
                  3. Membresia y pagos
                </h2>
                <p>
                  Las membresias se facturan segun el plan seleccionado (mensual,
                  trimestral o anual). Los pagos se procesan de forma recurrente
                  hasta que se cancele la suscripcion. Podes cancelar en
                  cualquier momento desde tu cuenta.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-foreground mb-2">
                  4. Uso permitido
                </h2>
                <p>
                  El contenido de Body by Millie es para uso personal y no
                  comercial. No esta permitido descargar, distribuir, reproducir,
                  modificar o crear trabajos derivados del contenido sin
                  autorizacion expresa.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-foreground mb-2">
                  5. Salud y seguridad
                </h2>
                <p>
                  Antes de comenzar cualquier programa de ejercicios, te
                  recomendamos consultar con un profesional de la salud. Body by
                  Millie no se hace responsable por lesiones derivadas del uso del
                  contenido. Entrenas bajo tu propio riesgo.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-foreground mb-2">
                  6. Cancelacion
                </h2>
                <p>
                  Podes cancelar tu suscripcion en cualquier momento desde la
                  seccion de suscripcion en tu perfil. La cancelacion sera
                  efectiva al final del periodo de facturacion actual.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-foreground mb-2">
                  7. Modificaciones
                </h2>
                <p>
                  Nos reservamos el derecho de modificar estos terminos en
                  cualquier momento. Los cambios seran efectivos al ser publicados
                  en esta pagina. El uso continuo de la plataforma constituye
                  aceptacion de los terminos modificados.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-foreground mb-2">
                  8. Contacto
                </h2>
                <p>
                  Para consultas sobre estos terminos, contactanos en{" "}
                  <a
                    href="mailto:hola@bodybymillie.com"
                    className="text-brand-coral hover:underline"
                  >
                    hola@bodybymillie.com
                  </a>
                  .
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}