import Image from "next/image";
import Button from "./ui/Button";
import { PlayIcon, SparkleIcon, WhatsAppIcon } from "./ui/icons";
import { HERO, SITE, whatsappLink } from "@/lib/data";

/**
 * public/images/hero-clean.jpg sert UNIQUEMENT de référence visuelle (van,
 * Tour Eiffel, lumières, notes de musique) — aucun texte, logo, bouton ou
 * menu n'y est peint. Tout le contenu du hero est du vrai HTML.
 *
 * Colonne de texte : ~45% de large, marge gauche ~6vw, contrainte à une
 * largeur max de 650px (titre) / 560px (texte), pour ne jamais empiéter
 * sur le panneau image ancré à droite (qui ne devient visible qu'à partir
 * de ~58% de la largeur de l'écran, avec une marge de sécurité).
 */
export default function Hero() {
  return (
    <section id="accueil" className="relative flex min-h-[820px] h-screen items-center bg-noir">
      {/* Halo d'ambiance générale : cyan + violet, discret, derrière tout le reste */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_68%_45%,rgba(31,217,250,0.14),transparent_55%),radial-gradient(ellipse_at_78%_65%,rgba(133,36,250,0.12),transparent_55%)]" />
      </div>

      {/* CALQUE 1 — image, z-index 1, cadrage/taille/position du van inchangés */}
      <div className="absolute inset-y-0 right-0 z-[1] w-full overflow-hidden sm:w-[79%] lg:w-[65%]">
        <Image
          src="/images/hero-clean.jpg"
          alt="Van Karao'van roulant de nuit devant la Tour Eiffel, ambiance néon cyan et violette"
          fill
          priority
          sizes="(min-width: 640px) 61vw, 100vw"
          className="object-contain"
          style={{ objectPosition: "center center", transform: "translateY(-40px)" }}
        />
      </div>

      {/*
        CALQUE 2 — overlay dégradé bleu nuit, opaque à gauche puis transparent,
        au-dessus de l'image mais sous le texte. Pas de mask-image : un simple
        calque avec background en dégradé, garanti fiable dans tous les
        navigateurs. Couvre 100% du Hero (pas seulement la zone de l'image),
        donc les % du dégradé correspondent exactement à la largeur réelle du
        Hero, comme demandé.
      */}
      <div
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background:
            "linear-gradient(90deg, #07132f 0%, #07132f 25%, rgba(7,19,47,0.98) 35%, rgba(7,19,47,0.92) 43%, rgba(7,19,47,0.70) 51%, rgba(7,19,47,0.35) 60%, rgba(7,19,47,0.08) 70%, transparent 78%)",
        }}
      />

      {/* Voile mobile uniquement : renforcement pour petits écrans, même z-index que le calque 2 */}
      <div className="absolute inset-0 z-[2] bg-noir/68 sm:hidden" />

      {/* Vignette basse uniquement : plus d'assombrissement en haut, la Tour Eiffel reste visible jusqu'au sommet */}
      <div className="absolute inset-0 z-[2] bg-gradient-to-t from-noir via-transparent to-transparent" />

      {/* CALQUE 3 — texte, boutons, badges, z-index 10 */}
      <div className="relative z-10 flex w-full flex-col items-start gap-6 px-6 sm:w-[62%] sm:px-0 sm:ml-[5vw] lg:w-[50%] lg:ml-[6vw]">
        <span className="animate-rise glass flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-or">
          <SparkleIcon className="h-4 w-4" />
          {HERO.kicker}
        </span>

        <h1
          style={{ animationDelay: "0.08s" }}
          className="animate-rise max-w-[720px] font-heading text-4xl font-black leading-[0.98] tracking-tight sm:text-5xl lg:text-[58px]"
        >
          <span className="block whitespace-nowrap text-blanc">{HERO.titleLine1}</span>
          <span className="hero-title-gradient hero-title-glow block whitespace-nowrap">{HERO.titleLine2}</span>
        </h1>

        <span
          className="hero-title-underline animate-rise block h-[3px] w-36 rounded-full sm:w-44"
          style={{ animationDelay: "0.14s" }}
        />

        <p
          style={{ animationDelay: "0.18s" }}
          className="animate-rise max-w-[560px] text-[17px] leading-relaxed text-blanc-soft/90 sm:text-[19px]"
        >
          {HERO.subtitle}
        </p>

        <div style={{ animationDelay: "0.26s" }} className="animate-rise flex flex-wrap items-center gap-3">
          {HERO.badges.map((badge) => (
            <span
              key={badge}
              className="glass rounded-full px-4 py-2 text-xs font-medium tracking-wide text-blanc-soft"
            >
              {badge}
            </span>
          ))}
        </div>

        <div style={{ animationDelay: "0.34s" }} className="animate-rise flex flex-wrap items-start gap-4">
          <div className="flex flex-col items-start gap-1.5">
            <Button
              href={whatsappLink(`Bonjour, je souhaite réserver ${SITE.name} 🎤🚐`)}
              external
              icon={<WhatsAppIcon className="h-4 w-4" />}
              className="!px-9 !py-4 !text-base"
            >
              Réserver maintenant
            </Button>
            <p
              className="pl-1 text-[12px] text-blanc/65"
              style={{ textShadow: "0 1px 6px rgba(5,6,26,0.8)" }}
            >
              Dès 30 € / personne
            </p>
          </div>

          <Button href="#galerie" variant="outline" icon={<PlayIcon className="h-4 w-4" />} className="!py-4">
            Voir la vidéo
          </Button>
        </div>
      </div>
    </section>
  );
}
