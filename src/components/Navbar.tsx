"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import Container from "./ui/Container";
import Button from "./ui/Button";
import Logo from "./ui/Logo";
import { CalendarIcon, CloseIcon, MenuIcon, WhatsAppIcon } from "./ui/icons";
import { NAV_LINKS, SITE, whatsappLink } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 md:invisible ${
        scrolled ? "border-or/20 bg-noir/75 py-2 shadow-[0_10px_40px_rgba(5,6,26,0.28)] backdrop-blur-xl" : "border-blanc/10 bg-noir/20 py-2.5 backdrop-blur-md"
      }`}
    >
      <Container className="grid grid-cols-[auto_1fr_auto] items-center gap-6 lg:grid-cols-[300px_1fr_300px] lg:max-w-none lg:px-12">
        <div className="flex justify-start">
          <Logo />
        </div>

        <nav className="hidden items-center justify-center gap-8 md:flex lg:gap-10">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="cursor-pointer whitespace-nowrap text-sm font-medium tracking-wide text-blanc-soft transition-colors duration-200 hover:text-or"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-3">
          <div className="hidden lg:block">
            <Button
              href={whatsappLink(`Bonjour, je souhaite réserver ${SITE.name}`)}
              external
              icon={<CalendarIcon className="h-4 w-4" />}
              className="nav-booking min-w-[250px] !px-6 !py-3 !text-sm lg:min-w-[300px] lg:!py-4 lg:!text-base"
            >
              Réserver maintenant
            </Button>
          </div>

          <button
            aria-label="Ouvrir le menu"
            onClick={() => setOpen(true)}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-or/30 text-blanc transition-all duration-200 hover:border-or hover:bg-or/10 lg:hidden"
          >
            <MenuIcon className="h-5 w-5" />
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col bg-noir/98 backdrop-blur-xl lg:hidden"
          >
            <Container className="flex items-center justify-between py-6">
              <Logo onClick={() => setOpen(false)} />
              <button
                aria-label="Fermer le menu"
                onClick={() => setOpen(false)}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-or/30 text-blanc transition-all duration-200 hover:border-or hover:bg-or/10"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </Container>

            <nav className="flex flex-1 flex-col items-center justify-center gap-8">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 * i, duration: 0.4 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="cursor-pointer font-display text-3xl text-blanc transition-colors duration-200 hover:text-or"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <Container className="flex justify-center pb-12">
              <Button
                href={whatsappLink(`Bonjour, je souhaite réserver ${SITE.name} 🎤🚐`)}
                external
                icon={<WhatsAppIcon className="h-4 w-4" />}
                onClick={() => setOpen(false)}
              >
                Réserver sur WhatsApp
              </Button>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
