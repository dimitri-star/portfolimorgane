import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [onHero, setOnHero] = useState(true);

  useEffect(() => {
    let lastY = 0;
    const handleScroll = () => {
      const y = window.scrollY;
      const heroH = window.innerHeight;
      setScrolled(y > 40);
      setVisible(y < lastY || y < 80);
      setOnHero(y < heroH - 80);
      lastY = y;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isLight = !onHero; // white navbar when past hero

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -80, opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
          className="fixed top-0 left-0 right-0 z-50 h-14 flex items-center px-6 lg:px-10"
          style={{
            backgroundColor: isLight
              ? scrolled ? "rgba(255,255,255,0.95)" : "transparent"
              : "transparent",
            backdropFilter: isLight && scrolled ? "blur(12px)" : "none",
            borderBottom: isLight && scrolled ? "1px solid rgba(0,0,0,0.07)" : "none",
          }}
        >
          {/* Logo gauche */}
          <a href="#hero" className="flex items-center gap-2 flex-shrink-0">
            <span
              className="font-black tracking-tighter leading-none"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "22px",
                color: isLight ? "#FF4438" : "#ffffff",
              }}
            >
              Morgan Delrieu
            </span>
          </a>

          {/* Centre — statut */}
          <div className="flex-1 flex justify-center items-center gap-4 text-xs font-medium">
            <div className="flex items-center gap-1.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping-slow absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-400" />
              </span>
              <span style={{ color: isLight ? "#555" : "rgba(255,255,255,0.7)" }}>
                Disponible — Community Manager
              </span>
            </div>
          </div>

          {/* Droite — CTA */}
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 px-5 py-2 text-xs font-bold tracking-[0.12em] uppercase flex-shrink-0"
            style={{
              backgroundColor: "#FF4438",
              color: "#fff",
              borderRadius: "2px",
            }}
          >
            Contact
            <span className="text-base leading-none">→</span>
          </motion.a>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
