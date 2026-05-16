import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

// Photos du feed origines.beholistic — food bio, nature, chambres, terrasse
const feedPhotos = [
  "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=400&fit=crop", // salade colorée
  "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=400&fit=crop", // jardin vert
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=400&fit=crop",  // boisson/juice
  "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=400&fit=crop", // petit déj sain
  "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=400&h=400&fit=crop", // chambre slow living
  "https://images.unsplash.com/photo-1493770348161-369560ae357d?w=400&h=400&fit=crop", // bowl healthy
  "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=400&fit=crop", // forêt nature
  "https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=400&h=400&fit=crop",  // terrasse été
  "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400&h=400&fit=crop",  // spa bien-être
];

export default function Projects() {
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section id="projects" ref={ref} className="bg-white">
      {/* En-tête "PROJETS" géant façon jaeco */}
      <div className="px-6 lg:px-10 pt-16 pb-8 border-b border-gray-100">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="font-black uppercase leading-none"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(64px, 12vw, 160px)",
              color: "#FF4438",
            }}
          >
            Projets
          </motion.h2>
          <motion.a
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold tracking-[0.15em] uppercase border-2 border-[#FF4438] text-[#FF4438] hover:bg-[#FF4438] hover:text-white transition-colors duration-200 self-end"
            style={{ borderRadius: "2px" }}
          >
            Travailler ensemble →
          </motion.a>
        </div>
      </div>

      {/* Card projet — image plein écran + grille Instagram flottante */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="relative overflow-hidden"
        style={{ minHeight: "95vh" }}
      >
        {/* Image de fond principale — terrasse / nature holistique */}
        <img
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1400&h=900&fit=crop"
          alt="Origines Be Holistic"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Overlay gradient */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(105deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.2) 100%)",
          }}
        />

        {/* Contenu overlayé */}
        <div className="relative z-10 flex flex-col lg:flex-row h-full" style={{ minHeight: "95vh" }}>

          {/* Colonne gauche — texte + métriques */}
          <div className="flex-1 flex flex-col justify-between p-6 lg:p-10">
            {/* Haut — tags + date */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {["Contenu", "Storytelling", "Food Photo", "Slow Living", "Instagram"].map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-medium px-3 py-1 border border-white/40 text-white/80"
                    style={{ borderRadius: "2px" }}
                  >
                    [{tag}]
                  </span>
                ))}
              </div>
              <span className="text-xs font-bold tracking-widest text-white/50 uppercase flex-shrink-0">
                2024 — 2025
              </span>
            </div>

            {/* Bas — nom + métriques */}
            <div>
              <p className="text-xs font-bold tracking-[0.25em] uppercase mb-3" style={{ color: "#FF4438" }}>
                Art de vivre · Slow Living
              </p>
              <h3
                className="font-black uppercase leading-[0.9] text-white mb-8"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(40px, 6vw, 90px)",
                  textShadow: "0 2px 30px rgba(0,0,0,0.4)",
                }}
              >
                Origines<br />Be Holistic
              </h3>

              {/* Métriques */}
              <div className="flex flex-wrap gap-10 mb-8">
                {[
                  { value: "182", label: "Publications" },
                  { value: "815", label: "Abonnés" },
                  { value: "6.2%", label: "Engagement" },
                  { value: "+12k", label: "Portée / mois" },
                ].map((m) => (
                  <div key={m.label}>
                    <div
                      className="font-black text-white leading-none"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "clamp(28px, 3.5vw, 48px)",
                      }}
                    >
                      {m.value}
                    </div>
                    <div className="text-[10px] text-white/50 mt-1 uppercase tracking-widest">{m.label}</div>
                  </div>
                ))}
              </div>

              {/* Bouton Explorer */}
              <motion.div
                whileHover={{ scale: 1.06 }}
                className="inline-flex items-center justify-center w-20 h-20 rounded-full text-[10px] font-bold tracking-widest uppercase text-[#FF4438]"
                style={{ backgroundColor: "#ffffff" }}
              >
                Explorer
              </motion.div>
            </div>
          </div>

          {/* Colonne droite — grille Instagram façon feed */}
          <div className="lg:w-[340px] xl:w-[400px] flex-shrink-0 p-4 lg:p-6 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="rounded-2xl overflow-hidden shadow-2xl"
              style={{ backgroundColor: "#fff" }}
            >
              {/* Header Instagram fictif */}
              <div className="px-3 pt-3 pb-2 flex items-center gap-2 border-b border-gray-100">
                <div
                  className="w-7 h-7 rounded-full flex-shrink-0"
                  style={{
                    background: "linear-gradient(135deg, #C8A882, #8FAF7E)",
                  }}
                />
                <div>
                  <p className="text-[9px] font-bold text-gray-800 leading-none">origines.beholistic</p>
                  <p className="text-[8px] text-gray-400 mt-0.5">Art de vivre holistique</p>
                </div>
                <div className="ml-auto">
                  <span className="text-[8px] font-bold text-blue-500">Suivre</span>
                </div>
              </div>

              {/* Grille 3×3 photos */}
              <div className="grid grid-cols-3 gap-[2px] bg-gray-200">
                {feedPhotos.map((src, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.4, delay: 0.6 + i * 0.06 }}
                    className="aspect-square overflow-hidden"
                  >
                    <img
                      src={src}
                      alt={`Post ${i + 1}`}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                  </motion.div>
                ))}
              </div>

              {/* Footer avec stats */}
              <div className="px-3 py-2 flex items-center justify-around border-t border-gray-100">
                {[
                  { val: "182", lbl: "posts" },
                  { val: "815", lbl: "followers" },
                  { val: "6.2%", lbl: "eng." },
                ].map((s) => (
                  <div key={s.lbl} className="text-center">
                    <p className="text-[10px] font-black text-gray-800">{s.val}</p>
                    <p className="text-[8px] text-gray-400">{s.lbl}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
