import { Link } from "react-router-dom";
import SiteHeader from "@/components/feature/SiteHeader";
import SiteFooter from "@/components/feature/SiteFooter";
import { ArrowLeft } from "lucide-react";

export default function PrivacyPage() {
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
              Politica de privacidad
            </h1>
            <p className="text-sm text-muted-foreground mb-8">
              Ultima actualizacion: 15 de mayo de 2026
            </p>

            <div className="space-y-6 text-sm text-foreground/80 leading-relaxed">
              <section>
                <h2 className="text-base font-semibold text-foreground mb-2">
                  1. Informacion que recopilamos
                </h2>
                <p>
                  Recopilamos informacion que nos proporcionas directamente al
                  crear una cuenta: nombre, direccion de correo electronico y
                  contraseña. Tambien recopilamos datos de uso de la plataforma
                  para mejorar la experiencia.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-foreground mb-2">
                  2. Uso de la informacion
                </h2>
                <p>
                  Utilizamos tu informacion para: proporcionar y mantener el
                  servicio, procesar pagos, enviar notificaciones relevantes,
                  mejorar nuestro contenido y ofrecer soporte al cliente.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-foreground mb-2">
                  3. Cookies
                </h2>
                <p>
                  Utilizamos cookies y tecnologias similares para recordar tus
                  preferencias, mantener tu sesion activa y analizar el uso de
                  la plataforma. Podes gestionar las cookies desde la
                  configuracion de tu navegador.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-foreground mb-2">
                  4. Compartir informacion
                </h2>
                <p>
                  No vendemos ni compartimos tu informacion personal con
                  terceros, excepto cuando sea necesario para proporcionar el
                  servicio (procesadores de pago, hosting) o cuando la ley lo
                  exija.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-foreground mb-2">
                  5. Seguridad
                </h2>
                <p>
                  Implementamos medidas de seguridad tecnicas y organizativas
                  para proteger tu informacion. Sin embargo, ningun sistema es
                  completamente seguro y no podemos garantizar la seguridad
                  absoluta de los datos.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-foreground mb-2">
                  6. Tus derechos
                </h2>
                <p>
                  Tenes derecho a acceder, rectificar, eliminar o limitar el
                  tratamiento de tus datos personales. Para ejercer estos
                  derechos, contactanos a{" "}
                  <a
                    href="mailto:hola@bodybymillie.com"
                    className="text-brand-coral hover:underline"
                  >
                    hola@bodybymillie.com
                  </a>
                  .
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-foreground mb-2">
                  7. Cambios en la politica
                </h2>
                <p>
                  Podemos actualizar esta politica periodicamente. Te
                  notificaremos sobre cambios significativos via email o mediante
                  un aviso en la plataforma.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-foreground mb-2">
                  8. Contacto
                </h2>
                <p>
                  Para cualquier consulta sobre privacidad, escribinos a{" "}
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