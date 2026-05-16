import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CursorFollower() {
  const [isHovering, setIsHovering] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 200, damping: 25 });
  const springY = useSpring(mouseY, { stiffness: 200, damping: 25 });

  const dotX = useSpring(mouseX, { stiffness: 500, damping: 30 });
  const dotY = useSpring(mouseY, { stiffness: 500, damping: 30 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - 20);
      mouseY.set(e.clientY - 20);
    };
    const handleIn = (e: MouseEvent) => {
      if ((e.target as Element).closest("a, button")) setIsHovering(true);
    };
    const handleOut = (e: MouseEvent) => {
      if ((e.target as Element).closest("a, button")) setIsHovering(false);
    };

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseover", handleIn);
    window.addEventListener("mouseout", handleOut);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseover", handleIn);
      window.removeEventListener("mouseout", handleOut);
    };
  }, [mouseX, mouseY]);

  return (
    <>
      <motion.div
        style={{ x: springX, y: springY }}
        animate={{
          width: isHovering ? 56 : 40,
          height: isHovering ? 56 : 40,
          backgroundColor: isHovering ? "rgba(255,68,56,0.15)" : "transparent",
          borderColor: isHovering ? "#FF4438" : "#111111",
        }}
        transition={{ duration: 0.15 }}
        className="fixed top-0 left-0 rounded-full border-2 pointer-events-none z-[9999]"
      />
      <motion.div
        style={{ x: dotX, y: dotY, backgroundColor: "#FF4438" }}
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[9999] translate-x-[9px] translate-y-[9px]"
      />
    </>
  );
}
