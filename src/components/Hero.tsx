import Image from "next/image";
import Button from "./ui/Button";
import {
  ArrowRightIcon,
  EiffelIcon,
  MicIcon,
  MusicIcon,
  PlayIcon,
  StarIcon,
  UsersIcon,
  WaveformIcon,
} from "./ui/icons";
import { HERO } from "@/lib/data";

const heroFeatures = [
  { label: "Karaoké\nhaute qualité", icon: MicIcon },
  { label: "Ambiance\nVIP", icon: StarIcon },
  { label: "Tour\nde Paris", icon: EiffelIcon },
  { label: "Jusqu'à\n6 personnes", icon: UsersIcon },
];

export default function Hero() {
  return (
    <section
      id="accueil"
      className="hero-shell relative isolate flex min-h-[calc(100svh-5rem)] flex-col justify-between overflow-hidden pt-24 sm:min-h-[calc(100svh-5rem)] lg:min-h-[calc(100svh-5rem)] lg:pt-24"
    >
      <div className="absolute inset-0 -z-20 bg-noir" />
      <div className="hero-atmosphere absolute inset-0 -z-10" aria-hidden="true" />

      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <Image
          src="/images/hero-clean.jpg"
          alt="Van Karao'van roulant de nuit devant la Tour Eiffel, ambiance néon cyan et violette"
          fill
          priority
          sizes="(min-width: 1024px) 76vw, 100vw"
          className="object-cover object-[66%_center] lg:object-[right_center]"
          style={{ transform: "translateX(20%) scale(1.1)", transformOrigin: "right center" }}
        />
      </div>
      <div className="hero-image-fade absolute inset-0 -z-10" aria-hidden="true" />
      <div className="hero-bottom-fade absolute inset-0 -z-10" aria-hidden="true" />

      <div className="hero-content relative z-10 mx-auto flex w-full max-w-none flex-col gap-10 px-6 pb-20 sm:px-8 lg:flex-row lg:items-center lg:gap-6 lg:px-16 lg:pb-24">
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
            className="animate-rise mt-7 flex w-full max-w-2xl items-start justify-between gap-3 sm:gap-5"
            style={{ animationDelay: "0.26s" }}
            aria-label="Les points forts de Karao'van"
          >
            {heroFeatures.map(({ label, icon: Icon }) => (
              <div key={label} className="flex min-w-0 flex-1 flex-col items-center gap-2 text-center">
                <span className="hero-feature-icon flex size-14 items-center justify-center rounded-full border-2 text-or sm:size-[68px]">
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <span className="whitespace-pre-line text-[10px] font-semibold leading-tight text-blanc sm:text-xs lg:text-sm">
                  {label}
                </span>
              </div>
            ))}
          </div>

          <div
            className="animate-rise mt-8 flex flex-wrap items-center gap-4"
            style={{ animationDelay: "0.34s" }}
          >
            <Button
              href="#concept"
              icon={<MusicIcon className="h-5 w-5" aria-hidden="true" />}
              trailingIcon={<ArrowRightIcon className="h-5 w-5" aria-hidden="true" />}
              className="!px-7 !py-4 !text-sm sm:!px-9 sm:!text-base"
            >
              Découvrir le concept
            </Button>
            <Button href="#galerie" variant="outline" icon={<PlayIcon className="h-5 w-5" aria-hidden="true" />} className="!px-6 !py-4 !text-sm sm:!text-base">
              Voir la vidéo
            </Button>
          </div>
        </div>
      </div>

      <div className="hero-tagline relative z-10 mx-auto mb-8 flex w-full max-w-5xl items-center justify-center gap-4 px-6 text-center sm:mb-10 sm:gap-8 lg:absolute lg:inset-x-0 lg:bottom-6 lg:mb-0" aria-label="Chantez, riez, profitez">
        <span className="hidden h-px flex-1 bg-gradient-to-r from-transparent to-or/80 sm:block" />
        <div>
          <p className="font-heading text-xs font-bold uppercase tracking-[0.3em] text-blanc sm:text-sm">
            Chantez <span className="text-or">•</span> Riez <span className="text-or">•</span> Profitez
          </p>
          <p className="mt-3 text-[10px] uppercase tracking-[0.25em] text-or sm:text-xs">
            Paris comme vous ne l&apos;avez jamais vécu
          </p>
        </div>
        <span className="hidden h-px flex-1 bg-gradient-to-l from-transparent to-or/80 sm:block" />
      </div>
    </section>
  );
}
