import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function Statement() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <section ref={ref} className="bg-white py-16 px-6 lg:px-10 overflow-hidden border-t border-gray-100">
      {/* Sous-titre */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.5 }}
        className="text-center text-xs font-bold tracking-[0.3em] uppercase text-gray-400 mb-6"
      >
        Contenu ambitieux
      </motion.p>

      {/* Lignes géantes façon jaeco */}
      {["JE CRÉE", "JE CONVERTIS"].map((line, i) => (
        <div key={line} className="overflow-hidden">
          <motion.div
            initial={{ y: "100%" }}
            animate={inView ? { y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="font-black uppercase leading-none text-center"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(56px, 12vw, 160px)",
              color: "#FF4438",
            }}
          >
            {line}
          </motion.div>
        </div>
      ))}

      <div className="overflow-hidden">
        <motion.p
          initial={{ y: "100%" }}
          animate={inView ? { y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="font-black uppercase leading-none text-center text-gray-900"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(20px, 4vw, 52px)",
          }}
        >
          Une exécution précise
        </motion.p>
      </div>

      {/* Logos clients fictifs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="mt-16"
      >
        <p className="text-center text-xs font-bold tracking-[0.3em] uppercase text-[#FF4438] mb-8">
          Chers clients, merci !
        </p>
        <p className="text-center text-sm text-gray-400 max-w-sm mx-auto">
          Des entreprises locales nous confient leur image, leur stratégie et leur contenu.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-10 mt-10 opacity-40">
          {["Origines Be Holistic", "Maison Locale", "Studio Slow", "Le Holistic"].map((name) => (
            <span
              key={name}
              className="text-sm font-bold uppercase tracking-wider text-gray-700"
            >
              {name}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
