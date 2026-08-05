"use client";

import { motion } from "framer-motion";
import Container from "./ui/Container";
import Reveal from "./ui/Reveal";
import SectionHeading from "./ui/SectionHeading";
import Button from "./ui/Button";
import { CheckIcon, WhatsAppIcon } from "./ui/icons";
import { PRICING_PLANS, SITE, whatsappLink } from "@/lib/data";

export default function Pricing() {
  return (
    <section id="tarifs" className="relative bg-noir-soft py-24 sm:py-32">
      <Container className="flex flex-col gap-16">
        <SectionHeading
          kicker="Tarifs"
          title="Votre soirée, votre formule"
          subtitle="Tarifs indicatifs, confirmés sous 24h selon votre date et le nombre d'invités."
        />

        <div className="grid gap-6 lg:grid-cols-3 lg:items-start">
          {PRICING_PLANS.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className={`relative flex h-full flex-col gap-6 rounded-2xl p-8 ${
                  plan.highlighted
                    ? "glass border-or/60 shadow-[0_25px_70px_-25px_rgba(31,217,250,0.55)] lg:-translate-y-4"
                    : "glass"
                }`}
              >
                {plan.badge && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-or-fonce via-or to-or-clair px-4 py-1 text-xs font-semibold text-noir shadow-lg">
                    {plan.badge}
                  </span>
                )}

                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-2xl text-blanc">{plan.name}</h3>
                  <p className="text-2xl font-semibold text-gradient-accent">{plan.price}</p>
                  <p className="text-xs uppercase tracking-wide text-blanc-soft/60">{plan.duration}</p>
                </div>

                <ul className="flex flex-1 flex-col gap-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-blanc-soft/85">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-or/15 text-or">
                        <CheckIcon className="h-3 w-3" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  href={whatsappLink(`Bonjour, je souhaite réserver la formule ${plan.name} de ${SITE.name} 🎤🚐`)}
                  external
                  variant={plan.highlighted ? "gold" : "outline"}
                  icon={<WhatsAppIcon className="h-4 w-4" />}
                  className="w-full"
                >
                  {plan.cta}
                </Button>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
