import Image from "next/image";
import Button from "./ui/Button";
import { CalendarIcon, PlayIcon, WaveformIcon, ArrowRightIcon } from "./ui/icons";
import { HERO, SITE, whatsappLink } from "@/lib/data";

const heroFeatures = [
  "Karaoké haute qualité",
  "Ambiance VIP",
  "Tour de Paris",
  "Jusqu'à 6 personnes",
];

export default function Hero() {
  return (
    <section
      id="accueil"
      className="hero-shell relative isolate flex min-h-[calc(100svh-5rem)] flex-col justify-center overflow-hidden pt-24 sm:min-h-[calc(100svh-5rem)] lg:min-h-[calc(100svh-5rem)] lg:pt-24"
    >
      <div className="absolute inset-0 -z-20 bg-noir" />
      <div className="hero-atmosphere absolute inset-0 -z-10" aria-hidden="true" />

      <div className="absolute inset-y-0 right-0 -z-10 w-full lg:w-[64%]" aria-hidden="true">
        <Image
          src="/images/hero-clean.jpg"
          alt="Van Karao'van roulant de nuit devant la Tour Eiffel, ambiance néon cyan et violette"
          fill
          priority
          sizes="(min-width: 1024px) 72vw, 100vw"
          className="object-cover object-[66%_center] lg:object-[center_center]"
          style={{ transform: "scale(0.9)", transformOrigin: "right center" }}
        />
      </div>
      <div className="hero-image-fade absolute inset-0 -z-10" aria-hidden="true" />
      <div className="hero-bottom-fade absolute inset-0 -z-10" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex w-full max-w-none flex-col gap-10 px-6 pb-20 sm:px-8 lg:flex-row lg:items-center lg:gap-6 lg:px-16 lg:pb-24">
        <div className="flex w-full max-w-2xl flex-col items-start lg:w-[54%]">
          <span className="hero-kicker animate-rise inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-blanc sm:text-xs">
            <WaveformIcon className="h-4 w-4 text-or" aria-hidden="true" />
            {HERO.kicker}
          </span>

          <h1
            className="animate-rise mt-5 max-w-[680px] font-sans text-[2.5rem] font-extrabold leading-[1.03] tracking-[-0.06em] text-blanc sm:text-6xl lg:text-[clamp(3.25rem,4.6vw,4.75rem)]"
            style={{ animationDelay: "0.08s" }}
          >
            <span className="block">{HERO.titleLine1}</span>
            <span className="hero-title-gradient hero-title-glow block">{HERO.titleLine2}</span>
          </h1>

          <span
            className="hero-title-underline animate-rise mt-4 block h-1 w-40 rounded-full sm:w-56"
            style={{ animationDelay: "0.14s" }}
            aria-hidden="true"
          />

          <p
            className="animate-rise mt-5 max-w-[560px] text-sm leading-relaxed text-blanc-soft sm:text-base lg:text-lg"
            style={{ animationDelay: "0.2s" }}
          >
            {HERO.subtitle}
          </p>

          <div
            className="animate-rise mt-6 flex w-full max-w-2xl flex-wrap gap-2"
            style={{ animationDelay: "0.26s" }}
            aria-label="Les points forts de Karao'van"
          >
            {heroFeatures.map((feature) => (
              <span
                key={feature}
                className="whitespace-nowrap rounded-full border border-blanc/25 bg-noir/20 px-3 py-1.5 text-[10px] font-medium text-blanc-soft backdrop-blur-sm sm:px-3.5 sm:text-[11px]"
              >
                {feature}
              </span>
            ))}
          </div>

          <div
            className="animate-rise mt-9 flex flex-wrap items-start gap-4"
            style={{ animationDelay: "0.34s" }}
          >
            <div className="flex flex-col items-start gap-2">
              <Button
                href={whatsappLink(`Bonjour, je souhaite réserver ${SITE.name}`)}
                external
                icon={<CalendarIcon className="h-5 w-5" aria-hidden="true" />}
                trailingIcon={<ArrowRightIcon className="h-5 w-5" aria-hidden="true" />}
                className="!px-7 !py-4 !text-sm sm:!px-9 sm:!text-base"
              >
                Réserver maintenant
              </Button>
              <span className="pl-1 text-xs text-blanc-soft/75">Dès 30€ / personne</span>
            </div>
            <Button href="#galerie" variant="outline" icon={<PlayIcon className="h-5 w-5" aria-hidden="true" />} className="!px-6 !py-4 !text-sm sm:!text-base">
              Voir la vidéo
            </Button>
          </div>
        </div>
      </div>

    </section>
  );
}
