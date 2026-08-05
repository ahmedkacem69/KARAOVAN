"use client";

import { motion } from "framer-motion";
import Container from "./ui/Container";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import GlassCard from "./ui/GlassCard";
import { CarIcon, CONCEPT_ICONS } from "./ui/icons";
import { CONCEPT, CONCEPT_HIGHLIGHTS } from "@/lib/data";

export default function Concept() {
  return (
    <section id="concept" className="relative py-24 sm:py-32">
      <Container className="flex flex-col gap-14">
        <SectionHeading kicker={CONCEPT.kicker} title={CONCEPT.title} subtitle={CONCEPT.paragraph} align="left" />

        {/*
          Photo / vidéo du van : déposez votre visuel dans
          public/images/concept-van.jpg (remplacez simplement le fichier,
          aucun changement de code nécessaire). Le dégradé doré sert de
          repli tant qu'aucune image n'est présente.
        */}
        <Reveal delay={0.1}>
          <GlassCard className="relative overflow-hidden p-0">
            <div
              className="aspect-[16/10] w-full bg-gradient-to-br from-or-fonce/30 via-noir to-noir bg-cover bg-center sm:aspect-[21/9]"
              style={{ backgroundImage: "url(/images/concept-van.jpg)" }}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-noir via-noir/5 to-transparent" />
            <div className="glass absolute bottom-5 left-5 flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium tracking-wide text-blanc-soft">
              <CarIcon className="h-4 w-4 text-or" />
              {CONCEPT.photoCaption}
            </div>
          </GlassCard>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CONCEPT_HIGHLIGHTS.map((item, i) => {
            const Icon = CONCEPT_ICONS[item.icon];
            return (
              <Reveal key={item.title} delay={0.15 + i * 0.06}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="glass group flex h-full flex-col gap-3 rounded-2xl p-6 transition-colors duration-500 hover:border-or/40"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-or/10 text-or transition-colors duration-500 group-hover:bg-or/20">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-lg text-blanc">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-blanc-soft/75">{item.desc}</p>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
