"use client";

import { motion } from "framer-motion";
import Container from "./ui/Container";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import { FEATURE_ICONS } from "./ui/icons";
import { FEATURES } from "@/lib/data";

export default function WhyUs() {
  return (
    <section id="pourquoi" className="relative bg-noir-soft py-24 sm:py-32">
      <Container className="flex flex-col gap-16">
        <SectionHeading
          kicker="Pourquoi nous choisir"
          title="Ce n'est pas une location. C'est une expérience."
          subtitle="Le détail qui transforme une soirée en souvenir."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, i) => {
            const Icon = FEATURE_ICONS[feature.icon];
            return (
              <Reveal key={feature.title} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="glass group flex h-full flex-col gap-4 rounded-2xl p-7 transition-colors duration-500 hover:border-or/40"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-or/10 text-or transition-colors duration-500 group-hover:bg-or/20">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="font-display text-xl text-blanc">{feature.title}</h3>
                  <p className="text-sm leading-relaxed text-blanc-soft/75">{feature.desc}</p>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
