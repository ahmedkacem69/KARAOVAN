import Link from "next/link";
import Container from "./ui/Container";
import Button from "./ui/Button";
import { WhatsAppIcon, MapPinIcon } from "./ui/icons";
import { NAV_LINKS, SITE, whatsappLink } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="relative border-t border-or/10 bg-noir pt-20">
      <Container className="grid gap-12 pb-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex flex-col gap-4">
          <span className="font-display text-2xl font-semibold text-blanc">
            Karao<span className="text-gradient-accent">&apos;van</span>
          </span>
          <p className="max-w-sm text-sm leading-relaxed text-blanc-soft/70">
            Karao&apos;van transforme un Mercedes Classe V en scène de karaoké VIP privatisée. Embarquement
            au pied de l&apos;Arc de Triomphe pour une heure d&apos;itinéraire parmi les plus beaux
            monuments de Paris.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-or">Navigation</span>
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="cursor-pointer text-sm text-blanc-soft/75 transition-colors duration-200 hover:text-or"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-4">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-or">Contact</span>
          <p className="flex items-center gap-2 text-sm text-blanc-soft/75">
            <MapPinIcon className="h-4 w-4 text-or" />
            {SITE.serviceArea}
          </p>
          <Button
            href={whatsappLink(`Bonjour, je souhaite réserver ${SITE.name} 🎤🚐`)}
            external
            variant="outline"
            icon={<WhatsAppIcon className="h-4 w-4" />}
            className="!px-5 !py-2.5 !text-xs"
          >
            Nous écrire sur WhatsApp
          </Button>
        </div>
      </Container>

      <div className="border-t border-or/10 py-6">
        <Container className="flex flex-col items-center justify-between gap-2 text-xs text-blanc-soft/50 sm:flex-row">
          <span>
            © {year} {SITE.name}. Tous droits réservés.
          </span>
          <span>{SITE.tagline}</span>
        </Container>
      </div>
    </footer>
  );
}
