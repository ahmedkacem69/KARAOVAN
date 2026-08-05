"use client";

import { motion } from "framer-motion";
import Container from "./ui/Container";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import { StarIcon } from "./ui/icons";
import { TESTIMONIALS } from "@/lib/data";

export default function Testimonials() {
  return (
    <section id="avis" className="relative bg-noir-soft py-24 sm:py-32">
      <Container className="flex flex-col gap-16">
        <SectionHeading kicker="Avis clients" title="Ils ont vécu l'expérience Karao'van" />

        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((testimonial, i) => (
            <Reveal key={testimonial.name} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="glass flex h-full flex-col gap-5 rounded-2xl p-7"
              >
                <div className="flex gap-1 text-or">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <StarIcon key={starIndex} className="h-4 w-4" />
                  ))}
                </div>
                <p className="flex-1 text-sm leading-relaxed text-blanc-soft/85 sm:text-base">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3 border-t border-or/10 pt-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-or/15 font-display text-sm text-or">
                    {testimonial.name.charAt(0)}
                  </span>
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-blanc">{testimonial.name}</span>
                    <span className="text-xs text-blanc-soft/60">{testimonial.context}</span>
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
