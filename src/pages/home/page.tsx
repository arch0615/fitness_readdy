import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  PlayCircle,
  ChevronLeft,
  ChevronRight,
  Star,
  Quote,
  ListVideo,
  Play,
  Clock,
  Heart,
} from "lucide-react";
import SiteHeader from "@/components/feature/SiteHeader";
import SiteFooter from "@/components/feature/SiteFooter";
import ClassCard from "@/components/ClassCard";
import { categories, classes, faqItems, testimonials, playlists } from "@/mocks/home";

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const featuredClasses = classes.slice(0, 4);

  const nextTestimonial = () =>
    setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
  const prevTestimonial = () =>
    setTestimonialIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      {/* §1 HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-ink-hero texture-grain animate-gradient-drift">
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/50 z-[2]" />

        {/* Video Background */}
        <video
          className="absolute inset-0 w-full h-full object-cover z-[1]"
          autoPlay
          muted
          loop
          playsInline
          poster="https://readdy.ai/api/search-image?query=Cinematic%20fitness%20class%20scene%20woman%20training%20in%20dark%20moody%20studio%20with%20warm%20coral%20amber%20light%20streaks%20atmospheric%20bokeh%20premium%20feminine%20fitness%20brand%20aesthetic%20dramatic%20warm%20tones%20no%20people%20abstract%20motion%20blur%20background&width=1920&height=1080&seq=herovidposter1&orientation=landscape"
        >
          <source
            src="https://videos.pexels.com/video-files/5319087/5319087-uhd_2560_1440_30fps.mp4"
            type="video/mp4"
          />
        </video>

        <div className="absolute inset-0 bg-gradient-to-b from-brand-plum/30 via-transparent to-brand-plum/50 z-[2]" />

        <div className="relative z-10 container mx-auto px-4 text-center pt-24 pb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-coral/15 border border-brand-coral/20 mb-8">
            <Sparkles className="w-4 h-4 text-brand-coral" />
            <span className="text-[10px] uppercase font-bold tracking-widest text-brand-coral">
              Tu Netflix de fitness
            </span>
          </div>

          <h1 className="text-display-tight text-5xl sm:text-7xl md:text-8xl xl:text-9xl text-white leading-none mb-2">
            ENTRENAMIENTO
          </h1>
          <h1 className="text-display-tight text-5xl sm:text-7xl md:text-8xl xl:text-9xl text-gradient-sunset leading-none mb-2">
            QUE SE ADAPTA
          </h1>
          <h1 className="text-display-tight text-5xl sm:text-7xl md:text-8xl xl:text-9xl text-stroke-white leading-none mb-8">
            A VOS.
          </h1>

          <p className="max-w-xl mx-auto text-base md:text-lg text-white/70 mb-10">
            Flexibilidad, movilidad, fuerza y entrenamiento — clases grabadas,
            listas cuando vos quieras, donde vos quieras.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/membresia"
              className="bg-sunset text-white px-8 py-4 rounded-xl font-bold uppercase tracking-wider text-sm shadow-glow-coral hover:-translate-y-0.5 transition-all whitespace-nowrap"
            >
              Ver planes
            </Link>
            <Link
              to="/login"
              className="px-8 py-4 rounded-xl font-bold uppercase tracking-wider text-sm border border-white/30 text-white hover:bg-white/10 transition-all whitespace-nowrap"
            >
              Ya soy miembro
            </Link>
          </div>
        </div>
      </section>

      {/* HERO VIDEO PROMO */}
      <section className="relative py-16 md:py-24 bg-ink-hero overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="relative max-w-5xl mx-auto rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-brand-plum/20">
            <div className="aspect-video bg-black relative">
              <video
                className="w-full h-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                poster="https://readdy.ai/api/search-image?query=Cinematic%20fitness%20class%20scene%2C%20woman%20doing%20pilates%20in%20warm%20studio%20with%20coral%20and%20amber%20lighting%2C%20soft%20bokeh%20background%2C%20premium%20feminine%20aesthetic%2C%20motion%20blur%2C%20dramatic%20warm%20tones%2C%20professional%20photography&width=1280&height=720&seq=videoposter1&orientation=landscape"
              >
                <source
                  src="https://videos.pexels.com/video-files/5319087/5319087-uhd_2560_1440_30fps.mp4"
                  type="video/mp4"
                />
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10">
                <span className="inline-block text-[10px] uppercase font-bold tracking-widest text-brand-coral mb-2">
                  Conocé la experiencia
                </span>
                <p className="text-white font-semibold text-lg md:text-2xl max-w-md">
                  Clases que se sienten como vos: intensas, divertidas, reales.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS CAROUSEL */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-[#0d0d0d] to-background overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-16">
            <span className="inline-block text-[10px] uppercase font-bold tracking-widest text-brand-coral mb-3">
              Comunidad
            </span>
            <h2 className="text-display text-3xl sm:text-4xl md:text-5xl text-white">
              Lo que dicen nuestras chicas
            </h2>
          </div>

          <div className="max-w-4xl mx-auto relative">
            {/* Cards */}
            <div className="relative overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${testimonialIndex * 100}%)` }}
              >
                {testimonials.map((t) => (
                  <div
                    key={t.id}
                    className="w-full shrink-0 px-2 md:px-8"
                  >
                    <div className="bg-card/80 backdrop-blur-sm border border-white/10 rounded-3xl p-8 md:p-12 text-center relative hover:-translate-y-1 hover:border-brand-coral/30 hover:shadow-2xl hover:shadow-brand-coral/10 hover:bg-card/95 transition-all duration-300 cursor-default">
                      <Quote className="w-8 h-8 text-brand-coral/30 absolute top-6 left-6" />

                      {/* User info + rating at top */}
                      <div className="flex flex-col items-center mb-6">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-coral to-brand-amber flex items-center justify-center text-white font-bold text-lg mb-3">
                          {t.initial}
                        </div>
                        <div className="text-center mb-2">
                          <p className="font-semibold text-foreground text-sm">
                            {t.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {t.city}
                          </p>
                        </div>
                        <div className="flex justify-center gap-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className="w-5 h-5 text-brand-amber fill-brand-amber"
                            />
                          ))}
                        </div>
                      </div>

                      {/* Feedback at bottom */}
                      <p className="text-lg md:text-xl text-foreground/90 leading-relaxed max-w-2xl mx-auto">
                        "{t.text}"
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Arrows */}
            <button
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-6 w-10 h-10 md:w-12 md:h-12 rounded-full bg-black/40 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-black/60 hover:border-brand-coral/50 transition-all cursor-pointer"
              aria-label="Anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-6 w-10 h-10 md:w-12 md:h-12 rounded-full bg-black/40 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-black/60 hover:border-brand-coral/50 transition-all cursor-pointer"
              aria-label="Siguiente"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setTestimonialIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === testimonialIndex
                      ? "w-8 bg-brand-coral"
                      : "w-2 bg-white/20 hover:bg-white/40"
                  }`}
                  aria-label={`Ir al testimonio ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* §4 FEATURED CLASSES */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-10 md:mb-14">
            <div>
              <span className="inline-block text-[10px] uppercase font-bold tracking-widest text-brand-coral mb-3">
                Una probadita
              </span>
              <h2 className="text-display text-3xl sm:text-4xl text-foreground">
                Algunas clases de la biblioteca
              </h2>
            </div>
            <Link
              to="/app/clases"
              className="hidden sm:flex items-center gap-2 text-sm font-medium text-brand-coral hover:gap-3 transition-all whitespace-nowrap"
            >
              Ver todo
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {featuredClasses.map((cls) => (
              <ClassCard key={cls.id} {...cls} />
            ))}
          </div>

          <div className="sm:hidden mt-8 text-center">
            <Link
              to="/app/clases"
              className="inline-flex items-center gap-2 text-sm font-medium text-brand-coral"
            >
              Ver todo
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED PLAYLISTS */}
      <section className="py-16 md:py-24 bg-accent/30">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-10 md:mb-14">
            <div>
              <span className="inline-block text-[10px] uppercase font-bold tracking-widest text-brand-coral mb-3">
                Colecciones
              </span>
              <h2 className="text-display text-3xl sm:text-4xl text-foreground">
                Playlists armadas para vos
              </h2>
            </div>
            <Link
              to="/app/listas"
              className="hidden sm:flex items-center gap-2 text-sm font-medium text-brand-coral hover:gap-3 transition-all whitespace-nowrap"
            >
              Ver todas
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            {playlists.map((pl) => (
              <Link
                key={pl.id}
                to={`/app/listas/${pl.id}`}
                className="group relative rounded-3xl overflow-hidden bg-black border border-white/5 hover:border-white/15 transition-all duration-300"
              >
                <div className="aspect-[16/10] relative">
                  <img
                    src={pl.cover}
                    alt={pl.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                  {/* Play overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center">
                      <Play className="w-7 h-7 text-white fill-white" />
                    </div>
                  </div>

                  {/* Bottom content */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 md:p-7">
                    <div
                      className="w-1 h-8 rounded-full absolute left-0 top-5 md:top-7"
                      style={{ backgroundColor: pl.color }}
                    />
                    <div className="pl-4">
                      <h3 className="font-bold text-lg md:text-xl text-white mb-1">
                        {pl.title}
                      </h3>
                      <p className="text-sm text-white/60 mb-3">
                        {pl.tagline}
                      </p>
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center gap-1.5 text-xs text-white/50 bg-white/10 px-2.5 py-1 rounded-full">
                          <ListVideo className="w-3.5 h-3.5" />
                          {pl.classCount} clases
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs text-white/50 bg-white/10 px-2.5 py-1 rounded-full">
                          <Clock className="w-3.5 h-3.5" />
                          {pl.totalMinutes} min
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="sm:hidden mt-8 text-center">
            <Link
              to="/app/listas"
              className="inline-flex items-center gap-2 text-sm font-medium text-brand-coral"
            >
              Ver todas
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* §5 HOW IT WORKS */}
      <section className="py-16 md:py-24 bg-accent/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-16">
            <span className="inline-block text-[10px] uppercase font-bold tracking-widest text-brand-coral mb-3">
              Como funciona
            </span>
            <h2 className="text-display text-3xl sm:text-4xl md:text-5xl text-foreground">
              Empeza en 3 pasos
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-card border border-border rounded-3xl p-8 md:p-12">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
                {[
                  {
                    step: "1",
                    title: "Elegi tu plan",
                    desc: "Mensual, trimestral o anual. Todos con acceso completo.",
                  },
                  {
                    step: "2",
                    title: "Crea tu cuenta",
                    desc: "Registrate en menos de un minuto y verifica tu email.",
                  },
                  {
                    step: "3",
                    title: "Entrenamos",
                    desc: "Acceso inmediato a toda la biblioteca de clases.",
                  },
                ].map((item) => (
                  <div key={item.step} className="text-center">
                    <div className="w-14 h-14 rounded-full bg-brand-coral/10 flex items-center justify-center mx-auto mb-5">
                      <span className="text-display text-xl text-brand-coral">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="font-bold text-lg text-foreground mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-10 text-center">
                <Link
                  to="/membresia"
                  className="inline-block bg-sunset text-white px-8 py-4 rounded-xl font-bold uppercase tracking-wider text-sm shadow-glow-coral hover:-translate-y-0.5 transition-all whitespace-nowrap"
                >
                  Empezar hoy
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* §6 ABOUT MILAGROS */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center">
            <div className="relative">
              <div className="aspect-square max-w-md mx-auto lg:mx-0 rounded-3xl overflow-hidden bg-gradient-to-br from-brand-coral/20 via-brand-amber/20 to-brand-plum/20">
                <img
                  src="https://readdy.ai/api/search-image?query=Warm%20portrait%20of%20a%20confident%20Argentinian%20fitness%20trainer%20woman%20with%20warm%20smile%2C%20natural%20lighting%2C%20coral%20and%20cream%20tones%2C%20soft%20bokeh%20background%2C%20professional%20but%20approachable%2C%20premium%20feminine%20aesthetic%2C%20warm%20tones&width=600&height=600&seq=millie1&orientation=squarish"
                  alt="Milagros - Body by Millie"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-2xl bg-brand-coral/10 backdrop-blur-sm border border-brand-coral/20 flex items-center justify-center">
                <Heart className="w-10 h-10 text-brand-coral" />
              </div>
            </div>

            <div>
              <span className="inline-block text-[10px] uppercase font-bold tracking-widest text-brand-coral mb-3">
                Sobre Milagros
              </span>
              <h2 className="text-display text-3xl sm:text-4xl text-foreground mb-6">
                Te acompano en cada clase.
              </h2>
              <p className="text-base text-muted-foreground mb-6 leading-relaxed">
                Soy Millie, entrenadora argentina apasionada por hacer que el
                fitness sea accesible, divertido y sostenible. Cree Body by
                Millie porque creo que todas merecemos sentirnos fuertes y
                comodas en nuestro propio cuerpo.
              </p>
              <ul className="space-y-3">
                {[
                  "Mas de 8 anos de experiencia en entrenamiento funcional",
                  "Especializada en movilidad y fuerza para mujeres",
                  "Certificada en entrenamiento personal y nutricion deportiva",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-brand-coral mt-0.5 shrink-0" />
                    <span className="text-sm text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* §7 FAQ */}
      <section className="py-16 md:py-24 bg-accent/30">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-12 md:mb-16">
            <span className="inline-block text-[10px] uppercase font-bold tracking-widest text-brand-coral mb-3">
              Preguntas frecuentes
            </span>
            <h2 className="text-display text-3xl sm:text-4xl text-foreground">
              Todo lo que necesitas saber
            </h2>
          </div>

          <div className="space-y-3">
            {faqItems.map((item, idx) => (
              <div
                key={idx}
                className="bg-card border border-border rounded-2xl overflow-hidden hover:border-brand-coral/20 transition-colors duration-300"
              >
                <button
                  className="w-full flex items-center justify-between p-5 md:p-6 text-left group"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                >
                  <span className="font-semibold text-foreground text-sm md:text-base pr-4 group-hover:text-brand-coral transition-colors duration-300">
                    {item.question}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center shrink-0 group-hover:bg-brand-coral/10 transition-colors duration-300">
                    {openFaq === idx ? (
                      <ChevronUp className="w-5 h-5 text-brand-coral" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-muted-foreground group-hover:text-brand-coral transition-colors duration-300" />
                    )}
                  </div>
                </button>
                {openFaq === idx && (
                  <div className="px-5 md:px-6 pb-5 md:pb-6">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* §8 FINAL CTA */}
      <section className="py-20 md:py-32 bg-plum-hero texture-grain relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-plum/40 via-transparent to-brand-plum/60" />
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h2 className="text-display-tight text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white mb-6">
            Lista para empezar?
          </h2>
          <p className="max-w-lg mx-auto text-base md:text-lg text-white/60 mb-10">
            Unite a miles de mujeres que ya entrenan con Body by Millie. Tu
            primer clase te espera.
          </p>
          <Link
            to="/membresia"
            className="inline-block bg-sunset text-white px-10 py-5 rounded-xl font-bold uppercase tracking-wider text-sm shadow-glow-coral hover:-translate-y-0.5 transition-all whitespace-nowrap"
          >
            Ver planes de membresia
          </Link>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}