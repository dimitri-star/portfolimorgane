import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Hero() {
  const [count, setCount] = useState(0);

  // Compteur de chargement façon jaeco
  useEffect(() => {
    let frame: number;
    const start = performance.now();
    const duration = 1800;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      setCount(Math.round(p * 100));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{ backgroundColor: "#FF4438" }}
    >
      {/* Nom géant centré */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
        {/* Surtitre */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-xs font-semibold tracking-[0.3em] uppercase mb-8"
          style={{ color: "rgba(255,255,255,0.6)" }}
        >
          Community Manager · Paris
        </motion.p>

        {/* Nom — ultra grand */}
        <div className="overflow-hidden mb-2">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-black leading-none text-white uppercase tracking-tight"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(64px, 13vw, 180px)",
              lineHeight: 0.9,
            }}
          >
            Morgan
          </motion.h1>
        </div>
        <div className="overflow-hidden mb-10">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="font-black italic leading-none text-white uppercase tracking-tight"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(64px, 13vw, 180px)",
              lineHeight: 0.9,
            }}
          >
            Delrieu
          </motion.h1>
        </div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="text-sm font-medium max-w-xs leading-relaxed"
          style={{ color: "rgba(255,255,255,0.65)" }}
        >
          Je crée du contenu qui engage, fidélise et convertit pour les marques qui ont une vraie histoire.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.5 }}
          className="mt-10 flex items-center gap-4"
        >
          <a
            href="#projects"
            className="flex items-center gap-2 px-7 py-3 text-xs font-bold tracking-[0.15em] uppercase border-2 border-white text-white hover:bg-white transition-colors duration-300"
            style={{ borderRadius: "2px", color: "white" }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.color = "#FF4438";
              (e.currentTarget as HTMLElement).style.backgroundColor = "white";
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.color = "white";
              (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
            }}
          >
            Voir mes projets →
          </a>
        </motion.div>
      </div>

      {/* Compteur en bas à gauche façon jaeco */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="absolute bottom-8 left-8 flex items-end gap-3"
      >
        <span
          className="font-black leading-none text-white"
          style={{ fontSize: "clamp(48px, 8vw, 96px)", fontFamily: "'Playfair Display', serif" }}
        >
          {count}%
        </span>
        <span className="text-xs pb-3 font-medium" style={{ color: "rgba(255,255,255,0.5)" }}>
          [Contenu livré]
        </span>
      </motion.div>

      {/* Photo en bas */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="h-[38vh] w-full overflow-hidden flex-shrink-0"
      >
        <img
          src="https://picsum.photos/seed/morgan/1400/500"
          alt="Morgan Delrieu"
          className="w-full h-full object-cover"
        />
      </motion.div>
    </section>
  );
}
