import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useState } from "react";

export default function Contact() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });
  const [focused, setFocused] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section id="contact" ref={ref} style={{ backgroundColor: "#FF4438" }}>
      {/* Header façon jaeco — grand texte */}
      <div className="px-6 lg:px-10 pt-16 pb-8 border-b border-white/20">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="font-black uppercase leading-none text-white"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(48px, 9vw, 120px)",
          }}
        >
          On travaille<br />
          <span className="italic">ensemble ?</span>
        </motion.h2>
      </div>

      {/* Corps — 2 colonnes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
        {/* Gauche — infos */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="px-6 lg:px-10 py-10 border-r border-white/20"
        >
          <p className="text-sm text-white/60 leading-relaxed max-w-sm mb-10">
            Je suis disponible pour de nouvelles collaborations — je réponds en moins de 24h.
          </p>

          <div className="space-y-4 text-sm font-medium">
            {[
              { label: "Instagram", val: "@morgan.dlre" },
              { label: "LinkedIn", val: "Morgan Delrieu" },
              { label: "Email", val: "morgan@example.com" },
              { label: "Localisation", val: "Paris, France" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-4 border-b border-white/15 pb-4">
                <span className="text-white/50 uppercase tracking-widest text-xs w-24 flex-shrink-0">{item.label}</span>
                <span className="text-white font-semibold">{item.val}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Droite — formulaire blanc */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="px-6 lg:px-10 py-10"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {[
              { name: "name", placeholder: "Votre nom", type: "text" },
              { name: "email", placeholder: "Votre email", type: "email" },
            ].map((field) => (
              <div key={field.name}>
                <input
                  type={field.type}
                  placeholder={field.placeholder}
                  required
                  onFocus={() => setFocused(field.name)}
                  onBlur={() => setFocused(null)}
                  className="w-full bg-transparent py-3 text-sm text-white placeholder-white/30 outline-none"
                  style={{
                    borderBottom: `2px solid ${focused === field.name ? "#ffffff" : "rgba(255,255,255,0.3)"}`,
                    transition: "border-color 0.2s",
                  }}
                />
              </div>
            ))}
            <div>
              <textarea
                placeholder="Votre message..."
                rows={4}
                required
                onFocus={() => setFocused("msg")}
                onBlur={() => setFocused(null)}
                className="w-full bg-transparent py-3 text-sm text-white placeholder-white/30 outline-none resize-none"
                style={{
                  borderBottom: `2px solid ${focused === "msg" ? "#ffffff" : "rgba(255,255,255,0.3)"}`,
                  transition: "border-color 0.2s",
                }}
              />
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-3 px-8 py-3 text-xs font-bold tracking-[0.15em] uppercase transition-all duration-300"
              style={{
                backgroundColor: sent ? "#22c55e" : "#111",
                color: "#fff",
                borderRadius: "2px",
              }}
            >
              {sent ? "Message envoyé !" : "Envoyer →"}
            </motion.button>
          </form>
        </motion.div>
      </div>

      {/* Footer */}
      <div
        className="px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs"
        style={{ borderTop: "1px solid rgba(255,255,255,0.15)" }}
      >
        <span className="text-white/40">© 2025 Morgan Delrieu — Community Manager</span>
        <span className="text-white/40">20 ans · Paris · Disponible</span>
      </div>
    </section>
  );
}
