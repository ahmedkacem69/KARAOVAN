"use client";

import { motion } from "framer-motion";
import Container from "./ui/Container";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import { GALLERY_ICONS } from "./ui/icons";
import { GALLERY_ITEMS } from "@/lib/data";

const toneClasses: Record<string, string> = {
  gold: "from-or-fonce/40 via-noir to-noir",
  dark: "from-noir-card via-noir to-noir",
};

export default function Gallery() {
  return (
    <section id="galerie" className="relative py-24 sm:py-32">
      <Container className="flex flex-col gap-16">
        <SectionHeading
          kicker="Galerie"
          title="L'expérience en images"
          subtitle="Un aperçu de l'univers Karao'van — vos propres photos et vidéos viendront remplacer ces visuels."
        />

        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {GALLERY_ITEMS.map((item, i) => {
            const Icon = GALLERY_ICONS[item.icon];
            return (
              <Reveal key={item.label + i} delay={(i % 3) * 0.1} className={i === 0 ? "col-span-2 lg:col-span-1" : ""}>
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  className={`group relative flex aspect-[4/5] items-end overflow-hidden rounded-2xl border border-or/10 bg-gradient-to-br ${toneClasses[item.tone]} p-6`}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(31,217,250,0.18),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <Icon className="absolute right-6 top-6 h-8 w-8 text-or/50 transition-transform duration-500 group-hover:scale-110" />
                  <span className="relative font-display text-lg text-blanc">{item.label}</span>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
