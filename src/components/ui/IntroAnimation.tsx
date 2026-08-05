"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const INTRO_KEY = "karaovan-intro-seen";

// Position du van à l'intérieur de public/images/logo-karaovan-navbar.png,
// mesurée en pourcentage de la boîte du logo (voir van-sprite.png, détouré
// à partir de la même zone) — permet au van de "se détacher" exactement
// à l'endroit où il apparaît dans le logo.
const VAN_LEFT = "1.5%";
const VAN_TOP = "73.8%";
const VAN_WIDTH = "28%";

// Centres approximatifs des deux roues à l'intérieur de van-sprite.png (en %),
// pour superposer un halo tournant sans retoucher l'illustration d'origine.
const WHEELS = [
  { left: "22.5%", size: "23%" },
  { left: "75.8%", size: "23%" },
];

type Phase = "logo" | "detach" | "drive" | "exit";

const NOTES = [0, 1, 2];

export default function IntroAnimation() {
  const [active, setActive] = useState(false);
  const [phase, setPhase] = useState<Phase>("logo");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem(INTRO_KEY) === "1";
    } catch {
      // sessionStorage indisponible (navigation privée stricte, etc.) : on rejoue l'intro sans bloquer.
    }
    if (alreadySeen) return;

    const timers = [
      setTimeout(() => setActive(true), 0),
      setTimeout(() => setPhase("detach"), 400),
      setTimeout(() => setPhase("drive"), 650),
      setTimeout(() => setPhase("exit"), 1800),
      setTimeout(() => {
        setActive(false);
        try {
          sessionStorage.setItem(INTRO_KEY, "1");
        } catch {
          // idem : tant pis, l'intro pourra rejouer, ce n'est pas bloquant.
        }
      }, 2100),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  if (!active) return null;

  const showLogo = phase === "logo";
  const showVan = phase !== "logo";
  const isDriving = phase === "drive" || phase === "exit";

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden bg-noir"
      initial={{ opacity: 1 }}
      animate={{ opacity: phase === "exit" ? 0 : 1 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      <div className="relative" style={{ width: "min(72vw, 460px)", aspectRatio: "1010 / 515" }}>
        <motion.img
          src="/images/logo-karaovan-navbar.png"
          alt="Karao'van"
          className="absolute inset-0 h-full w-full object-contain"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={showLogo ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.02 }}
          transition={{ duration: showLogo ? 0.4 : 0.3, ease: "easeOut" }}
        />

        <motion.div
          className="absolute"
          style={{ left: VAN_LEFT, top: VAN_TOP, width: VAN_WIDTH }}
          initial={{ opacity: 0, x: "0vw", y: 0 }}
          animate={{
            opacity: showVan ? 1 : 0,
            x: isDriving ? "160vw" : "0vw",
            y: isDriving ? [0, -3, 2, -3, 0] : 0,
          }}
          transition={{
            opacity: { duration: 0.3, ease: "easeOut" },
            x: { duration: 1.15, ease: [0.6, 0.05, 0.85, 0.35] },
            y: { duration: 0.35, repeat: isDriving ? 4 : 0, ease: "easeInOut" },
          }}
        >
          {/* Traînée lumineuse néon, derrière le van (sens inverse du déplacement) */}
          <motion.div
            className="absolute top-1/4 h-1/2 rounded-full blur-md"
            style={{
              right: "88%",
              width: "180%",
              background:
                "linear-gradient(to left, rgba(31,217,250,0.55), rgba(133,36,250,0.35), transparent)",
            }}
            initial={{ opacity: 0, scaleX: 0.4 }}
            animate={{ opacity: isDriving ? [0, 0.9, 0.7] : 0, scaleX: isDriving ? [0.4, 1, 1] : 0.4 }}
            transition={{ duration: 1.1, ease: "easeOut" }}
          />

          <img
            src="/images/van-sprite.png"
            alt=""
            className="relative h-auto w-full drop-shadow-[0_0_22px_rgba(31,217,250,0.5)]"
          />

          {/* Halos tournants superposés aux roues, pour l'impression de rotation */}
          {isDriving &&
            WHEELS.map((wheel, i) => (
              <motion.div
                key={i}
                className="absolute aspect-square rounded-full"
                style={{
                  left: wheel.left,
                  width: wheel.size,
                  top: "58%",
                  background:
                    "conic-gradient(rgba(255,255,255,0.9) 0deg, transparent 70deg, transparent 290deg, rgba(255,255,255,0.9) 360deg)",
                  mixBlendMode: "screen",
                }}
                initial={{ x: "-50%", y: "-50%", rotate: 0 }}
                animate={{ x: "-50%", y: "-50%", rotate: 360 }}
                transition={{ duration: 0.35, repeat: Infinity, ease: "linear" }}
              />
            ))}

          {isDriving &&
            NOTES.map((i) => (
              <motion.span
                key={i}
                className={`text-glow absolute select-none ${i % 2 === 0 ? "text-or" : "text-violet"}`}
                style={{ right: `${8 + i * 16}%`, top: `-${28 + i * 12}%`, fontSize: "1.5rem" }}
                initial={{ opacity: 0, y: 6, scale: 0.6 }}
                animate={{ opacity: [0, 1, 1, 0], y: [6, -8, -16, -24], scale: [0.6, 1, 1, 0.85] }}
                transition={{ duration: 1.1, delay: 0.15 + i * 0.22, ease: "easeOut" }}
              >
                ♪
              </motion.span>
            ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
