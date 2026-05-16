import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section ref={ref} className="bg-white border-b border-gray-100">
      {/* Bandeau "COMMUNITY MANAGER" façon "L'AGENCE" chez jaeco */}
      <div className="overflow-hidden border-b border-gray-100 py-6 px-6 lg:px-10">
        <motion.div
          initial={{ x: "-100%" }}
          animate={inView ? { x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-6"
        >
          <h2
            className="font-black uppercase leading-none whitespace-nowrap"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(48px, 9vw, 120px)",
              color: "#FF4438",
            }}
          >
            Community Manager
          </h2>
          {/* Badge MD décoratif */}
          <div
            className="flex-shrink-0 w-16 h-16 lg:w-24 lg:h-24 rounded-full border-2 border-[#FF4438] flex items-center justify-center"
          >
            <span
              className="font-black text-[#FF4438]"
              style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(14px, 2vw, 22px)" }}
            >
              MD®
            </span>
          </div>
        </motion.div>
      </div>

      {/* Deux colonnes façon jaeco */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
        {/* Gauche — citation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="px-6 lg:px-10 py-10 border-r border-gray-100 flex flex-col justify-between"
        >
          <p className="text-sm text-gray-400 font-medium uppercase tracking-widest mb-6">À propos</p>
          <div>
            <p
              className="font-black italic leading-tight text-gray-900"
              style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 3vw, 36px)" }}
            >
              "Créer du contenu<br />qui a du sens."
            </p>
            <p className="text-sm text-gray-400 mt-3">— Morgan D.</p>
          </div>
        </motion.div>

        {/* Droite — description + stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="px-6 lg:px-10 py-10"
        >
          <p className="text-sm text-gray-400 font-medium uppercase tracking-widest mb-6">Ce que je fais</p>
          <p className="text-base text-gray-700 leading-relaxed mb-8 max-w-sm">
            Community manager spécialisée dans la création de contenu authentique — stratégie éditoriale, shooting photo, storytelling et animation de communauté pour les marques qui ont une vraie histoire.
          </p>

          {/* Mini stats en ligne */}
          <div className="flex flex-wrap gap-8 mb-8">
            {[
              { value: "182", label: "Publications" },
              { value: "6.2%", label: "Engagement" },
              { value: "20", label: "ans" },
            ].map((s) => (
              <div key={s.label}>
                <div
                  className="font-black leading-none text-[#FF4438]"
                  style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 4vw, 44px)" }}
                >
                  {s.value}
                </div>
                <div className="text-xs text-gray-400 mt-1 uppercase tracking-widest">{s.label}</div>
              </div>
            ))}
          </div>

          <motion.a
            href="#projects"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-3 px-7 py-3 text-xs font-bold tracking-[0.15em] uppercase text-white"
            style={{ backgroundColor: "#FF4438", borderRadius: "2px" }}
          >
            Découvrir mon travail →
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
