export const SITE = {
  name: "Karao'van",
  tagline: "Le premier karaoké VIP ambulant à Paris",
  // TODO: remplacer par le vrai numéro WhatsApp de Karao'van (format international, sans "+" ni espaces)
  whatsappNumber: "33600000000",
  serviceArea: "Départ Arc de Triomphe, Paris",
};

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${SITE.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const NAV_LINKS = [
  { label: "Le concept", href: "#concept" },
  { label: "Tarifs", href: "#tarifs" },
  { label: "Galerie", href: "#galerie" },
  { label: "Avis", href: "#avis" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const HERO = {
  kicker: "Karaoké VIP ambulant · Départ Arc de Triomphe",
  titleLine1: "Vivez le karaoké",
  titleLine2: "comme jamais vécu.",
  subtitle:
    "Montez à bord de notre van Mercedes VIP et chantez vos titres préférés à travers les plus beaux monuments de Paris. Une expérience unique, festive et inoubliable.",
  badges: ["Karaoké haute qualité", "Ambiance VIP", "Tour de Paris", "Jusqu'à 6 personnes"],
};

export const CONCEPT = {
  kicker: "Le concept",
  title: "Montez à bord. Chantez. Paris devient votre scène.",
  paragraph:
    "Rendez-vous au pied de l'Arc de Triomphe. Montez à bord d'un Mercedes Classe V privatisé et chantez vos titres préférés au fil d'un itinéraire unique à travers les plus beaux monuments de Paris. Plus qu'une location : une expérience immersive à vivre entre proches.",
  photoCaption: "Mercedes Classe V · Départ Arc de Triomphe",
};

export const CONCEPT_HIGHLIGHTS = [
  {
    icon: "mapPin",
    title: "Départ Arc de Triomphe",
    desc: "Rendez-vous au pied de l'un des monuments les plus iconiques de Paris.",
  },
  {
    icon: "car",
    title: "Mercedes Classe V VIP",
    desc: "Cabine cuir, éclairage d'ambiance et insonorisation haut de gamme.",
  },
  {
    icon: "route",
    title: "Itinéraire monuments emblématiques",
    desc: "Un parcours pensé pour longer les plus beaux monuments de la capitale.",
  },
  {
    icon: "mic",
    title: "Micros professionnels",
    desc: "Un système son et micros de qualité studio, pour une expérience club.",
  },
  {
    icon: "light",
    title: "Ambiance immersive",
    desc: "Lumières, playlist et mise en scène pensées pour l'effet waouh.",
  },
  {
    icon: "users",
    title: "Jusqu'à 6 personnes",
    desc: "Une expérience privée, entre proches, pour une heure inoubliable.",
  },
] as const;

export const FEATURES = [
  {
    icon: "sparkle",
    title: "Pas une location. Un spectacle.",
    desc: "Karao'van est mis en scène de A à Z : animation, ambiance et itinéraire pensés pour un effet waouh garanti.",
  },
  {
    icon: "mapPin",
    title: "Paris en toile de fond",
    desc: "Chantez pendant que les monuments les plus emblématiques de la capitale défilent devant vous.",
  },
  {
    icon: "light",
    title: "Sous un ciel étoilé",
    desc: "Éclairages d'ambiance et plafond étoilé transforment la cabine en véritable scène de club privé.",
  },
  {
    icon: "screen",
    title: "Chaque parole, à l'écran",
    desc: "Un écran karaoké avec paroles synchronisées, pour chanter sans hésiter sur vos titres préférés.",
  },
  {
    icon: "mic",
    title: "Son de qualité studio",
    desc: "Système audio et micros professionnels, calibrés pour une immersion totale dès les premières notes.",
  },
  {
    icon: "shield",
    title: "Une heure, un souvenir",
    desc: "60 minutes intenses, entre proches, pour un moment que vous n'oublierez pas.",
  },
] as const;

export const GALLERY_ITEMS = [
  { icon: "car", label: "Mercedes Classe V", tone: "dark" },
  { icon: "mapPin", label: "Départ Arc de Triomphe", tone: "gold" },
  { icon: "light", label: "Ciel étoilé & lumières", tone: "dark" },
  { icon: "screen", label: "Écran & paroles", tone: "gold" },
  { icon: "route", label: "Itinéraire monuments", tone: "dark" },
  { icon: "sparkle", label: "Cabine VIP", tone: "gold" },
] as const;

export const PRICING_PLANS = [
  {
    name: "Signature",
    price: "À partir de 390€",
    duration: "1h · jusqu'à 6 invités",
    highlighted: false,
    badge: undefined as string | undefined,
    features: [
      "Embarquement Arc de Triomphe",
      "1h de karaoké VIP en Mercedes Classe V",
      "Itinéraire monuments emblématiques de Paris",
      "Écran karaoké avec paroles & micros pro",
    ],
    cta: "Réserver le Signature",
  },
  {
    name: "Prestige",
    price: "À partir de 690€",
    duration: "1h30 · jusqu'à 6 invités",
    highlighted: true,
    badge: "Le plus demandé",
    features: [
      "Embarquement Arc de Triomphe",
      "1h30 de karaoké VIP, itinéraire prolongé",
      "Playlist personnalisée à l'avance",
      "Éclairage d'ambiance & ciel étoilé",
      "Écran karaoké avec paroles & micros pro",
    ],
    cta: "Réserver le Prestige",
  },
  {
    name: "Sur-Mesure",
    price: "Sur devis",
    duration: "Occasion privée ou entreprise",
    highlighted: false,
    badge: undefined as string | undefined,
    features: [
      "Itinéraire et durée personnalisés",
      "Formules EVJF, EVG, anniversaire, entreprise",
      "Plusieurs cabines disponibles sur demande",
      "Coordination dédiée avant l'évènement",
    ],
    cta: "Demander un devis",
  },
] as const;

export const FAQ_ITEMS = [
  {
    q: "Où a lieu le rendez-vous ?",
    a: "Exclusivement au pied de l'Arc de Triomphe, à Paris. C'est le point de départ de votre itinéraire karaoké à travers les plus beaux monuments de la capitale.",
  },
  {
    q: "Combien de temps dure l'expérience ?",
    a: "Une heure intense, embarquement et itinéraire compris — pensée comme un spectacle, pas comme un simple trajet.",
  },
  {
    q: "Combien de personnes peuvent monter à bord ?",
    a: "La cabine Mercedes Classe V VIP accueille jusqu'à 6 invités, pour une expérience privée et intimiste.",
  },
  {
    q: "Peut-on choisir les chansons ?",
    a: "Bien sûr. L'écran karaoké affiche les paroles en temps réel sur un large répertoire FR & International — envoyez-nous vos titres favoris à l'avance.",
  },
  {
    q: "Comment se déroule la réservation ?",
    a: "Tout se fait sur WhatsApp : indiquez-nous la date et le nombre d'invités, nous confirmons la disponibilité sous 24h.",
  },
  {
    q: "Un acompte est-il demandé ?",
    a: "Oui, un acompte confirme votre réservation ; le solde est réglé le jour de l'expérience.",
  },
  {
    q: "Karao'van convient-il aux entreprises et occasions privées ?",
    a: "Oui — anniversaires, EVJF, EVG, séminaires : chaque itinéraire peut être personnalisé sur devis pour votre occasion.",
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "Une soirée EVJF inoubliable, on a chanté juste devant la Tour Eiffel ! Le van est magnifique et le son est bluffant.",
    name: "Camille R.",
    context: "EVJF",
  },
  {
    quote:
      "On a réservé Karao'van pour un anniversaire surprise, l'effet waouh était total. Service impeccable du début à la fin.",
    name: "Thomas L.",
    context: "Anniversaire",
  },
  {
    quote:
      "Utilisé pour notre after work d'entreprise, tout le monde en parle encore. Une expérience premium et hyper bien organisée.",
    name: "Sarah M.",
    context: "Évènement d'entreprise",
  },
] as const;
