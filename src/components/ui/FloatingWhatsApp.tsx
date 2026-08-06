"use client";

import { motion } from "framer-motion";
import { whatsappLink } from "@/lib/data";
import { WhatsAppIcon } from "./icons";

export default function FloatingWhatsApp() {
  return (
    <motion.a
      href={whatsappLink("Bonjour, je souhaite réserver Karao'van 🎤🚐")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Réserver Karao'van sur WhatsApp"
      className="glass fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center text-or shadow-[0_10px_35px_-10px_rgba(31,217,250,0.6)] opacity-100 md:invisible sm:bottom-8 sm:right-8"
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-or/20" />
      <WhatsAppIcon className="h-7 w-7" />
    </motion.a>
  );
}
