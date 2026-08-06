import Image from "next/image";
import Link from "next/link";

/**
 * Logo officiel Karao'van (public/images/logo-karaovan-navbar.png), recadré
 * sur le bandeau monuments + wordmark + micro à partir du visuel complet
 * (public/images/logo-karaovan.png) et détouré (fond rendu transparent :
 * le fichier fourni n'avait pas de canal alpha). Le visuel complet reste
 * disponible pour un usage ailleurs sur le site (ex. footer, section dédiée).
 */
export default function Logo({
  className = "",
  onClick,
}: {
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href="#accueil"
      onClick={onClick}
      aria-label="Karao'van — retour à l'accueil"
      className={`flex shrink-0 items-center ${className}`}
    >
      <Image
        src="/images/logo-karaovan-navbar.png"
        alt="Karao'van"
        width={1010}
        height={515}
        priority
        className="h-12 w-auto sm:h-16 lg:h-20 lg:w-[300px] lg:object-cover lg:object-center"
      />
    </Link>
  );
}
