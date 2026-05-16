import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const tools = [
  "Instagram", "TikTok", "LinkedIn", "Facebook", "Pinterest",
  "Canva", "Adobe Express", "CapCut", "Meta Business Suite",
  "Hootsuite", "Later", "Notion", "Figma", "Google Analytics",
  "Reels", "Stories", "UGC", "Sprout Social",
];

const skills = [
  { num: "01", label: "Stratégie de contenu", desc: "Planification éditoriale, calendrier et ligne cohérente avec l'identité de marque." },
  { num: "02", label: "Community management", desc: "Animation de communauté, modération, engagement quotidien et relation client." },
  { num: "03", label: "Création visuelle", desc: "Visuels, carousels, Reels, Stories — tout produit en interne avec cohérence graphique." },
  { num: "04", label: "Analyse performances", desc: "Lecture de métriques, reporting mensuel, optimisation continue des KPIs." },
];

export default function Skills() {
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section id="about" ref={ref} className="bg-white border-t border-gray-100">
      {/* Header */}
      <div className="px-6 lg:px-10 pt-16 pb-8 border-b border-gray-100">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="font-black uppercase leading-none"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(48px, 9vw, 120px)",
            color: "#111",
          }}
        >
          Expertise
        </motion.h2>
      </div>

      {/* Grille de compétences */}
      <div className="grid grid-cols-1 lg:grid-cols-2 border-b border-gray-100">
        {skills.map((skill, i) => (
          <motion.div
            key={skill.label}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="px-6 lg:px-10 py-8 border-b border-r border-gray-100 last:border-r-0 group hover:bg-gray-50 transition-colors duration-200"
          >
            <div className="flex items-start gap-5">
              <span
                className="font-black leading-none text-[#FF4438] opacity-30 flex-shrink-0"
                style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px" }}
              >
                {skill.num}
              </span>
              <div>
                <h3 className="font-bold text-base text-gray-900 mb-2">{skill.label}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{skill.desc}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Marquee outils */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="py-6 border-b border-gray-100"
      >
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-12 z-10 pointer-events-none"
            style={{ background: "linear-gradient(to right, white, transparent)" }} />
          <div className="absolute right-0 top-0 bottom-0 w-12 z-10 pointer-events-none"
            style={{ background: "linear-gradient(to left, white, transparent)" }} />

          <div className="flex gap-3 animate-marquee w-max">
            {[...tools, ...tools].map((tool, i) => (
              <span
                key={i}
                className="flex-shrink-0 text-xs font-bold px-4 py-2 whitespace-nowrap uppercase tracking-widest border border-gray-200 text-gray-500 hover:border-[#FF4438] hover:text-[#FF4438] transition-colors duration-200"
                style={{ borderRadius: "2px" }}
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
