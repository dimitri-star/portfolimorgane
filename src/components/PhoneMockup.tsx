import { motion } from "framer-motion";

interface PhoneMockupProps {
  colors: string[];
  rotate?: number;
  delay?: number;
  scale?: number;
}

export default function PhoneMockup({ colors, rotate = -5, delay = 0, scale = 1 }: PhoneMockupProps) {
  return (
    <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay }}
      style={{ transform: `rotate(${rotate}deg) scale(${scale})` }}
      className="relative w-[140px] h-[280px] bg-[#1A1A1A] rounded-[30px] p-2 shadow-2xl flex-shrink-0"
    >
      {/* Notch */}
      <div className="absolute top-3 left-1/2 -translate-x-1/2 w-16 h-3 bg-[#1A1A1A] rounded-full z-10" />
      {/* Écran */}
      <div className="w-full h-full rounded-[22px] overflow-hidden bg-white relative">
        {/* Header profil */}
        <div className="bg-white px-3 pt-5 pb-2 flex items-center gap-2 border-b border-gray-100">
          <div className="w-6 h-6 rounded-full" style={{ backgroundColor: colors[0] }} />
          <div>
            <div className="w-14 h-1.5 rounded-full bg-gray-800" />
            <div className="w-8 h-1 rounded-full bg-gray-300 mt-1" />
          </div>
        </div>
        {/* Grille de posts */}
        <div className="grid grid-cols-3 gap-px bg-gray-100">
          {colors.map((color, i) => (
            <div
              key={i}
              className="aspect-square"
              style={{ backgroundColor: color }}
            />
          ))}
          {/* Remplir avec des variantes plus claires */}
          {[...colors].reverse().map((color, i) => (
            <div
              key={`r-${i}`}
              className="aspect-square"
              style={{ backgroundColor: color + "BB" }}
            />
          ))}
          {colors.map((color, i) => (
            <div
              key={`e-${i}`}
              className="aspect-square"
              style={{ backgroundColor: color + "88" }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
