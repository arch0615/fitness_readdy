import { Link } from "react-router-dom";
import SiteHeader from "@/components/feature/SiteHeader";
import SiteFooter from "@/components/feature/SiteFooter";
import { ArrowLeft } from "lucide-react";

export default function CookiesPage() {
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
              Politica de cookies
            </h1>
            <p className="text-sm text-muted-foreground mb-8">
              Ultima actualizacion: 15 de mayo de 2026
            </p>

            <div className="space-y-6 text-sm text-foreground/80 leading-relaxed">
              <section>
                <h2 className="text-base font-semibold text-foreground mb-2">
                  1. Que son las cookies
                </h2>
                <p>
                  Las cookies son pequeños archivos de texto que se almacenan en
                  tu dispositivo cuando visitas un sitio web. Nos ayudan a
                  recordar tus preferencias y a entender como usas nuestra
                  plataforma.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-foreground mb-2">
                  2. Tipos de cookies que utilizamos
                </h2>
                <ul className="list-disc list-inside space-y-1 mt-2">
                  <li>
                    <strong className="text-foreground">
                      Cookies esenciales:
                    </strong>{" "}
                    Necesarias para el funcionamiento basico de la plataforma,
                    como mantener tu sesion iniciada.
                  </li>
                  <li>
                    <strong className="text-foreground">
                      Cookies de preferencias:
                    </strong>{" "}
                    Permiten recordar tus elecciones, como el idioma o la
                    configuracion de privacidad.
                  </li>
                  <li>
                    <strong className="text-foreground">
                      Cookies analiticas:
                    </strong>{" "}
                    Nos ayudan a comprender como interactuan los usuarios con la
                    plataforma para mejorarla.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-base font-semibold text-foreground mb-2">
                  3. Como gestionar las cookies
                </h2>
                <p>
                  Podes controlar y eliminar las cookies a traves de la
                  configuracion de tu navegador. Ten en cuenta que desactivar
                  ciertas cookies puede afectar el funcionamiento de la
                  plataforma.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-foreground mb-2">
                  4. Cookies de terceros
                </h2>
                <p>
                  Actualmente no utilizamos cookies de terceros para publicidad
                  ni seguimiento. Las unicas cookies externas son las
                  estrictamente necesarias para el procesamiento de pagos, bajo
                  las politicas de privacidad de nuestros proveedores.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-foreground mb-2">
                  5. Cambios en la politica
                </h2>
                <p>
                  Podemos actualizar esta politica de cookies en cualquier
                  momento. Te recomendamos revisarla periodicamente.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-foreground mb-2">
                  6. Contacto
                </h2>
                <p>
                  Para consultas sobre nuestra politica de cookies, escribinos
                  a{" "}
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